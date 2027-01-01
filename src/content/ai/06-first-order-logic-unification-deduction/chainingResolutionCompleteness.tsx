import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, StateTrace } from '@/primitives';
import { UnificationResolutionLab } from './labs/UnificationResolutionLab';

function DatalogVsPrologSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between Datalog bottom-up semi-naive fixpoint evaluation and Prolog top-down SLD backward chaining with left-recursion cycle trap"
    >
      <defs>
        <marker id="dpArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="dpArrRed" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left: Datalog Forward Chaining */}
      <rect x="14" y="12" width="382" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="32" y="34" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        A. Datalog: Bottom-Up Forward Chaining (Fixpoint)
      </text>
      <text x="32" y="50" fontSize="9.2" fill="var(--text-muted)">
        Function-free Horn rules; semi-naive Δ-evaluation terminates in polytime
      </text>

      <rect x="32" y="66" width="118" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="91" y="85" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        Iter 0 (EDB Facts)
      </text>
      <text x="91" y="100" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        edge(a,b), (b,c)
      </text>

      <line x1="150" y1="88" x2="178" y2="88" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#dpArr)" />

      <rect x="180" y="66" width="198" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="279" y="85" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        Iter 1–2 (Δ-Derived IDB)
      </text>
      <text x="279" y="100" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        path(a,b), path(b,c) → path(a,c)
      </text>

      <rect x="32" y="126" width="346" height="66" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="205" y="146" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        Fixpoint Reached (Δ = ∅) — Immune to Cycles!
      </text>
      <text x="205" y="164" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        No function symbols ⇒ finite Herbrand base O(Nᵏ).
      </text>
      <text x="205" y="180" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        Powers Soufflé static analysis, knowledge graphs, and Datalog DBs.
      </text>

      {/* Right: Prolog Backward Chaining */}
      <rect x="424" y="12" width="382" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.6" />
      <text x="442" y="34" fontSize="11.2" fontWeight="700" fill="var(--warn)">
        B. Prolog: Top-Down Backward Chaining (SLD-DFS)
      </text>
      <text x="442" y="50" fontSize="9.2" fill="var(--text-muted)">
        Goal-directed; Turing-complete (has functors), but DFS loops on left recursion
      </text>

      <rect x="444" y="66" width="164" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="526" y="88" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        ?- path(a, c)
      </text>

      <line x1="608" y1="84" x2="640" y2="84" stroke="var(--danger)" strokeWidth="1.7" markerEnd="url(#dpArrRed)" />

      <rect x="642" y="66" width="146" height="36" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="715" y="88" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        ?- path(a, Z), edge(Z,c)
      </text>

      <path d="M 715 102 C 715 130, 526 130, 526 104" fill="none" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#dpArrRed)" />

      <rect x="444" y="134" width="344" height="58" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="616" y="153" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--danger)">
        Left-Recursion Stack Overflow (Unless SLG Tabling Enabled!)
      </text>
      <text x="616" y="170" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        path(a, c) calls path(a, Z) infinitely before checking edge(Z, c).
      </text>
      <text x="616" y="184" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Fix: reorder rule right-recursive OR use SLG Tabling (XSB / SWI-Prolog :- table).
      </text>
    </svg>
  );
}

