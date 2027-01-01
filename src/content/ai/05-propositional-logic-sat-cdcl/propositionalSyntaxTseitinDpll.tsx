import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment, MathFormula } from '@/primitives';

function PropositionalInferenceSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Propositional logic entailment in worlds versus syntactic proof by resolution refutation"
    >
      <defs>
        <marker id="propArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="propArrOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Semantic Entailment */}
      <rect x="14" y="12" width="380" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="32" y="34" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Semantic Entailment (KB ⊨ α)
      </text>
      <text x="32" y="50" fontSize="9.8" fill="var(--text-muted)">
        Every truth assignment (model) satisfying KB also satisfies α
      </text>

      <ellipse cx="204" cy="128" rx="146" ry="64" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="78" y="84" fontSize="9.2" fontWeight="650" fill="var(--text-muted)">
        All 2ⁿ Interpretations
      </text>

      <ellipse cx="204" cy="134" rx="104" ry="44" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="204" y="106" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        Models(α): α = True
      </text>

      <ellipse cx="204" cy="142" rx="64" ry="26" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="204" y="146" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        Models(KB) ⊆ Models(α)
      </text>

      {/* Right: Syntactic Resolution Proof */}
      <rect x="424" y="12" width="382" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="442" y="34" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Resolution Refutation (KB ∧ ¬α ⊢ □)
      </text>
      <text x="442" y="50" fontSize="9.8" fill="var(--text-muted)">
        Add negated query ¬α to KB and derive empty clause □
      </text>

      <rect x="444" y="68" width="154" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="521" y="90" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        (A ∨ B)
      </text>

      <rect x="632" y="68" width="154" height="36" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="709" y="90" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        (¬B ∨ C)
      </text>

      <line x1="521" y1="104" x2="594" y2="132" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#propArr)" />
      <line x1="709" y1="104" x2="636" y2="132" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#propArr)" />

      <rect x="530" y="134" width="170" height="34" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="615" y="155" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Resolvent: (A ∨ C)
      </text>

      <text x="615" y="192" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Cancel complementary literals B and ¬B; repeat until □
      </text>
    </svg>
  );
}

function TseitinGateSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between exponential distributive CNF blowup and linear Tseitin transformation with auxiliary gate variables"
    >
      <defs>
        <marker id="tsArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Distributive Blowup */}
      <rect x="14" y="12" width="320" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="30" y="34" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        Naive Distribution: O(2ⁿ) Blowup
      </text>
      <text x="30" y="52" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (a₁∧b₁) ∨ (a₂∧b₂) ∨ ... ∨ (aₙ∧bₙ)
      </text>
      <rect x="30" y="68" width="288" height="74" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="174" y="88" textAnchor="middle" fontSize="9.8" fontWeight="650" fill="var(--danger)">
        Distributing ∨ over ∧ picks 1 literal per pair:
      </text>
      <text x="174" y="108" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        (a₁∨a₂∨...∨aₙ) ∧ (b₁∨a₂∨...∨aₙ) ∧ ...
      </text>
      <text x="174" y="128" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        n = 30 pairs ⇒ 2³⁰ = 1.07 BILLION clauses!
      </text>
      <text x="174" y="176" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Logically equivalent, but blows up RAM before solving starts
      </text>

      {/* Right: Tseitin Transformation */}
      <rect x="352" y="12" width="454" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="370" y="34" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        Tseitin Encoding: Linear O(n) Equisatisfiable CNF
      </text>
      <text x="370" y="52" fontSize="9.5" fill="var(--text-muted)">
        Introduce one fresh variable gᵢ per internal gate; assert gᵢ ↔ op(inputs)
      </text>

      <rect x="370" y="68" width="136" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="438" y="87" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        g₁ ↔ (a₁ ∧ b₁)
      </text>
      <text x="438" y="103" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        3 short clauses
      </text>

      <rect x="370" y="124" width="136" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="438" y="143" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        g₂ ↔ (a₂ ∧ b₂)
      </text>
      <text x="438" y="159" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        3 short clauses
      </text>

      <line x1="506" y1="90" x2="554" y2="112" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#tsArr)" />
      <line x1="506" y1="146" x2="554" y2="124" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#tsArr)" />

      <rect x="558" y="88" width="232" height="62" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="674" y="108" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        g_top ↔ (g₁ ∨ g₂ ∨ ... ∨ gₙ)
      </text>
      <text x="674" y="126" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        + Unit Clause: (g_top)
      </text>
      <text x="674" y="142" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        n = 30 pairs ⇒ only ~92 clauses total!
      </text>

      <text x="579" y="190" textAnchor="middle" fontSize="9.2" fontWeight="650" fill="var(--ok)">
        SAT(original) ⇔ SAT(Tseitin CNF) — linear size &amp; 3-SAT friendly!
      </text>
    </svg>
  );
}

