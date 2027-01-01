import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula, MetricChart } from '@/primitives';

function DescriptionLogicOwlSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Description Logic OWL architecture showing TBox schema axioms, ABox instance assertions, and decidable Tableau branching under the Open World Assumption"
    >
      <defs>
        <marker id="dlArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* TBox */}
      <rect x="14" y="12" width="252" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="30" y="34" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        TBox (Terminology / Schema)
      </text>
      <text x="30" y="50" fontSize="9.1" fill="var(--text-muted)">
        Concept &amp; Role axioms (OWL classes)
      </text>
      <rect x="28" y="64" width="224" height="58" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="140" y="84" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Parent ≡ Person ⊓ ∃hasChild.Person
      </text>
      <text x="140" y="106" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        HappyParent ⊑ ∀hasChild.Doctor
      </text>
      <rect x="28" y="134" width="224" height="58" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="140" y="154" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        Decidable Fragment (ALC / SROIQ)
      </text>
      <text x="140" y="172" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        2-variable guarded tree-model property!
      </text>

      {/* ABox */}
      <rect x="284" y="12" width="246" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.6" />
      <text x="300" y="34" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        ABox (Assertions / Facts)
      </text>
      <text x="300" y="50" fontSize="9.1" fill="var(--text-muted)">
        Individuals &amp; Open-World edges
      </text>
      <rect x="298" y="64" width="218" height="62" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="407" y="84" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Person(alice), Person(bob)
      </text>
      <text x="407" y="104" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        hasChild(alice, bob)
      </text>
      <rect x="298" y="136" width="218" height="56" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="407" y="156" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--warn)">
        Open World Assumption (OWA)
      </text>
      <text x="407" y="172" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Missing Doctor(bob) ≠ ¬Doctor(bob)!
      </text>

      <line x1="530" y1="110" x2="554" y2="110" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#dlArr)" />

      {/* Tableau Reasoner */}
      <rect x="556" y="12" width="250" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="572" y="34" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        Tableau Reasoner (Subsumption)
      </text>
      <text x="572" y="50" fontSize="9.1" fill="var(--text-muted)">
        Builds completion graph + blocking
      </text>
      <rect x="570" y="66" width="222" height="54" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="681" y="86" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--ok)">
        Entails: Parent(alice) ✓
      </text>
      <text x="681" y="103" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        alice is Person &amp; has Person child bob
      </text>
      <rect x="570" y="132" width="222" height="60" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="681" y="152" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)">
        Cannot Entail ¬HappyParent(alice)
      </text>
      <text x="681" y="168" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        bob could be a Doctor (unobserved) — OWA!
      </text>
    </svg>
  );
}

function AlphaProofPipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Neuro-symbolic Lean 4 and AlphaProof deduction bridge combining neural autoformalizer, AlphaZero MCTS tactic search, and Lean 4 kernel verifier"
    >
      <defs>
        <marker id="apArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="apArrOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="14" y="12" width="792" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="32" y="34" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Neuro-Symbolic Theorem Proving (AlphaProof / Lean 4 Loop, 2024–2026)
      </text>

      {/* Node 1 */}
      <rect x="28" y="54" width="166" height="66" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="111" y="76" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        1. Autoformalizer LLM
      </text>
      <text x="111" y="93" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Natural-language theorem →
      </text>
      <text x="111" y="107" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        Lean 4 Goal Type
      </text>

      <line x1="194" y1="87" x2="226" y2="87" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#apArr)" />

      {/* Node 2 */}
      <rect x="228" y="54" width="212" height="66" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="334" y="76" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        2. Policy/Value Tactic Network
      </text>
      <text x="334" y="93" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Predicts next Lean tactic (have/rw/linarith)
      </text>
      <text x="334" y="107" textAnchor="middle" fontSize="8.4" fill="var(--text)">
        + remaining difficulty value v(s)
      </text>

      <line x1="440" y1="87" x2="472" y2="87" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#apArr)" />

      {/* Node 3 */}
      <rect x="474" y="54" width="152" height="66" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="550" y="76" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--warn)">
        3. MCTS / PUCT Search
      </text>
      <text x="550" y="93" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Explores proof tree over
      </text>
      <text x="550" y="107" textAnchor="middle" fontSize="8.4" fill="var(--text)">
        TTRL problem variants
      </text>

      <line x1="626" y1="87" x2="656" y2="87" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#apArrOk)" />

      {/* Node 4 */}
      <rect x="658" y="54" width="134" height="66" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="725" y="76" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        4. Lean 4 Kernel
      </text>
      <text x="725" y="93" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Type-checks proof term
      </text>
      <text x="725" y="107" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--ok)">
        0% Hallucination!
      </text>

      {/* Feedback loop */}
      <path d="M 725 120 L 725 152 L 334 152 L 334 122" fill="none" stroke="var(--ok)" strokeWidth="1.6" strokeDasharray="5 3" markerEnd="url(#apArrOk)" />
      <rect x="366" y="139" width="332" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="532" y="155" textAnchor="middle" fontSize="8.8" fontWeight="650" fill="var(--ok)">
        RL Reward Signal: Verified QED = +1 · Invalid Tactic = Pruned Immediately
      </text>
      <text x="410" y="186" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        AlphaGeometry mirrors this bridge for geometry: Symbolic DD+AR forward chaining + neural auxiliary point generator.
      </text>
    </svg>
  );
}