export const chainingResolutionCompletenessTopic: Topic = {
  id: 'chaining-resolution-completeness',
  number: '6.2',
  title: 'Forward/Backward Chaining, Datalog/Prolog & Resolution',
  summary:
    'Compare data-driven Forward Chaining (Datalog) against goal-driven Backward Chaining (Prolog SLD), trace left-recursion & tabling, and understand Herbrand’s Theorem, Lifting Lemma, and Factoring.',
  status: 'ready',
  sections: [
    {
      id: 'forward-backward-chaining-datalog-prolog',
      number: '6.2.1',
      title: 'Forward & Backward Chaining, Datalog & Prolog Recursion',
      depth: 'mechanism',
      summary:
        'Contrast Horn-clause forward chaining (Datalog semi-naive fixpoint) with backward chaining (Prolog SLD resolution) and solve cyclic recursion.',
      prerequisites: ['Section 6.1.3 (Unification)'],
      terms: ['Horn clause', 'definite clause', 'forward chaining', 'backward chaining', 'Datalog', 'semi-naive evaluation', 'SLD resolution', 'tabling'],
      slides: [
        {
          id: 'horn-chaining-primer',
          title: 'Horn Clauses: The Fast, Practical Sweet Spot of First-Order Logic',
          subtitle: 'Restricting clauses to at most one positive literal unlocks linear-style rule chaining.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway:
            'A Definite Clause has strictly one positive literal (Head :- Body₁, ..., Bodyₖ), enabling either Forward Chaining from facts or Backward Chaining from goals.',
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
                <strong style={{ color: 'var(--ok)' }}>Why Horn Clauses Matter:</strong> Full FOL resolution searches
                all clause pairs blindly. Restricting knowledge bases to <strong>Horn Clauses</strong> (disjunctions
                with <em>at most one positive literal</em>, written <MathFormula tex="B_1 \land \dots \land B_k \Rightarrow H" />)
                turns deduction into directed rule firing!
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Forward Chaining (Data-Driven)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>Start from known facts; fire rules whose body matches current facts to derive new heads.</li>
                      <li>
                        <strong>Semi-naive optimization:</strong> In round <MathFormula tex="t" />, only join rules
                        where at least one body atom came from the newly discovered delta <MathFormula tex="\Delta_{t-1}" />!
                      </li>
                      <li>
                        <strong>Best when:</strong> You want all reachable facts or trigger reactive rules (e.g.
                        Datalog static analyzers, rule engines).
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Backward Chaining (Goal-Driven)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>Start from a query goal <MathFormula tex="Q" />; unify <MathFormula tex="Q" /> with a rule head <MathFormula tex="H" /> and recursively prove subgoals <MathFormula tex="B_1 \dots B_k" />.</li>
                      <li>
                        Touches <strong>only goal-relevant</strong> facts — ignoring millions of unrelated database rows.
                      </li>
                      <li>
                        <strong>Risk:</strong> Depth-first search without cycle detection loops infinitely on recursive
                        rules or cyclic graphs!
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
                Think of <strong>Forward Chaining</strong> vs. <strong>Backward Chaining</strong> like bottom-up DP vs.
                top-down memoized recursion. Forward chaining eagerly materializes every derivable fact until a fixpoint;
                backward chaining lazily chases only the subgoals needed to answer your exact query.
              </p>
              <p>
                One crucial limitation of Horn clauses: they cannot express <em>indefinite disjunctions</em> like{' '}
                <MathFormula tex="P(a) \lor Q(a)" /> (two positive literals!) or constructive proof by cases. For
                arbitrary non-Horn sentences, you need full Resolution (Section 6.2.2).
              </p>
            </>
          ),
        },
        {
          id: 'datalog-vs-prolog-diagram',
          title: 'Datalog vs. Prolog: Termination Guarantees vs. Turing Completeness',
          subtitle: 'How banning function symbols gives Datalog polynomial termination, and how SLG tabling rescues Prolog.',
          tag: 'Engine Architecture',
          takeaway: 'Datalog forbids function symbols so its Herbrand base is finite (guaranteed termination); Prolog allows functors and uses DFS SLD-resolution, risking infinite left-recursion.',
          visual: <DatalogVsPrologSvg />,
          notes: (
            <>
              <p>
                Compare the two sides of the diagram:
              </p>
              <ul>
                <li>
                  <strong>Datalog:</strong> Bans compound function symbols like <code>s(x)</code> or list constructors{' '}
                  <code>[H|T]</code>. Because every constant comes from the finite input database (EDB) of size{' '}
                  <MathFormula tex="N" />, a <MathFormula tex="k" />-ary predicate can have at most{' '}
                  <MathFormula tex="O(N^k)" /> distinct tuples — so bottom-up fixpoint evaluation is{' '}
                  <strong>guaranteed to halt in polynomial time</strong> (with stratified negation)!
                </li>
                <li>
                  <strong>Prolog (SLD-Resolution):</strong> Allows arbitrary function symbols (Turing-complete!) and
                  executes rules <em>top-to-bottom, left-to-right</em> via stack-based depth-first search. Putting the
                  recursive call first (<code>path(X,Y) :- path(X,Z), edge(Z,Y)</code>) causes an immediate infinite loop
                  even on an acyclic graph!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'datalog-prolog-state-trace',
          title: 'Worked Trace: Semi-Naive Datalog Fixpoint vs. Prolog Left-Recursion',
          subtitle: 'Watching Δ-sets converge in 2 rounds on a 3-node graph while naive SLD-DFS diverges.',
          tag: 'State Trace',
          visual: (
            <StateTrace
              title="Transitive Closure: path(X,Y) :- edge(X,Y).  path(X,Y) :- path(X,Z), edge(Z,Y)."
              columns={['Component / Round', 'State on EDB = {edge(a,b), edge(b,c), edge(c,a)}', 'Transition']}
              steps={[
                {
                  label: 'Prolog Left-Rec Query',
                  status: 'fault',
                  summary: 'Query ?- path(a, c) selects left-recursive rule 2 first → calls ?- path(a, Z) infinitely!',
                  state: {
                    'Prolog Call Stack': '[path(a,c), path(a,Z₁), path(a,Z₂), ...]',
                    'Datalog Known path': '∅',
                    'Datalog Δ (New)': '∅',
                  },
                },
                {
                  label: 'Datalog Round 0 (Base)',
                  status: 'normal',
                  summary: 'Base rule path(X,Y) :- edge(X,Y) seeds Δ₀ with the 3 direct edges.',
                  state: {
                    'Prolog Call Stack': '(halted or :- table path/2)',
                    'Datalog Known path': '{(a,b), (b,c), (c,a)}',
                    'Datalog Δ (New)': '{(a,b), (b,c), (c,a)}',
                  },
                },
                {
                  label: 'Datalog Round 1 (Semi-Naive)',
                  status: 'normal',
                  summary: 'Join Δ₀ with edge: derives (a,c), (b,a), (c,b) in Δ₁.',
                  state: {
                    'Prolog Call Stack': 'Tabling caches path(a,b), (a,c)...',
                    'Datalog Known path': '{(a,b),(b,c),(c,a),(a,c),(b,a),(c,b)}',
                    'Datalog Δ (New)': '{(a,c), (b,a), (c,b)}',
                  },
                },
                {
                  label: 'Datalog Round 2 → Fixpoint',
                  status: 'ok',
                  summary: 'Join Δ₁ with edge derives self-loops (a,a),(b,b),(c,c); Round 3 produces Δ₃ = ∅ → DONE!',
                  state: {
                    'Prolog Call Stack': 'SLG Tabling returns all 9 pairs!',
                    'Datalog Known path': 'All 9 pairs in {a,b,c} × {a,b,c}',
                    'Datalog Δ (New)': '∅ (Fixpoint reached!)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <p>
              Notice how <strong>SLG Tabling</strong> (memoizing subgoals and their discovered answers in a table, e.g.{' '}
              <code>:- table path/2</code> in SWI-Prolog / XSB) gives top-down Prolog the exact same cycle immunity and
              fixpoint completeness as Datalog!
            </p>
          ),
        },
        {
          id: 'check-datalog-prolog',
          title: 'Retrieval Check: Datalog Semi-Naive Fixpoint vs. Prolog SLD',
          subtitle: 'Diagnose why Datalog halts on cycles while standard Prolog loops.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A knowledge-graph rule defines ancestor(X, Y) :- ancestor(X, Z), parent(Z, Y). A developer loads a cyclic family-bug dataset containing parent(a, b) and parent(b, a) and queries ancestor(a, c)."
              prompt="How do un-tabled Prolog and Datalog behave on this exact rule and dataset?"
              options={[
                {
                  id: 'a',
                  label: 'Prolog enters an infinite left-recursive loop (stack overflow); Datalog terminates at a finite fixpoint because it evaluates sets bottom-up without function symbols',
                  detail: 'Set-semantics deduplication stops Datalog once Δ = ∅, whereas SLD-DFS expands ancestor(a, Z) forever',
                },
                {
                  id: 'b',
                  label: 'Both Prolog and Datalog loop infinitely because the data contains a cycle',
                  detail: 'Cyclic EDB facts make Horn rules undecidable',
                },
                {
                  id: 'c',
                  label: 'Prolog returns false immediately via occurs-check, while Datalog loops infinitely',
                  detail: 'Occurs-check detects cyclic parent edges',
                },
                {
                  id: 'd',
                  label: 'Both halt in O(1) because parent(a, c) is missing from the facts',
                  detail: 'Unification rejects c right away',
                },
              ]}
              correctId="a"
              explanation="Un-tabled Prolog executes top-down DFS and immediately expands ancestor(a, Z) → ancestor(a, Z') → ... forever, even before touching parent facts. Datalog evaluates bottom-up over finite sets of constants; once {(a,b), (b,a), (a,a), (b,b)} are derived, no new tuples appear (Δ = ∅) and Datalog cleanly returns False for ancestor(a, c)."
            />
          ),
          notes: (
            <p>
              In modern static analysis (e.g. Soufflé, Doop) and graph query engines, Datalog’s combination of set
              semantics + semi-naive delta joins + guaranteed termination is the gold standard.
            </p>
          ),
        },
      ],
    },
    {
      id: 'resolution-refutation-completeness-factoring',
      number: '6.2.2',
      title: 'Resolution Refutation Completeness & Factoring',
      depth: 'internals',
      summary:
        'Trace Herbrand’s Theorem and the Lifting Lemma explaining why FOL resolution is refutation-complete — and why Factoring is mandatory.',
      prerequisites: ['Section 6.1.3 (Robinson MGU)'],
      terms: ['Herbrand theorem', 'Lifting Lemma', 'ground resolution', 'binary resolution', 'factoring', 'semi-decidable'],
      slides: [
        {
          id: 'fol-resolution-rule',
          title: 'First-Order Resolution & Why Binary Resolution Alone Is Incomplete',
          subtitle: 'Lifting propositional resolution with MGU — plus the indispensable Factoring rule.',
          tag: 'Core Inference Rules',
          fragments: 2,
          takeaway:
            'Binary Resolution + MGU alone cannot refute {P(x) ∨ P(y), ¬P(u) ∨ ¬P(v)}; adding Factoring (merging unifiable same-sign literals inside one clause) restores refutation completeness.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Rule 1: Lifted Binary Resolution
                    </div>
                    <p style={{ margin: '0 0 0.35rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Given standardized-apart clauses <MathFormula tex="(\ell_1 \lor A)" /> and{' '}
                      <MathFormula tex="(\neg \ell_2 \lor B)" /> where <MathFormula tex="\theta = \text{MGU}(\ell_1, \ell_2)" />:
                    </p>
                    <MathFormula tex="\frac{\ell_1 \lor A, \quad \neg \ell_2 \lor B}{(A \lor B)\theta}" display />
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--warn)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Rule 2: Factoring (Mandatory!)
                    </div>
                    <p style={{ margin: '0 0 0.35rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      If two <em>same-sign</em> literals <MathFormula tex="\ell_1, \ell_2" /> inside a single clause
                      unify via <MathFormula tex="\theta = \text{MGU}(\ell_1, \ell_2)" />, collapse the duplicate:
                    </p>
                    <MathFormula tex="\frac{\ell_1 \lor \ell_2 \lor A}{(\ell_1 \lor A)\theta}" display />
                  </div>
                </Fragment>
              </div>
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--danger)',
                  padding: '0.5rem 0.78rem',
                  fontSize: '0.8rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--danger)' }}>Counterexample Proof:</strong> Consider UNSAT set{' '}
                <code className="mono">{'{ P(x) ∨ P(y),  ¬P(u) ∨ ¬P(v) }'}</code>. Every binary resolvent cancels only
                one pair, producing <code className="mono">P(y) ∨ ¬P(v)</code> (still 2 literals!). Without{' '}
                <strong>Factoring</strong> (<code className="mono">P(x) ∨ P(y) ⇝ P(x)</code> and{' '}
                <code className="mono">¬P(u) ∨ ¬P(v) ⇝ ¬P(u)</code>), binary resolution <strong>never</strong> derives{' '}
                <MathFormula tex="\square" />!
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why propositional resolution never needed a separate factoring rule: in propositional logic,
                clauses are sets, so <MathFormula tex="p \lor p" /> automatically collapses to <MathFormula tex="p" />!
                In FOL, <MathFormula tex="P(x) \lor P(y)" /> has two <em>distinct</em> variables, so it does not look
                like a duplicate until you apply substitution <MathFormula tex="\{y \mapsto x\}" /> via Factoring.
              </p>
            </>
          ),
        },
        {
          id: 'completeness-proof-intuition',
          title: 'Why FOL Resolution Is Refutation-Complete: Herbrand + Lifting Lemma',
          subtitle: 'Bridging infinite First-Order models down to finite propositional unsatisfiability.',
          tag: 'Completeness Proof',
          takeaway: 'Any unsatisfiable FOL clause set has a finite unsatisfiable set of ground instances (Herbrand), whose ground resolution proof lifts back up step-by-step via MGU.',
          visual: (
            <Derivation
              title="3-Step Refutation Completeness Proof Roadmap (Robinson 1965)"
              steps={[
                {
                  label: '1. Herbrand’s Theorem (Finite Ground Witness)',
                  tex: 'S \\text{ is UNSAT} \\iff \\exists\\, \\text{finite ground instances } S\' \\subseteq \\mathcal{H}(S) \\text{ s.t. } S\' \\text{ is UNSAT}',
                  note: 'By Compactness + Skolemization, if S has no model, some finite subset S\' of ground clauses built from S’s constants & functions is already propositionally UNSAT!',
                },
                {
                  label: '2. Propositional Ground Resolution Completeness',
                  tex: 'S\' \\text{ is prop-UNSAT} \\implies \\exists \\text{ ground resolution tree } T\' : S\' \\vdash_{\\text{prop}} \\square',
                  note: 'From Chapter 5, finite propositional UNSAT sets always admit a finite resolution refutation down to □.',
                },
                {
                  label: '3. The Lifting Lemma (Ground → First-Order via MGU)',
                  tex: '\\text{Ground resolvent of } C_1\\sigma_1, C_2\\sigma_2 \\Longleftarrow \\text{Instance of Lifted Resolvent/Factor of } C_1, C_2 \\text{ with MGU } \\mu',
                  note: 'Because MGU μ is strictly more general than any ground unifier σ, every ground step in T\' lifts into a valid FOL resolution/factoring step, ending at □!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Pause and appreciate the beauty of this 3-step argument. Even though the Herbrand universe of a formula
                with a function symbol like <MathFormula tex="s(x)" /> is <strong>countably infinite</strong>,
                unsatisfiability always triggers in a <em>finite</em> ground slice <MathFormula tex="S'" />!
              </p>
              <Callout kind="invariant" title="Semi-Decidability (Church–Turing Limit)">
                Refutation completeness means: if <MathFormula tex="\text{KB} \models \alpha" />, fair resolution (e.g.
                set-of-support + level saturation) is <em>guaranteed</em> to halt with <MathFormula tex="\square" />.
                However, if <MathFormula tex="\text{KB} \not\models \alpha" />, resolution may generate infinitely many
                clauses (<code>P(a), P(f(a)), P(f(f(a))), ...</code>) and never terminate! FOL entailment is{' '}
                <strong>semi-decidable</strong>, not decidable.
              </Callout>
            </>
          ),
        },
        {
          id: 'fol-interactive-lab-slide',
          title: 'Interactive Lab: Robinson MGU, Occurs-Check & FOL Resolution',
          subtitle: 'Step through unification queues, toggle the Prolog occurs-check trap, and watch Factoring finish a proof.',
          tag: 'Interactive Lab',
          takeaway: 'Test both MGU mode (Preset 2 Occurs-Check ON vs OFF) and FOL Resolution mode (Proof B Factoring) directly inside the simulator.',
          visual: <UnificationResolutionLab />,
          notes: (
            <p>
              Switch between <strong>Robinson MGU Mode</strong> and <strong>FOL Resolution Mode</strong> using the
              buttons in the header. In Preset 2, toggle <em>Occurs-Check ON vs. OFF</em> to observe the exact moment
              Prolog’s omission creates an infinite cyclic term, then inspect <em>Proof B</em> in Resolution mode to see
              why factoring collapses 2-literal symmetric clauses to <MathFormula tex="\square" />.
            </p>
          ),
        },
        {
          id: 'check-completeness-factoring',
          title: 'Retrieval Check: Herbrand Lifting & Factoring',
          subtitle: 'Verify what happens when a FOL formula is valid vs. non-entailed, and why factoring exists.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A theorem prover runs pure binary resolution (with MGU, but WITHOUT Factoring) on a finite set of First-Order clauses."
              prompt="Which statement accurately describes the prover’s completeness and termination behavior?"
              options={[
                {
                  id: 'a',
                  label: 'Complete and decidable — it halts with SAT or UNSAT on every FOL input',
                  detail: 'MGU keeps clause sizes bounded',
                },
                {
                  id: 'b',
                  label: 'Sound and complete, because Herbrand’s Theorem guarantees finite ground resolution without factoring',
                  detail: 'Ground instances collapse duplicates automatically',
                },
                {
                  id: 'c',
                  label: 'Sound, but INCOMPLETE — it can fail to refute UNSAT sets like {P(x) ∨ P(y), ¬P(u) ∨ ¬P(v)}, and even with factoring FOL remains semi-decidable',
                  detail: 'Factoring is required for refutation completeness, and non-entailed formulas can still run forever',
                },
                {
                  id: 'd',
                  label: 'Unsound, because lifting MGU can derive formulas that fail under finite domains',
                  detail: 'MGU over-generalizes existential witnesses',
                },
              ]}
              correctId="c"
              explanation="Binary resolution + MGU is sound, but incomplete without Factoring because distinct-variable duplicates like P(x) ∨ P(y) never collapse to a unit clause during binary resolution alone. Even after adding Factoring to achieve refutation completeness (via Herbrand + Lifting Lemma), FOL validity remains semi-decidable."
            />
          ),
          notes: (
            <p>
              To tame semi-decidability in practice, AI systems either restrict expressivity into decidable fragments like{' '}
              <strong>Description Logics</strong> (Section 6.3.1) or guide search with learned neural heuristics (Section
              6.3.2)!
            </p>
          ),
        },
      ],
    },
  ],
};