const DPLL_PYTHON_CODE = `def dpll(clauses, assign):
    # 1. Unit Propagation (Boolean Constraint Propagation)
    while True:
        unit_lit = find_unit_clause(clauses, assign)
        if unit_lit is None:
            break
        assign[var(unit_lit)] = polarity(unit_lit)
        if has_conflict(clauses, assign):
            return None  # Falsified clause -> backtrack!

    # 2. All clauses satisfied? Return model
    if all_satisfied(clauses, assign):
        return assign

    # 3. Pure Literal Elimination (optional in CDCL, classic in DPLL)
    pure = find_pure_literal(clauses, assign)
    if pure is not None:
        return dpll(clauses, {**assign, var(pure): polarity(pure)})

    # 4. Branch on an unassigned variable (Decision)
    x = pick_unassigned_var(clauses, assign)
    for val in (True, False):
        res = dpll(clauses, {**assign, x: val})
        if res is not None:
            return res
    return None  # Exhausted both branches -> chronological backtrack`;

export const propositionalSyntaxTseitinDpllTopic: Topic = {
  id: 'propositional-syntax-tseitin-dpll',
  number: '5.1',
  title: 'Propositional Logic, Tseitin CNF & DPLL Search',
  summary:
    'Build the foundations of Boolean reasoning: syntax vs. model semantics, resolution refutation soundness, polynomial Tseitin CNF encodings, and DPLL backtracking with chronological thrashing.',
  status: 'ready',
  sections: [
    {
      id: 'prop-syntax-semantics-resolution',
      number: '5.1.1',
      title: 'Propositional Syntax, Semantics & Resolution Soundness',
      depth: 'concept',
      summary:
        'Distinguish syntax from truth-table semantics, formalize entailment vs. satisfiability, and prove queries via resolution refutation.',
      prerequisites: ['Chapters 1–4 (Agent state representations & CSP variables)'],
      terms: ['atom', 'literal', 'interpretation', 'model', 'satisfiable', 'entailment', 'resolution', 'refutation'],
      slides: [
        {
          id: 'prop-motivation-vocab',
          title: 'Why Propositional Logic Powers Automated Reasoning',
          subtitle: 'Turning messy real-world constraints into crisp Boolean formulas a solver can decide mechanically.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway:
            'Propositional logic separates what is true in all valid worlds (entailment) from mechanical symbol manipulation (inference) — and a sound solver never invents false conclusions.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--ok)',
                  padding: '0.55rem 0.78rem',
                  fontSize: '0.81rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--ok)' }}>Motivating Problem:</strong> Imagine an autonomous warehouse
                robot navigating a dark grid. Its sensors say: <em>“No breeze in cell (1,1), breeze in cell (2,1).”</em>{' '}
                Each square might contain a pit. Rather than hard-coding brittle <code>if/else</code> chains, the robot
                encodes physics rules as Boolean facts and asks a solver: <em>“Does the knowledge base force Pit(3,1) to
                be true?”</em>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Syntax Vocabulary (Symbols)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Atom (Proposition):</strong> An indivisible True/False claim, e.g. <code>P₁</code> or{' '}
                        <code>Pit_3_1</code>.
                      </li>
                      <li>
                        <strong>Literal:</strong> Either a positive atom <code>x</code> or its negation <code>¬x</code>.
                      </li>
                      <li>
                        <strong>Connectives:</strong> Negation <code>¬</code>, Conjunction <code>∧</code> (AND),
                        Disjunction <code>∨</code> (OR), Implication <code>→</code>, Biconditional <code>↔</code>.
                      </li>
                      <li>
                        <strong>Clause:</strong> A disjunction of literals, e.g. <code>(¬A ∨ B ∨ C)</code>.
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Semantics Vocabulary (Truth)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Interpretation (Truth Assignment):</strong> A map assigning <code>True</code> or{' '}
                        <code>False</code> to every atom.
                      </li>
                      <li>
                        <strong>Model:</strong> An interpretation that makes a formula <code>True</code>.
                      </li>
                      <li>
                        <strong>Satisfiable (SAT) vs. Unsatisfiable (UNSAT):</strong> Has ≥ 1 model vs. 0 models (e.g.,{' '}
                        <code>P ∧ ¬P</code>).
                      </li>
                      <li>
                        <strong>Entailment (<code>KB ⊨ α</code>):</strong> Every model of <code>KB</code> is also a
                        model of <code>α</code>.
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
                Search algorithms in Chapters 2–4 treated states as atomic nodes or finite-domain variables. Logic gives
                an AI agent a <strong>compositional representation</strong>: a Knowledge Base (<code>KB</code>) of
                sentences that describe constraints declaratively, independent of the inference algorithm.
              </p>
              <p>
                Keep the boundary between <strong>syntax</strong> and <strong>semantics</strong> razor-sharp: syntax
                is just grammar (strings like <code>A → B</code>), whereas semantics defines what those strings mean in
                possible worlds (truth assignments). Entailment <code>KB ⊨ α</code> is a semantic fact about all{' '}
                <MathFormula tex="2^n" /> worlds; an inference rule <code>KB ⊢ α</code> is a syntactic shortcut that
                computes the same answer without enumerating every row of a truth table.
              </p>
              <Callout kind="invariant" title="Soundness & Completeness">
                An inference algorithm is <strong>sound</strong> if every formula it derives is genuinely entailed (
                <code>KB ⊢ α ⇒ KB ⊨ α</code>), and <strong>complete</strong> if it can derive every entailed formula (
                <code>KB ⊨ α ⇒ KB ⊢ α</code>).
              </Callout>
            </>
          ),
        },
        {
          id: 'prop-entailment-vs-resolution',
          title: 'Entailment, Satisfiability & Resolution Refutation',
          subtitle: 'Reducing entailment checking to unsatisfiability testing via proof by contradiction.',
          tag: 'Core Theorem',
          takeaway: 'KB ⊨ α holds if and only if (KB ∧ ¬α) is UNSAT — reducing all logical deduction to a single SAT/UNSAT engine.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <PropositionalInferenceSvg />
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--accent)',
                  padding: '0.48rem 0.75rem',
                  fontSize: '0.79rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--accent)' }}>Single Inference Rule Needed:</strong> Binary{' '}
                <strong>Resolution</strong> takes two clauses containing complementary literals <MathFormula tex="p" />{' '}
                and <MathFormula tex="\neg p" /> — namely <MathFormula tex="(p \lor A)" /> and{' '}
                <MathFormula tex="(\neg p \lor B)" /> — and produces the resolvent <MathFormula tex="(A \lor B)" />.
                Resolving <MathFormula tex="(p)" /> with <MathFormula tex="(\neg p)" /> yields the{' '}
                <strong>empty clause</strong> <MathFormula tex="\square" /> (contradiction!).
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Looking at diagram A, <MathFormula tex="\text{KB} \models \alpha" /> means there is{' '}
                <strong>no world</strong> where <MathFormula tex="\text{KB}" /> is True and{' '}
                <MathFormula tex="\alpha" /> is False. In symbols:
              </p>
              <MathFormula
                tex="\text{KB} \models \alpha \iff (\text{KB} \land \neg \alpha) \text{ is Unsatisfiable (UNSAT)}"
                display
              />
              <p>
                That equivalence is why modern AI and verification build ultra-fast <strong>SAT solvers</strong>{' '}
                rather than separate theorem provers for every task: to prove <MathFormula tex="\alpha" />, negate it,
                conjoin it with <MathFormula tex="\text{KB}" />, and ask whether any model exists.
              </p>
              <p>
                Diagram B shows <strong>Resolution Refutation</strong>. Resolution is <em>sound</em> (any assignment
                satisfying both <MathFormula tex="p \lor A" /> and <MathFormula tex="\neg p \lor B" /> must make
                either <MathFormula tex="A" /> or <MathFormula tex="B" /> true regardless of <MathFormula tex="p" />) and{' '}
                <em>refutation-complete</em>: if a set of clauses is UNSAT, repeated resolution is guaranteed to derive
                the empty clause <MathFormula tex="\square" />.
              </p>
            </>
          ),
        },
        {
          id: 'prop-worked-resolution-example',
          title: 'Worked Hand Example: Robot Pit Deduction by Resolution',
          subtitle: 'Proving ¬Pit_2_1 from sensor clauses in four mechanical steps.',
          tag: 'Worked Example',
          takeaway: 'Never resolve on TWO pairs of complementary literals at once — e.g. resolving (A ∨ B) and (¬A ∨ ¬B) on both A and B falsely yields □!',
          visual: (
            <Derivation
              title="Resolution Refutation: Prove KB ⊨ ¬P₂₁"
              steps={[
                {
                  label: 'Knowledge Base + Negated Query',
                  tex: 'C_1: (\\neg B_{11} \\lor P_{12} \\lor P_{21}), \\quad C_2: (\\neg P_{12} \\lor B_{11}), \\quad C_3: (\\neg P_{21} \\lor B_{11}), \\quad C_4: (\\neg B_{11}), \\quad Q: (P_{21})',
                  note: 'Sensor says no breeze at (1,1): ¬B₁₁. To prove ¬P₂₁, we add its negation Q = (P₂₁) and hunt for □.',
                },
                {
                  label: 'Resolve C₃ and Q on P₂₁',
                  tex: '(\\neg P_{21} \\lor B_{11}) \\bowtie (P_{21}) \\implies C_5: (B_{11})',
                  note: 'Cancel complementary literals ¬P₂₁ and P₂₁, leaving unit clause (B₁₁).',
                },
                {
                  label: 'Resolve C₅ and C₄ on B₁₁',
                  tex: '(B_{11}) \\bowtie (\\neg B_{11}) \\implies \\square \\text{ (Empty Clause)}',
                  note: 'Contradiction derived! Since KB ∧ P₂₁ is UNSAT, KB ⊨ ¬P₂₁ is mathematically guaranteed.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the step-by-step derivation above. Notice we did not even need <MathFormula tex="C_1" /> or{' '}
                <MathFormula tex="C_2" /> — focusing on unit clauses <MathFormula tex="Q=(P_{21})" /> and{' '}
                <MathFormula tex="C_4=(\neg B_{11})" /> immediately collapsed the search to contradiction.
              </p>
              <Callout kind="pitfall" title="The Double-Resolution Trap">
                Resolving <MathFormula tex="(A \lor B)" /> with <MathFormula tex="(\neg A \lor \neg B)" /> on{' '}
                <MathFormula tex="A" /> yields <MathFormula tex="(B \lor \neg B)" />, which is a{' '}
                <strong>tautology</strong> (always True — useless!), NOT the empty clause <MathFormula tex="\square" />.
                Always cancel <em>strictly one</em> complementary pair per resolution step!
              </Callout>
            </>
          ),
        },
        {
          id: 'check-prop-resolution',
          title: 'Retrieval Check: Soundness & Resolution Pitfalls',
          subtitle: 'Verify the difference between tautological resolvents and valid refutation.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An engineer tries to check whether clause set S = { (x ∨ y), (¬x ∨ ¬y) } is unsatisfiable. They cancel x with ¬x AND y with ¬y in a single step, claiming S derives □ (UNSAT)."
              prompt="What went wrong with the engineer’s deduction?"
              options={[
                {
                  id: 'a',
                  label: 'Resolution can only be applied to 3-SAT clauses with at least 3 literals',
                  detail: '2-literal clauses cannot be resolved',
                },
                {
                  id: 'b',
                  label: 'S is UNSAT, but only via pure literal elimination rather than resolution',
                  detail: 'x and y are pure literals in S',
                },
                {
                  id: 'c',
                  label: 'Binary resolution cancels only ONE variable per step: resolving on x yields (y ∨ ¬y) ≡ True, and S is actually SAT (e.g. x=True, y=False)',
                  detail: 'Double-cancelling is unsound; S encodes x ≠ y (XOR), which has 2 satisfying models',
                },
                {
                  id: 'd',
                  label: 'You must negate S first before checking whether S itself is satisfiable',
                  detail: 'Satisfiability testing requires negating the entire formula',
                },
              ]}
              correctId="c"
              explanation="Binary resolution cancels strictly one complementary literal pair per step. Cancelling x and ¬x in (x ∨ y) and (¬x ∨ ¬y) produces (y ∨ ¬y), a tautology. Indeed, S simply asserts x ≠ y, which is satisfied by (x=T, y=F) and (x=F, y=T)."
            />
          ),
          notes: (
            <p>
              Always keep tautological resolvents like <MathFormula tex="(y \lor \neg y)" /> out of your clause database
              — they add zero constraints and waste solver memory.
            </p>
          ),
        },
      ],
    },
    {
      id: 'cnf-and-tseitin-transformation',
      number: '5.1.2',
      title: 'CNF & Polynomial Tseitin Transformation',
      depth: 'mechanism',
      summary:
        'Convert arbitrary Boolean circuits into Conjunctive Normal Form in linear O(n) time without exponential distributive blowup.',
      prerequisites: ['Section 5.1.1 (Literals, Clauses, Satisfiability)'],
      terms: ['CNF', 'DNF', 'distributive blowup', 'Tseitin transformation', 'equisatisfiability', 'auxiliary variable'],
      slides: [
        {
          id: 'cnf-blowup-problem',
          title: 'Why Every SAT Solver Demands CNF — and Naive Conversion Fails',
          subtitle: 'Conjunctive Normal Form standardizes formulas into uniform clauses, but distribution explodes.',
          tag: 'Motivation & Problem',
          takeaway: 'Naive distributive CNF conversion takes exponential O(2ⁿ) space on sums-of-products; Tseitin avoids this completely by introducing O(n) auxiliary gate variables.',
          visual: <TseitinGateSvg />,
          notes: (
            <>
              <p>
                A formula is in <strong>Conjunctive Normal Form (CNF)</strong> if it is a conjunction (AND) of clauses,
                where each clause is a disjunction (OR) of literals:
              </p>
              <MathFormula tex="\Phi = \bigwedge_{i=1}^{m} \left(\bigvee_{j=1}^{k_i} \ell_{i,j}\right)" display />
              <p>
                Here <MathFormula tex="m" /> is the clause count and <MathFormula tex="\ell_{i,j}" /> are literals. Why do
                solvers insist on CNF? Because if <em>any single clause</em> becomes False, the entire formula is
                immediately False! That uniform structure enables blazingly fast array-based propagation.
              </p>
              <p>
                However, look at the left panel of the diagram: a tiny 60-variable Disjunctive Normal Form (DNF) formula{' '}
                <MathFormula tex="\bigvee_{i=1}^{30} (a_i \land b_i)" /> expands via{' '}
                <MathFormula tex="X \lor (Y \land Z) \equiv (X \lor Y) \land (X \lor Z)" /> into{' '}
                <MathFormula tex="2^{30} \approx 1.07 \times 10^9" /> clauses — crashing memory before search even begins!
              </p>
            </>
          ),
        },
        {
          id: 'tseitin-gate-rules',
          title: 'Tseitin Gate-Variable Rules & Equisatisfiability',
          subtitle: 'Encoding every AST gate with 3–4 short clauses while preserving SAT/UNSAT answers.',
          tag: 'Algorithm',
          fragments: 2,
          takeaway:
            'Tseitin CNF is equisatisfiable (same SAT/UNSAT verdict) rather than logically equivalent over the original variables alone — each model over original variables extends uniquely to the gate variables.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Standard Tseitin Gate Encodings
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.8rem' }}>
                      <div>
                        <strong>NOT gate</strong> <MathFormula tex="g \leftrightarrow \neg a" />:
                        <div className="mono" style={{ color: 'var(--text-secondary)', marginTop: 2 }}>
                          (¬g ∨ ¬a) ∧ (g ∨ a)
                        </div>
                      </div>
                      <div>
                        <strong>AND gate</strong> <MathFormula tex="g \leftrightarrow (a \land b)" />:
                        <div className="mono" style={{ color: 'var(--text-secondary)', marginTop: 2 }}>
                          (¬g ∨ a) ∧ (¬g ∨ b) ∧ (g ∨ ¬a ∨ ¬b)
                        </div>
                      </div>
                      <div>
                        <strong>OR gate</strong> <MathFormula tex="g \leftrightarrow (a \lor b)" />:
                        <div className="mono" style={{ color: 'var(--text-secondary)', marginTop: 2 }}>
                          (g ∨ ¬a) ∧ (g ∨ ¬b) ∧ (¬g ∨ a ∨ b)
                        </div>
                      </div>
                      <div>
                        <strong>XOR gate</strong> <MathFormula tex="g \leftrightarrow (a \oplus b)" />:
                        <div className="mono" style={{ color: 'var(--text-secondary)', marginTop: 2 }}>
                          (¬g∨¬a∨¬b) ∧ (¬g∨a∨b) ∧ (g∨¬a∨b) ∧ (g∨a∨¬b)
                        </div>
                      </div>
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--warn)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Equisatisfiability vs. Equivalence
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Why not logically equivalent?</strong> Tseitin adds fresh auxiliary variables{' '}
                        <code>g₁, g₂, ...</code> that did not exist in the original formula <MathFormula tex="\varphi" />.
                      </li>
                      <li>
                        <strong>Equisatisfiability invariant:</strong> Every truth assignment to the original inputs
                        uniquely determines every gate output <MathFormula tex="g_i" />. Thus{' '}
                        <MathFormula tex="\varphi" /> has a model <strong>iff</strong>{' '}
                        <MathFormula tex="\text{Tseitin}(\varphi) \land g_{\text{root}}" /> has a model!
                      </li>
                      <li>
                        <strong>Polarized (Plaisted–Greenbaum) optimization:</strong> If a gate only appears positively,
                        you only need one direction <MathFormula tex="g \rightarrow (a \land b)" />, cutting clauses in
                        half!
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
                Tseitin (1968) turns any arbitrary Boolean circuit or parse tree of size <MathFormula tex="n" /> into
                CNF of size <MathFormula tex="O(n)" /> with at most 3–4 literals per clause. Each internal node gets a
                fresh variable <MathFormula tex="g" /> asserting <MathFormula tex="g \leftrightarrow \text{op}(a,b)" />,
                and finally we assert the unit clause <MathFormula tex="(g_{\text{root}})" />.
              </p>
              <Callout kind="pitfall" title="Do NOT Negate a Tseitin CNF Directly!">
                Because Tseitin introduces existential auxiliary variables (<MathFormula tex="\exists g_1\dots g_k" />),
                you cannot check validity of <MathFormula tex="\varphi" /> by simply negating all Tseitin clauses.
                Instead, either negate the original formula <MathFormula tex="\neg\varphi" /> <em>before</em> running
                Tseitin, or keep the gate definitions unchanged and flip only the root assertion from{' '}
                <code>(g_root)</code> to <code>(¬g_root)</code>!
              </Callout>
            </>
          ),
        },
        {
          id: 'tseitin-worked-example',
          title: 'Worked Hand Example: Tseitin Encoding of ((P ∧ Q) ∨ R)',
          subtitle: 'Tracing every gate variable, clause generation, and root assertion.',
          tag: 'Worked Example',
          takeaway: 'Every binary gate adds at most 3 clauses of length ≤ 3, guaranteeing linear O(n) growth on arbitrarily deep formulas.',
          visual: (
            <Derivation
              title="Tseitin Transformation on φ = ((P ∧ Q) ∨ R)"
              steps={[
                {
                  label: 'Assign Fresh Gate Variables Bottom-Up',
                  tex: 'g_1 \\leftrightarrow (P \\land Q), \\qquad g_2 \\leftrightarrow (g_1 \\lor R)',
                  note: 'We introduce two auxiliary Boolean variables: g₁ for the inner AND gate, and g₂ for the top-level OR gate.',
                },
                {
                  label: 'Expand g₁ ↔ (P ∧ Q) into CNF',
                  tex: '(\\neg g_1 \\lor P) \\land (\\neg g_1 \\lor Q) \\land (g_1 \\lor \\neg P \\lor \\neg Q)',
                  note: 'First two clauses encode g₁ → P∧Q; third clause encodes (P∧Q) → g₁.',
                },
                {
                  label: 'Expand g₂ ↔ (g₁ ∨ R) into CNF',
                  tex: '(g_2 \\lor \\neg g_1) \\land (g_2 \\lor \\neg R) \\land (\\neg g_2 \\lor g_1 \\lor R)',
                  note: 'First two clauses encode (g₁∨R) → g₂; third clause encodes g₂ → (g₁∨R).',
                },
                {
                  label: 'Assert the Root Gate Unit Clause',
                  tex: '\\text{Tseitin}(\\varphi) = [\\text{clauses}(g_1)] \\land [\\text{clauses}(g_2)] \\land (g_2)',
                  note: 'Total = 7 short clauses (at most 3 literals each). Flipping (g₂) to (¬g₂) encodes ¬φ in O(1) extra work!',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Verify with a quick mental test: set <MathFormula tex="P=0, Q=1, R=1" />. Then{' '}
              <MathFormula tex="g_1" /> is forced to <MathFormula tex="0" /> by{' '}
              <MathFormula tex="(\neg g_1 \lor P)" />, and <MathFormula tex="g_2" /> is forced to{' '}
              <MathFormula tex="1" /> by <MathFormula tex="(g_2 \lor \neg R)" /> — satisfying all 7 clauses. Conversely,
              if <MathFormula tex="P=0, R=0" />, then <MathFormula tex="g_1=0" /> and{' '}
              <MathFormula tex="(\neg g_2 \lor g_1 \lor R)" /> forces <MathFormula tex="g_2=0" />, conflicting with{' '}
              <MathFormula tex="(g_2)" />.
            </p>
          ),
        },
        {
          id: 'check-tseitin-negation',
          title: 'Retrieval Check: Tseitin Negation & Equisatisfiability',
          subtitle: 'Check how to test whether a Tseitin-encoded circuit is a tautology.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="You have converted a complex 500-gate circuit φ into 1,501 Tseitin CNF clauses: 1,500 gate-definition clauses G(x, g) plus the single root unit clause (g_out)."
              prompt="How do you correctly check whether φ is valid (a tautology) using a SAT solver?"
              options={[
                {
                  id: 'a',
                  label: 'Keep the 1,500 gate-definition clauses G(x, g) intact, replace (g_out) with (¬g_out), and check if the result is UNSAT',
                  detail: 'Gate definitions still force g_out to equal φ(x), so ¬g_out tests whether φ(x) can ever be False',
                },
                {
                  id: 'b',
                  label: 'Negate every literal inside all 1,501 clauses and check if the result is SAT',
                  detail: 'De Morgan swaps every ∧ and ∨ in the CNF',
                },
                {
                  id: 'c',
                  label: 'Delete the root unit clause (g_out) and check if G(x, g) alone is UNSAT',
                  detail: 'Without (g_out), the gate clauses test validity',
                },
                {
                  id: 'd',
                  label: 'Run distributive expansion on G(x, g) first because Tseitin breaks validity checks',
                  detail: 'Auxiliary variables invalidate tautology checking',
                },
              ]}
              correctId="a"
              explanation="For any input assignment x, the 1,500 gate clauses G(x, g) uniquely constrain g_out = φ(x). Therefore, G(x, g) ∧ (¬g_out) is satisfiable iff there exists an input x making φ(x) = False. If it is UNSAT, φ is valid!"
            />
          ),
          notes: (
            <p>
              This incremental root-assumption trick is how hardware equivalence checkers and bounded model checkers
              reuse the exact same Tseitin circuit encoding across thousands of queries via{' '}
              <code>solve(assumptions=[-g_out])</code>.
            </p>
          ),
        },
      ],
    },
    {
      id: 'dpll-backtracking-thrashing',
      number: '5.1.3',
      title: 'DPLL Backtracking & Chronological Thrashing',
      depth: 'mechanism',
      summary:
        'Trace the classic Davis–Putnam–Logemann–Loveland algorithm and uncover why blind chronological backtracking thrashes exponentially.',
      prerequisites: ['Section 5.1.2 (CNF formulas)'],
      terms: ['DPLL', 'unit clause', 'unit propagation', 'BCP', 'pure literal', 'chronological backtracking', 'thrashing'],
      slides: [
        {
          id: 'dpll-vocab-intuition',
          title: 'DPLL: Turning Exponential Guesswork into Forced Deduction',
          subtitle: 'Two simple rules — Unit Propagation and Pure Literals — collapse huge subtrees before branching.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway:
            'DPLL combines backtracking search with Boolean Constraint Propagation (BCP): every unit clause forces its remaining literal immediately, triggering cascades of deductions.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--accent)',
                  padding: '0.52rem 0.78rem',
                  fontSize: '0.81rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--accent)' }}>Plain-English Intuition:</strong> Think of Sudoku. You do
                not guess all 81 squares at once and check at the end. As soon as you write a <code>7</code> in one cell,
                other cells in that row or box drop down to <em>only one legal digit</em>, which you fill in immediately
                before guessing again. In SAT, that forced move is <strong>Unit Propagation</strong>.
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Rule 1: Unit Propagation (BCP)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A <strong>unit clause</strong> has all literals assigned <code>False</code> except <em>one</em>{' '}
                      unassigned literal <MathFormula tex="\ell" />. For the clause to survive, <MathFormula tex="\ell" />{' '}
                      <strong>must</strong> be assigned <code>True</code> immediately — no branching!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Rule 2: Pure Literal &amp; Splitting
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A <strong>pure literal</strong> appears with only one polarity across all unresolved clauses (only{' '}
                      <code>x</code>, never <code>¬x</code>), so setting it <code>True</code> can never hurt. When no
                      forced rules apply, <strong>Split</strong> (decide <code>x=T</code>, else backtrack to{' '}
                      <code>x=F</code>).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Published by Davis, Logemann, and Loveland in 1962 (refining Davis &amp; Putnam 1960),{' '}
                <strong>DPLL</strong> replaced memory-explosive variable elimination with depth-first search over partial
                assignments, needing only <MathFormula tex="O(n)" /> stack space.
              </p>
              <p>
                Modern CDCL solvers retain <strong>Boolean Constraint Propagation (BCP)</strong> as their hot inner loop
                (~80–90% of CPU cycles!), though they usually drop pure-literal elimination because tracking global
                polarity counts across millions of clauses costs more than it saves.
              </p>
            </>
          ),
        },
        {
          id: 'dpll-code-walkthrough',
          title: 'DPLL Recursive Engine Walkthrough',
          subtitle: 'Following the decision, unit propagation, and chronological backtrack loop.',
          tag: 'Code Walkthrough',
          takeaway: 'Every recursive call returns to the MOST RECENT decision variable — even if that decision had nothing to do with the conflict.',
          visual: (
            <CodeWalkthrough
              title="Classic Recursive DPLL"
              filename="dpll.py"
              language="python"
              code={DPLL_PYTHON_CODE}
              steps={[
                {
                  title: 'Exhaustive Unit Propagation (BCP)',
                  lines: [2, 3, 4, 5, 6, 7, 8],
                  tag: 'Propagation',
                  explanation:
                    'Repeatedly find any clause with 1 unassigned literal and all others False. Force that literal True; if any clause becomes all-False, abort this branch immediately.',
                },
                {
                  title: 'Terminal Success Check',
                  lines: [10, 11, 12],
                  tag: 'SAT',
                  explanation:
                    'Once every clause contains at least one True literal, the partial assignment extends trivially to a full satisfying model.',
                },
                {
                  title: 'Pure Literal Elimination',
                  lines: [14, 15, 16, 17],
                  tag: 'Simplification',
                  explanation:
                    'If a variable appears only positively (or only negatively) in unsatisfied clauses, assign it to satisfy all those clauses in one shot.',
                },
                {
                  title: 'Branch & Chronological Backtrack',
                  lines: [19, 20, 21, 22, 23, 24],
                  tag: 'Thrashing Risk',
                  explanation:
                    'Pick a variable x, try True, and if that fails, try False. Notice it blindly unwinds the most recent decision even if the conflict came from much earlier decisions!',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Read lines 19–24 carefully. Suppose you made 20 decisions in order <MathFormula tex="x_1, x_2, \dots, x_{20}" />,
              and <MathFormula tex="x_1 = \text{True}" /> combined with <MathFormula tex="x_{20} = \text{True}" />{' '}
              contradicts a clause. DPLL flips <MathFormula tex="x_{20}" />, hits another conflict caused by{' '}
              <MathFormula tex="x_1" /> and <MathFormula tex="x_2" />, and then wastes <MathFormula tex="2^{18}" /> steps
              flipping <MathFormula tex="x_3 \dots x_{19}" /> before ever realizing <MathFormula tex="x_1" /> was the
              real culprit!
            </p>
          ),
        },
        {
          id: 'dpll-thrashing-worked-example',
          title: 'Worked Hand Trace: Why DPLL Thrashes Chronologically',
          subtitle: 'Watching DPLL waste exponential work re-discovering the exact same conflict.',
          tag: 'Failure Mode',
          takeaway: 'Because DPLL forgets why a branch failed, it hits the same conflict across every assignment of unrelated intermediate variables.',
          visual: (
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="panel-box-title">Formula: (¬x₁ ∨ ¬x₄) ∧ (¬x₁ ∨ x₄) ∧ (x₂ ∨ x₃ ∨ x₅)</div>
              <div className="check-scenario mono" style={{ fontSize: '0.8rem' }}>
                Decision order: x₁=T → x₂=T → x₃=T → x₄=T (Conflict!)
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                <div className="panel-box" style={{ minWidth: 0, background: 'var(--danger-soft)', borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    DPLL Chronological Search
                  </div>
                  <ol style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>Decide <code>x₁=T</code>, <code>x₂=T</code>, <code>x₃=T</code>.</li>
                    <li>Clause <code>(¬x₁ ∨ ¬x₄)</code> forces <code>x₄=F</code>; clause <code>(¬x₁ ∨ x₄)</code> conflicts!</li>
                    <li>If <code>x₄</code> was decided before BCP caught it, DPLL flips <code>x₃=F</code>, re-hits the exact same <code>(x₁, x₄)</code> conflict!</li>
                    <li>Then flips <code>x₂=F</code>, tests <code>x₃=T, F</code> again — <MathFormula tex="2^k" /> wasted steps for <MathFormula tex="k" /> unrelated variables!</li>
                  </ol>
                </div>
                <div className="panel-box" style={{ minWidth: 0, background: 'var(--ok-soft)', borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    What CDCL Will Do Instead (Topic 5.2)
                  </div>
                  <ol style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>Analyze why the conflict happened: resolve <code>(¬x₁ ∨ ¬x₄)</code> with <code>(¬x₁ ∨ x₄)</code>.</li>
                    <li>Learn the permanent clause <code>(¬x₁)</code>!</li>
                    <li><strong>Backjump</strong> directly over <code>x₂, x₃, x₄</code> straight to Decision Level 0.</li>
                    <li>Never test <code>x₁=T</code> again for the rest of the run!</li>
                  </ol>
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              This contrast motivates everything in Topic 5.2. Chronological DPLL has <em>amnesia</em>: when it unwinds
              from a dead end, it throws away all knowledge of why that dead end occurred. Adding{' '}
              <strong>clause learning + non-chronological backjumping</strong> transforms DPLL into{' '}
              <strong>CDCL</strong>, scaling SAT solvers from hundreds of variables to millions.
            </p>
          ),
        },
        {
          id: 'check-dpll-thrashing',
          title: 'Retrieval Check: DPLL & Chronological Backtracking',
          subtitle: 'Identify why DPLL explores redundant branches under poor variable ordering.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A DPLL solver picks decision variables in fixed order x₁, x₂, ..., x₅₀. Setting x₁=True and x₂=True immediately makes a subset of clauses unsatisfiable once x₅₀ is reached, while variables x₃..x₄₉ do not appear in those clauses at all."
              prompt="Approximately how many times will chronological DPLL re-encounter the same (x₁, x₂, x₅₀) conflict before backtracking to x₂?"
              options={[
                {
                  id: 'a',
                  label: '1 time, because Pure Literal Elimination detects unused variables',
                  detail: 'Variables x₃..x₄₉ are skipped automatically',
                },
                {
                  id: 'b',
                  label: '47 times (linear in the gap between x₂ and x₅₀)',
                  detail: 'Each decision level flips once',
                },
                {
                  id: 'c',
                  label: '2 times — once for x₅₀=True and once for x₅₀=False',
                  detail: 'Unit propagation skips x₃..x₄₉',
                },
                {
                  id: 'd',
                  label: 'Up to 2⁴⁷ times — across every combination of the 47 unrelated intermediate variables x₃..x₄₉',
                  detail: 'Chronological backtracking must exhaust every branch above x₂ before flipping x₂',
                },
              ]}
              correctId="d"
              explanation="Without conflict-driven clause learning or backjumping, chronological DPLL only undoes the most recent decision (x₄₉, then x₄₈, ...). Since x₃..x₄₉ do not resolve the (x₁, x₂, x₅₀) conflict, DPLL re-discovers the exact same failure across all 2⁴⁷ assignments of x₃..x₄₉."
            />
          ),
          notes: (
            <p>
              Real-world encodings (planning, scheduling, hardware verification) routinely contain independent
              subcomponents. Without CDCL backjumping, unrelated subcomponents multiply their search trees instead of
              adding!
            </p>
          ),
        },
      ],
    },
  ],
};