export const descriptionLogicsLeanAlphaProofTopic: Topic = {
  id: 'description-logics-lean-alphaproof',
  number: '6.3',
  title: 'Description Logics (OWL) & Lean/AlphaProof Bridges',
  summary:
    'Tame FOL undecidability with Description Logics (OWL 2 DL, TBox/ABox, Tableau decidability) and explore 2024–2026 Lean 4 / AlphaProof / AlphaGeometry neuro-symbolic bridges.',
  status: 'ready',
  sections: [
    {
      id: 'description-logics-owl-tableau',
      number: '6.3.1',
      title: 'Description Logics (OWL), TBox/ABox & Tableau Decidability',
      depth: 'internals',
      summary:
        'Carve decidable ontology fragments (ALC, SROIQ / OWL 2 DL) out of First-Order Logic and check consistency with Tableau algorithms.',
      prerequisites: ['Section 6.1.1 (FOL semantics & OWA)'],
      terms: ['Description Logic', 'OWL', 'TBox', 'ABox', 'ALC', 'SROIQ', 'Tableau algorithm', 'Open World Assumption'],
      slides: [
        {
          id: 'dl-why-owl-exists',
          title: 'Why Description Logics Exist: Decidable Knowledge Graphs (OWL)',
          subtitle: 'Trading arbitrary n-ary function nesting for guaranteed termination in ontology reasoning.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway:
            'Description Logics restrict FOL to unary predicates (Concepts) and binary relations (Roles) without free function nesting — making subsumption and consistency decidable.',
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
                <strong style={{ color: 'var(--accent)' }}>Motivating Problem:</strong> Medical ontologies (SNOMED CT:
                350,000+ clinical concepts) and enterprise knowledge graphs cannot afford a theorem prover hanging forever
                on semi-decidable FOL. <strong>Description Logics (DLs)</strong> — the mathematical foundation of W3C{' '}
                <strong>OWL 2</strong> — restrict syntax carefully so automated classifiers always halt!
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      DL Vocabulary (ALC Core)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Concept (Class):</strong> Set of individuals (unary predicate), e.g.{' '}
                        <code>Person</code>.
                      </li>
                      <li>
                        <strong>Role (Property):</strong> Binary relation between individuals, e.g.{' '}
                        <code>hasChild</code>.
                      </li>
                      <li>
                        <strong>Constructors:</strong> Intersection (<MathFormula tex="C \sqcap D" />), Union (
                        <MathFormula tex="C \sqcup D" />), Negation (<MathFormula tex="\neg C" />), Existential (
                        <MathFormula tex="\exists r.C" />), Value Restriction (<MathFormula tex="\forall r.C" />).
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      OWL 2 Profiles &amp; Complexity
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>ALC:</strong> PSpace-complete satisfiability.
                      </li>
                      <li>
                        <strong>OWL 2 DL (<MathFormula tex="\mathcal{SROIQ}(D)" />):</strong> Decidable (N2ExpTime),
                        handles transitivity, inverse roles, qualified cardinality (<code>≥ 2 hasChild.Doctor</code>).
                      </li>
                      <li>
                        <strong>OWL 2 EL / RL:</strong> Polynomial-time (<MathFormula tex="O(n^k)" />) profiles used
                        at SNOMED/enterprise scale!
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
                Notice how DL notation compiles straight into 2-variable FOL! For example,{' '}
                <code>Parent ≡ Person ⊓ ∃hasChild.Person</code> translates to{' '}
                <MathFormula tex="\forall x\,(\text{Parent}(x) \leftrightarrow \text{Person}(x) \land \exists y\,(\text{hasChild}(x,y) \land \text{Person}(y)))" />
                . By disallowing arbitrary 3-ary predicates and nested functions, DLs gain the{' '}
                <strong>tree-model property</strong>, guaranteeing decidability.
              </p>
            </>
          ),
        },
        {
          id: 'dl-tbox-abox-tableau-diagram',
          title: 'TBox, ABox, Tableau Expansion & Open World Traps',
          subtitle: 'Why missing ABox edges do not imply negation, and how Tableau reasoners check subsumption.',
          tag: 'Reasoning Internals',
          takeaway: 'TBox holds universal schema rules, ABox holds instance assertions, and Tableau algorithms test C ⊑ D by trying to build a countermodel for C ⊓ ¬D.',
          visual: <DescriptionLogicOwlSvg />,
          notes: (
            <>
              <p>
                Look carefully at the right-hand box in the diagram. To check <strong>Subsumption</strong> (
                <MathFormula tex="C \sqsubseteq D" />, “every <MathFormula tex="C" /> is a <MathFormula tex="D" />”),
                the Tableau reasoner (HermiT / Pellet / FaCT++) tests whether <MathFormula tex="C \sqcap \neg D" /> is
                satisfiable:
              </p>
              <ul>
                <li>
                  It builds a finite completion graph of individuals, expanding <MathFormula tex="\sqcap" />-rules,
                  branching on <MathFormula tex="\sqcup" />-rules, and spawning fresh role successors for{' '}
                  <MathFormula tex="\exists r.C" /> (using <strong>blocking</strong> when a new node’s concept labels
                  repeat an ancestor’s, preventing infinite loops!).
                </li>
                <li>
                  If every branch hits a clash (<MathFormula tex="A(x)" /> and <MathFormula tex="\neg A(x)" />), then{' '}
                  <MathFormula tex="C \sqcap \neg D" /> is UNSAT — proving <MathFormula tex="C \sqsubseteq D" />!
                </li>
              </ul>
              <Callout kind="pitfall" title="OWL Open-World Assumption (OWA) Surprise">
                In SQL, if a table says Alice has child Bob and Bob is not in the <code>Doctor</code> table, a query
                returns that Alice has 0 doctor children. In OWL/DL, <strong>absence of evidence is not evidence of
                absence</strong>: Alice is NOT inferred to fail <code>∀hasChild.Doctor</code> unless you explicitly assert{' '}
                <code>¬Doctor(bob)</code> (and close her children list if needed)!
              </Callout>
            </>
          ),
        },
        {
          id: 'check-dl-owa',
          title: 'Retrieval Check: Description Logic OWA & Tableau Subsumption',
          subtitle: 'Predict what an OWL DL Tableau reasoner entails under the Open World Assumption.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An OWL TBox defines VIP ≡ Person ⊓ ∀ownsCar.ElectricCar. The ABox contains only: Person(nina), Car(c1), ownsCar(nina, c1). Nothing is asserted about whether c1 is an ElectricCar or ¬ElectricCar."
              prompt="What does a sound OWL DL reasoner conclude about VIP(nina)?"
              options={[
                {
                  id: 'a',
                  label: '¬VIP(nina) is entailed because c1 is missing the ElectricCar assertion',
                  detail: 'Closed-world negation as failure',
                },
                {
                  id: 'b',
                  label: 'VIP(nina) is entailed because no counterexample car was listed',
                  detail: 'Default universal satisfaction',
                },
                {
                  id: 'c',
                  label: 'Neither VIP(nina) nor ¬VIP(nina) is entailed — under OWA, c1 could be either an ElectricCar or a gas car in different valid models',
                  detail: 'A consistent completion graph exists with ElectricCar(c1) and another exists with ¬ElectricCar(c1)',
                },
                {
                  id: 'd',
                  label: 'The ontology is inconsistent because ∀ownsCar requires at least one declared ElectricCar',
                  detail: 'Universal role restrictions imply existential existence',
                },
              ]}
              correctId="c"
              explanation="Under OWL's Open World Assumption, omitting ElectricCar(c1) leaves c1's car type open. One valid model sets ElectricCar(c1) = True (making VIP(nina) True), while another sets ElectricCar(c1) = False (making VIP(nina) False). Thus neither VIP(nina) nor ¬VIP(nina) is entailed!"
            />
          ),
          notes: (
            <p>
              Also note Option (d)’s common trap: in DL, <MathFormula tex="\forall r.C" /> is satisfied <em>vacuously</em>{' '}
              by objects that have zero <MathFormula tex="r" />-successors! That is why definitions like{' '}
              <code>Parent</code> use <MathFormula tex="\exists \text{hasChild.Person}" /> rather than{' '}
              <MathFormula tex="\forall" />.
            </p>
          ),
        },
      ],
    },
    {
      id: 'lean-alphaproof-neuro-symbolic',
      number: '6.3.2',
      title: 'Modern Lean 4 & AlphaProof Neuro-Symbolic Bridges',
      depth: 'sota',
      summary:
        'See how 2024–2026 neuro-symbolic systems unite neural intuition with formal Lean 4 kernels and symbolic deduction engines (AlphaProof & AlphaGeometry).',
      prerequisites: ['Section 6.2.2 (Resolution & semi-decidability)'],
      terms: ['Lean 4', 'AlphaProof', 'AlphaGeometry', 'autoformalization', 'tactic state', 'TTRL', 'DD+AR'],
      slides: [
        {
          id: 'neuro-symbolic-motivation',
          title: 'Why LLMs Alone Fail Formal Proofs — and How Lean 4 Fixes It',
          subtitle: 'Replacing blind neural token guessing with verified tactic-tree search inside a strict type kernel.',
          tag: '2024–2026 SOTA',
          takeaway: 'In Lean 4 / AlphaProof, the neural network only proposes candidate tactics; a tiny trusted kernel verifies every step with zero hallucinated proofs.',
          visual: <AlphaProofPipelineSvg />,
          notes: (
            <>
              <p>
                Pure LLMs excel at fuzzy mathematical intuition yet hallucinate subtle algebraic gaps or wrong edge
                cases in long proofs. Classical theorem provers like Vampire or E-Prover never hallucinate, yet drown in
                combinatorial explosion on competition math!
              </p>
              <p>
                <strong>AlphaProof</strong> (DeepMind, 2024, IMO Silver-medal level) bridges both worlds inside{' '}
                <strong>Lean 4</strong>:
              </p>
              <ol>
                <li>
                  <strong>Autoformalization:</strong> Translate informal problems into formal Lean 4 theorem statements
                  (checked for syntax/type soundness).
                </li>
                <li>
                  <strong>Tactic-State Search:</strong> Each node in the search tree is a Lean 4{' '}
                  <em>proof state</em> (hypotheses + remaining subgoals). Edges are Lean tactics (<code>intro</code>,{' '}
                  <code>rw</code>, <code>linarith</code>, <code>apply</code>).
                </li>
                <li>
                  <strong>AlphaZero-style RL + TTRL:</strong> A policy/value Transformer trained on millions of
                  autoformalized problems runs MCTS (PUCT, Chapter 7) — and at test time runs{' '}
                  <strong>Test-Time Reinforcement Learning (TTRL)</strong> on millions of generated variations of the
                  target problem!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'alphageometry-and-solver-comparison',
          title: 'AlphaGeometry (DD+AR) & Choosing the Right Reasoning Engine',
          subtitle: 'Pairing symbolic forward chaining with neural construction, plus a production solver comparison.',
          tag: 'Architecture Trade-offs',
          fragments: 1,
          takeaway:
            'AlphaGeometry uses fast symbolic forward chaining (DD+AR) as the engine and calls a Transformer only when an auxiliary geometric point is needed.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderLeft: '3px solid var(--teal)', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    AlphaGeometry / AlphaGeometry 2 Architecture
                  </div>
                  <strong>Symbolic Engine (DD+AR):</strong> Runs <em>Deductive Database</em> (Horn-like forward chaining
                  over collinearity, cyclic, congruent angles) + <em>Algebraic Rules</em> (Gaussian elimination over
                  angle/length equations) until fixpoint. <strong>Neural Bridge:</strong> Only when DD+AR stalls does a
                  Transformer propose an auxiliary construction (e.g., <em>“construct midpoint M of BC”</em>), letting
                  DD+AR immediately cascade to QED!
                </div>
              </Fragment>
              <MetricChart
                title="Logical Expressivity vs. Automation Trade-Offs (2024–2026 Landscape)"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  { label: 'OWL 2 EL / Datalog', sublabel: 'Polytime decidable (schema/graph queries)', value: 25, displayValue: 'PTIME · 100% Auto', tone: 'ok' },
                  { label: 'OWL 2 DL (HermiT)', sublabel: 'Decidable N2ExpTime ontologies', value: 45, displayValue: 'Decidable · Auto', tone: 'teal' },
                  { label: 'FOL Superposition (Vampire/E)', sublabel: 'Semi-decidable automated provers', value: 70, displayValue: 'Semi-Dec · Auto', tone: 'accent' },
                  { label: 'Lean 4 + AlphaProof (HOT/Dependent)', sublabel: 'Higher-order dependent type theory + RL', value: 98, displayValue: 'Full Math · Kernel', tone: 'purple' },
                ]}
                footnote="Higher logical expressivity enables proving arbitrary Olympiad/research theorems, requiring neural search (AlphaProof) to tame branching."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Observe the complementary division of labor in <strong>AlphaGeometry</strong>: asking a neural network
                to output a 100-step geometric proof fails because one wrong deduction breaks everything. Letting the
                fast symbolic forward-chainer (DD+AR) harvest all cheap deductions and asking the LLM{' '}
                <em>only</em> for creative auxiliary constructions mimics exactly how human mathematicians solve
                geometry!
              </p>
              <Callout kind="research" title="Autoformalization Bottleneck (2025–2026)">
                When deploying Lean/AlphaProof on real-world software specs or math benchmarks, the formal kernel gives
                0% false proofs <em>for the formalized statement</em> — yet a buggy autoformalizer can translate an
                English prompt into a trivial or slightly wrong Lean theorem (e.g., dropping a hypothesis)! Always audit
                formalized theorem signatures via round-trip back-translation and vacuity checks.
              </Callout>
            </>
          ),
        },
        {
          id: 'check-neuro-symbolic',
          title: 'Retrieval Check: AlphaProof & AlphaGeometry Division of Labor',
          subtitle: 'Identify how neuro-symbolic provers eliminate hallucinations while scaling past combinatorial blowup.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A team wants to build a reliable reasoning pipeline that verifies algebraic and geometric invariants with zero false positives, using an LLM for search guidance."
              prompt="Which architectural principle from AlphaProof and AlphaGeometry guarantees zero hallucinated proofs?"
              options={[
                {
                  id: 'a',
                  label: 'Every neural step must be checked by a formal verifier kernel (Lean 4) or sound symbolic deduction engine (DD+AR) before entering the proof state',
                  detail: 'Neural networks act strictly as untrusted search proposers; the formal kernel is the sole arbiter of validity',
                },
                {
                  id: 'b',
                  label: 'Replace the Lean kernel with a larger reward-model LLM trained on Chain-of-Thought math',
                  detail: 'Larger neural verifiers eliminate hallucination asymptotically',
                },
                {
                  id: 'c',
                  label: 'Disable occurs-check inside unification so cyclic inductive proofs terminate faster',
                  detail: 'Cyclic terms represent mathematical induction',
                },
                {
                  id: 'd',
                  label: 'Use OWL 2 EL because polynomial ontologies can express arbitrary higher-order Olympiad induction',
                  detail: 'OWL 2 EL matches dependent type theory in expressivity',
                },
              ]}
              correctId="a"
              explanation="Both AlphaProof and AlphaGeometry treat the neural Transformer as a heuristic proposer (suggesting Lean tactics or auxiliary geometric points) inside a tree search whose transitions are strictly governed and verified by a tiny, trusted formal engine (Lean 4 kernel or DD+AR). Invalid steps are rejected deterministically — yielding 0% hallucinated proofs."
            />
          ),
          notes: (
            <p>
              That completes Chapter 6! We saw how MCTS/PUCT tree search powers AlphaProof’s tactic exploration — in{' '}
              <strong>Chapter 7</strong>, we open up Adversarial Search, Alpha–Beta pruning, MCTS (`UCT`), and
              AlphaZero/MuZero (`PUCT`) in full mathematical and engine-level detail.
            </p>
          ),
        },
      ],
    },
  ],
};
