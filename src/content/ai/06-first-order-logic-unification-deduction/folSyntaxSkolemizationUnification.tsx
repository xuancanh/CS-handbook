import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment, MathFormula } from '@/primitives';

function FolDomainQuantifierSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of quantifier order: for all x there exists y versus there exists y for all x in a finite domain"
    >
      <defs>
        <marker id="folArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="folArrOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: ∀x ∃y Loves(x, y) */}
      <rect x="14" y="12" width="382" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="32" y="34" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        A. ∀x ∃y Loves(x, y)  (“Everyone loves someone”)
      </text>
      <text x="32" y="50" fontSize="9.3" fill="var(--text-muted)">
        Choice of y may depend on x: y = f(x)
      </text>

      {['Alice', 'Bob', 'Cara'].map((name, idx) => (
        <g key={name}>
          <rect x="44" y={68 + idx * 44} width="84" height="30" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
          <text x="86" y={87 + idx * 44} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
            {name}
          </text>
        </g>
      ))}
      {['Dan', 'Eva', 'Finn'].map((target, idx) => (
        <g key={target}>
          <rect x="274" y={68 + idx * 44} width="84" height="30" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          <text x="316" y={87 + idx * 44} textAnchor="middle" fontSize="10" fontWeight="650" fill="var(--text)">
            {target}
          </text>
        </g>
      ))}
      <line x1="128" y1="83" x2="272" y2="83" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#folArr)" />
      <line x1="128" y1="127" x2="272" y2="127" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#folArr)" />
      <line x1="128" y1="171" x2="272" y2="171" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#folArr)" />

      {/* Right: ∃y ∀x Loves(x, y) */}
      <rect x="424" y="12" width="382" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="442" y="34" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. ∃y ∀x Loves(x, y)  (“One celebrity loved by all”)
      </text>
      <text x="442" y="50" fontSize="9.3" fill="var(--text-muted)">
        Single fixed witness y = c works for EVERY x simultaneously
      </text>

      {['Alice', 'Bob', 'Cara'].map((name, idx) => (
        <g key={`r-${name}`}>
          <rect x="454" y={68 + idx * 44} width="84" height="30" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
          <text x="496" y={87 + idx * 44} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
            {name}
          </text>
        </g>
      ))}
      <rect x="684" y="110" width="90" height="36" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="729" y="132" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Eva (c)
      </text>

      <line x1="538" y1="83" x2="682" y2="122" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#folArrOk)" />
      <line x1="538" y1="127" x2="682" y2="128" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#folArrOk)" />
      <line x1="538" y1="171" x2="682" y2="134" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#folArrOk)" />
    </svg>
  );
}

function SkolemPipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Five-stage CNF and Skolemization pipeline from arbitrary First-Order Logic sentences to Skolemized clauses"
    >
      <defs>
        <marker id="skArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="12" y="12" width="796" height="174" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="28" y="34" fontSize="11.2" fontWeight="700" fill="var(--text)">
        First-Order Logic → Clausal Form Pipeline (Preserving Satisfiability)
      </text>

      {[
        { x: 24, t: '1. Eliminate →, ↔', s: 'A→B ≡ ¬A∨B', tone: 'accent' },
        { x: 180, t: '2. Negations In (NNF)', s: '¬∀x P ≡ ∃x ¬P', tone: 'purple' },
        { x: 336, t: '3. Standardize Apart', s: 'Unique var names', tone: 'teal' },
        { x: 492, t: '4. Skolemize ∃', s: '∃y inside ∀x ⇒ f(x)', tone: 'warn' },
        { x: 648, t: '5. Drop ∀ & Distribute', s: 'Skolemized CNF!', tone: 'ok' },
      ].map((b, i) => (
        <g key={b.t}>
          <rect
            x={b.x}
            y="54"
            width="142"
            height="62"
            rx="8"
            fill={`var(--${b.tone}-soft)`}
            stroke={`var(--${b.tone})`}
            strokeWidth="1.5"
          />
          <text x={b.x + 71} y="78" textAnchor="middle" fontSize="9.4" fontWeight="700" fill={`var(--${b.tone})`}>
            {b.t}
          </text>
          <text x={b.x + 71} y="98" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {b.s}
          </text>
          {i < 4 && (
            <line
              x1={b.x + 142}
              y1="85"
              x2={b.x + 154}
              y2="85"
              stroke="var(--accent)"
              strokeWidth="1.7"
              markerEnd="url(#skArr)"
            />
          )}
        </g>
      ))}

      <rect x="24" y="130" width="766" height="42" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="407" y="149" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--warn)">
        Critical Invariant: Skolemization must happen AFTER moving ¬ inward (NNF) and BEFORE dropping ∀!
      </text>
      <text x="407" y="164" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Each existential ∃y becomes a fresh Skolem function sk(x₁, ..., xₖ) taking ALL enclosing universal variables x₁..xₖ.
      </text>
    </svg>
  );
}

const UNIFY_PYTHON_CODE = `def unify(x, y, subst=None):
    if subst is None:
        subst = {}
    if subst is None: return None
    return unify_terms(apply_subst(x, subst), apply_subst(y, subst), subst)

def unify_var(var, expr, subst):
    if var in subst:
        return unify(subst[var], expr, subst)
    if is_var(expr) and expr in subst:
        return unify(var, subst[expr], subst)
    if occurs_check(var, expr, subst):
        return None  # Cycle detected: X = f(X) is forbidden in sound FOL!
    return {**subst, var: expr}

def unify_terms(x, y, subst):
    if x == y:
        return subst
    if is_var(x):
        return unify_var(x, y, subst)
    if is_var(y):
        return unify_var(y, x, subst)
    if is_compound(x) and is_compound(y) and x.op == y.op and len(x.args) == len(y.args):
        for a, b in zip(x.args, y.args):
            subst = unify(a, b, subst)
            if subst is None:
                return None
        return subst
    return None  # Functor / arity / constant clash`;

export const folSyntaxSkolemizationUnificationTopic: Topic = {
  id: 'fol-syntax-skolemization-unification',
  number: '6.1',
  title: 'First-Order Logic, Skolemization & Robinson Unification',
  summary:
    'Lift reasoning from propositional atoms to relational objects and quantifiers: Herbrand semantics, Skolemization preserving satisfiability, Robinson MGU, and the occurs-check trap.',
  status: 'ready',
  sections: [
    {
      id: 'fol-quantifiers-predicates-semantics',
      number: '6.1.1',
      title: 'Quantifiers, Predicates & Herbrand Semantics',
      depth: 'concept',
      summary:
        'Represent objects, functions, relations, and quantified laws cleanly in First-Order Logic without propositional explosion.',
      prerequisites: ['Chapter 5 (Propositional syntax, models & entailment)'],
      terms: ['constant', 'function symbol', 'predicate', 'term', 'universal quantifier', 'existential quantifier', 'Herbrand universe'],
      slides: [
        {
          id: 'fol-motivation-primer',
          title: 'Why Propositional Logic Breaks on Relational Worlds',
          subtitle: 'First-Order Logic (FOL) adds objects, relations, functions, and quantifiers to express universal laws once.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway:
            'Propositional logic only talks about isolated True/False atoms; First-Order Logic models objects, properties, functions, and rules over entire domains in O(1) sentences.',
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
                <strong style={{ color: 'var(--ok)' }}>Motivating Problem:</strong> On a 100×100 robotics grid (10,000
                squares), propositional logic needs <strong>10,000 separate copies</strong> of the breeze rule — and
                cannot express <em>“Every package currently in a truck eventually reaches a hub”</em> without knowing all
                object IDs ahead of time! FOL writes that rule <strong>once</strong> using variables and quantifiers.
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Terms (Refer to Objects)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Constant:</strong> Names a specific object (e.g. <code>Alice</code>, <code>3</code>).
                      </li>
                      <li>
                        <strong>Variable:</strong> Placeholder over objects (<code>x, y, z</code>).
                      </li>
                      <li>
                        <strong>Function symbol:</strong> Maps objects to an object (e.g. <code>LeftLeg(x)</code>,{' '}
                        <code>plus(x, 1)</code>) — returns an <em>object</em>, NOT True/False!
                      </li>
                      <li>
                        <strong>Herbrand Universe:</strong> The set of all ground terms buildable from constants and
                        functions (infinite if ≥ 1 function exists!).
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Atoms &amp; Quantifiers (Claim Truth)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Predicate symbol:</strong> Relation returning True/False (e.g. <code>Cat(x)</code>,{' '}
                        <code>Loves(Alice, y)</code>, <code>=</code>).
                      </li>
                      <li>
                        <strong>Universal (<MathFormula tex="\forall x\,P(x)" />):</strong> True iff <MathFormula tex="P" />{' '}
                        holds for <em>every</em> object in domain <MathFormula tex="D" />.
                      </li>
                      <li>
                        <strong>Existential (<MathFormula tex="\exists x\,P(x)" />):</strong> True iff <MathFormula tex="P" />{' '}
                        holds for <em>at least one</em> object in <MathFormula tex="D" />.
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
                Keep <strong>Functions</strong> vs. <strong>Predicates</strong> strictly separated in your head! A
                function like <code>FatherOf(x)</code> produces a <em>term</em> (a person), so you can nest it:{' '}
                <code>Age(FatherOf(Alice))</code>. A predicate like <code>Older(x, y)</code> produces a{' '}
                <em>Boolean truth value</em>, so you combine it with <code>∧, ∨, ¬, →</code>.
              </p>
              <Callout kind="pitfall" title="Classic Beginner Bug: ∀x Cat(x) ∧ Loves(Alice, x)">
                Always pair <strong>∀</strong> with <strong>→</strong> (implication) and <strong>∃</strong> with{' '}
                <strong>∧</strong> (conjunction)! Writing <MathFormula tex="\forall x\,(\text{Cat}(x) \land \text{Animal}(x))" />{' '}
                claims that <em>everything in the universe</em> (including rocks and numbers!) is a cat. Writing{' '}
                <MathFormula tex="\exists x\,(\text{Cat}(x) \rightarrow \text{Cute}(x))" /> is vacuously satisfied by a
                single non-cat rock!
              </Callout>
            </>
          ),
        },
        {
          id: 'fol-quantifier-order-diagram',
          title: 'Quantifier Nesting & Open-World vs. Closed-World Semantics',
          subtitle: 'Why swapping ∀ and ∃ reverses meaning, and how FOL assumes an open domain by default.',
          tag: 'Semantics',
          takeaway: '∃y ∀x P(x,y) is strictly stronger than ∀x ∃y P(x,y): moving ∃ outside ∀ forces a single universal witness for all x.',
          visual: <FolDomainQuantifierSvg />,
          notes: (
            <>
              <p>
                Look at the arrow patterns in the diagram. In Panel A, <MathFormula tex="\forall x\,\exists y\,\text{Loves}(x, y)" />{' '}
                lets each person pick their own target (<MathFormula tex="y" /> is a function of <MathFormula tex="x" />
                ). In Panel B, <MathFormula tex="\exists y\,\forall x\,\text{Loves}(x, y)" /> requires one single
                constant witness <code>Eva</code> loved by everyone! Notice that Panel B automatically entails Panel A,
                never the reverse.
              </p>
              <p>
                Also remember FOL’s <strong>Open World Assumption (OWA)</strong>: unlike a SQL database (Closed World,
                where unstated facts are False), in pure FOL an unstated fact is simply <em>unknown</em> (could be True
                in some models and False in others), and distinct constants like <code>Alice</code> and{' '}
                <code>Bob</code> are NOT assumed unequal unless you explicitly state <code>Alice ≠ Bob</code> (Unique
                Names Assumption).
              </p>
            </>
          ),
        },
        {
          id: 'fol-worked-evaluation',
          title: 'Worked Hand Example: Translating & Evaluating FOL Sentences',
          subtitle: 'Checking truth values under a concrete finite interpretation and spotting vacuous traps.',
          tag: 'Worked Example',
          takeaway: 'Evaluating FOL under a finite model expands ∀ into conjunctions over D and ∃ into disjunctions over D.',
          visual: (
            <Derivation
              title="Evaluating Sentences on Domain D = {1, 2} with P(1)=T, P(2)=F, Q(1)=F, Q(2)=T"
              steps={[
                {
                  label: 'Sentence 1: ∀x (P(x) → Q(x))',
                  tex: '(P(1) \\to Q(1)) \\land (P(2) \\to Q(2)) = (\\text{T} \\to \\text{F}) \\land (\\text{F} \\to \\text{T}) = \\text{F} \\land \\text{T} = \\mathbf{False}',
                  note: 'Fails at x = 1 because P(1) is True while Q(1) is False.',
                },
                {
                  label: 'Sentence 2 (Trap!): ∃x (P(x) → Q(x))',
                  tex: '(P(1) \\to Q(1)) \\lor (P(2) \\to Q(2)) = (\\text{T} \\to \\text{F}) \\lor (\\text{F} \\to \\text{T}) = \\text{F} \\lor \\text{T} = \\mathbf{True}',
                  note: 'True solely because x = 2 has P(2)=False, making False → True vacuously True!',
                },
                {
                  label: 'Sentence 3 (Correct Existential): ∃x (P(x) ∧ Q(x))',
                  tex: '(P(1) \\land Q(1)) \\lor (P(2) \\land Q(2)) = (\\text{T} \\land \\text{F}) \\lor (\\text{F} \\land \\text{T}) = \\mathbf{False}',
                  note: 'Correctly tests whether some object satisfies both P and Q.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              This tiny 2-element countermodel instantly exposes why English <em>“There exists a P that is Q”</em> must
              be translated as <MathFormula tex="\exists x\,(P(x) \land Q(x))" />, never with <MathFormula tex="\to" />!
            </p>
          ),
        },
        {
          id: 'check-fol-translation',
          title: 'Retrieval Check: Quantifier Order & Implication Traps',
          subtitle: 'Identify the accurate FOL translation of a nested existential-universal statement.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="You want to formalize the security requirement: 'Every server s has at least one backup disk d such that Disk(d) and Mirrors(d, s).'"
              prompt="Which First-Order Logic formula faithfully captures this requirement?"
              options={[
                {
                  id: 'a',
                  label: '∃d ∀s (Disk(d) ∧ (Server(s) → Mirrors(d, s)))',
                  detail: 'One single backup disk d mirrors every server simultaneously',
                },
                {
                  id: 'b',
                  label: '∀s (Server(s) → ∃d (Disk(d) ∧ Mirrors(d, s)))',
                  detail: 'For each server s, there exists a (possibly s-specific) disk d that mirrors s',
                },
                {
                  id: 'c',
                  label: '∀s (Server(s) ∧ ∃d (Disk(d) → Mirrors(d, s)))',
                  detail: 'Uses ∧ with ∀ and → with ∃',
                },
                {
                  id: 'd',
                  label: '∀s ∀d (Server(s) ∧ Disk(d) → Mirrors(d, s))',
                  detail: 'Every disk mirrors every server',
                },
              ]}
              correctId="b"
              explanation="Because each server s can have its own backup disk, ∀s must scope outside ∃d. Furthermore, ∀s pairs with → (Server(s) → ...) and ∃d pairs with ∧ (Disk(d) ∧ Mirrors(d, s)). Option (a) falsely demands one shared disk mirroring all servers!"
            />
          ),
          notes: (
            <p>
              Keep that structural reflex automatic: <MathFormula tex="\forall" /> pairs with{' '}
              <MathFormula tex="\rightarrow" />, <MathFormula tex="\exists" /> pairs with <MathFormula tex="\land" />,
              and quantifier scope left-to-right determines dependency!
            </p>
          ),
        },
      ],
    },
    {
      id: 'prenex-and-skolemization',
      number: '6.1.2',
      title: 'Prenex Normal Form & Skolemization',
      depth: 'mechanism',
      summary:
        'Eliminate existential quantifiers cleanly by replacing them with Skolem constants and Skolem functions while preserving equisatisfiability.',
      prerequisites: ['Section 6.1.1 (FOL syntax & quantifier dependencies)'],
      terms: ['NNF', 'standardize apart', 'Prenex Normal Form', 'Skolemization', 'Skolem constant', 'Skolem function', 'equisatisfiable'],
      slides: [
        {
          id: 'skolem-motivation-pipeline',
          title: 'Eliminating Existentials: Why Skolemization Needs Function Symbols',
          subtitle: 'Turning quantified FOL formulas into quantifier-free clauses for automated theorem proving.',
          tag: 'Conversion Pipeline',
          takeaway: 'Skolemization replaces every ∃y with a fresh witness function sk(x₁,...,xₖ) of all enclosing ∀ variables — eliminating ∃ without losing satisfiability.',
          visual: <SkolemPipelineSvg />,
          notes: (
            <>
              <p>
                Just as propositional resolution requires CNF, First-Order resolution requires{' '}
                <strong>Skolemized Clausal Form</strong> (all variables implicitly universally quantified, zero{' '}
                <MathFormula tex="\exists" /> symbols!). How can we erase <MathFormula tex="\exists y" />?
              </p>
              <ul>
                <li>
                  If <MathFormula tex="\exists y" /> is at the outermost level (not inside any <MathFormula tex="\forall" />
                  ), give that existential witness a brand-new <strong>Skolem constant</strong> name, e.g.,{' '}
                  <code>sk_0</code>: <MathFormula tex="\exists y\,P(y) \rightsquigarrow P(sk_0)" />.
                </li>
                <li>
                  If <MathFormula tex="\exists y" /> sits inside <MathFormula tex="\forall x_1 \dots \forall x_k" />, the
                  witness can vary with <MathFormula tex="x_1 \dots x_k" />, so replace <MathFormula tex="y" /> with a
                  brand-new <strong>Skolem function</strong> <MathFormula tex="sk(x_1, \dots, x_k)" />!
                </li>
              </ul>
              <Callout kind="invariant" title="Equisatisfiable, NOT Equivalent">
                Like Tseitin encoding, Skolemization introduces a fresh symbol (<MathFormula tex="sk" />) outside the
                original vocabulary. Thus <MathFormula tex="\varphi" /> and <MathFormula tex="\text{Skolem}(\varphi)" />{' '}
                are <strong>equisatisfiable</strong> (same SAT/UNSAT status) — never negate a Skolemized formula as a
                shortcut for proving validity!
              </Callout>
            </>
          ),
        },
        {
          id: 'skolem-worked-example',
          title: 'Worked Hand Example: Skolemizing Nested Quantifiers & Negated Goals',
          subtitle: 'Tracing step-by-step conversion of "Everyone who loves all animals is loved by someone".',
          tag: 'Worked Example',
          takeaway: 'Never Skolemize before driving negations inward (NNF): ¬(∃y P(y)) is ∀y ¬P(y), NOT ¬P(sk)!',
          visual: (
            <Derivation
              title="Convert ∀x ( [∀y (Animal(y) → Loves(x,y))] → [∃z Loves(z,x)] )"
              steps={[
                {
                  label: '1. Eliminate Implication (A → B ≡ ¬A ∨ B)',
                  tex: '\\forall x\\, ( \\neg [\\forall y\\,(\\neg \\text{Animal}(y) \\lor \\text{Loves}(x,y))] \\lor \\exists z\\,\\text{Loves}(z,x) )',
                  note: 'Remove both → connectives carefully keeping negation scope intact.',
                },
                {
                  label: '2. Drive Negations Inward (NNF: ¬∀y ≡ ∃y ¬)',
                  tex: '\\forall x\\, ( \\exists y\\,(\\text{Animal}(y) \\land \\neg \\text{Loves}(x,y)) \\lor \\exists z\\,\\text{Loves}(z,x) )',
                  note: 'Notice ∀y flipped into ∃y! If we had Skolemized before NNF, we would have missed this existential!',
                },
                {
                  label: '3. Skolemize Both Existentials (Inside ∀x)',
                  tex: '\\forall x\\, ( (\\text{Animal}(f(x)) \\land \\neg \\text{Loves}(x, f(x))) \\lor \\text{Loves}(g(x), x) )',
                  note: 'Both ∃y and ∃z sit inside ∀x, so they become Skolem functions f(x) and g(x) (two distinct fresh symbols!).',
                },
                {
                  label: '4. Drop ∀x & Distribute ∨ over ∧ into Clauses',
                  tex: 'C_1: (\\text{Animal}(f(x)) \\lor \\text{Loves}(g(x), x)), \\quad C_2: (\\neg \\text{Loves}(x, f(x)) \\lor \\text{Loves}(g(x), x))',
                  note: 'Standardize apart variables across clauses before running resolution (e.g., rename x in C₂ to x₂).',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Look at Step 2 → Step 3: why did <MathFormula tex="\forall y" /> become <MathFormula tex="\exists y" />?
              Because it sat on the <em>left-hand side</em> of an implication (<MathFormula tex="(\forall y \dots) \to \dots" />
              ), which implicitly negates it! Always push negations all the way down to atomic predicates before deciding
              which quantifiers are universal vs. existential.
            </p>
          ),
        },
        {
          id: 'check-skolemization',
          title: 'Retrieval Check: Skolem Function Dependencies & Negation Scope',
          subtitle: 'Spot the exact Skolemized form of a negated implication.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="You want to Skolemize the formula φ = ∀x ∃y ∀z (R(x, y) → ∃w S(y, z, w))."
              prompt="Which Skolemized clause accurately replaces all existential quantifiers in φ?"
              options={[
                {
                  id: 'a',
                  label: '¬R(x, f(x, z)) ∨ S(f(x, z), z, g(x, z))',
                  detail: 'Makes y depend on z even though ∀z is inside ∃y',
                },
                {
                  id: 'b',
                  label: '¬R(x, c) ∨ S(c, z, d)',
                  detail: 'Uses Skolem constants c and d ignoring enclosing universal quantifiers',
                },
                {
                  id: 'c',
                  label: 'R(x, f(x)) ∧ ¬S(f(x), z, g(x, z))',
                  detail: 'Flips polarity of R → S',
                },
                {
                  id: 'd',
                  label: '¬R(x, f(x)) ∨ S(f(x), z, g(x, z))',
                  detail: '∃y is enclosed only by ∀x → f(x); ∃w is enclosed by ∀x and ∀z → g(x, z)',
                },
              ]}
              correctId="d"
              explanation="Look at the quantifier prefix: ∀x ∃y ∀z ∃w. Because ∃y is only inside ∀x, it becomes f(x). Because ∃w is inside both ∀x and ∀z, it becomes g(x, z). Converting R → S yields ¬R ∨ S."
            />
          ),
          notes: (
            <p>
              Note also: in the rare case you convert to Prenex Normal Form first vs. <em>innermost Skolemization</em>,
              keeping <MathFormula tex="\forall z" /> scoped as tightly as possible gives smaller Skolem arities (fewer
              arguments to <code>f</code> and <code>g</code>), which makes unification dramatically faster!
            </p>
          ),
        },
      ],
    },
    {
      id: 'robinson-mgu-occurs-check',
      number: '6.1.3',
      title: 'Robinson Most General Unifier (MGU) & Occurs-Check Trap',
      depth: 'mechanism',
      summary:
        'Compute unique Most General Unifiers via Robinson’s algorithm and understand why skipping the occurs-check creates unsound cyclic terms.',
      prerequisites: ['Section 6.1.2 (Terms, variables, Skolem functions)'],
      terms: ['substitution', 'unifier', 'MGU', 'Robinson unification', 'occurs-check', 'cyclic term', 'standardize apart'],
      slides: [
        {
          id: 'mgu-vocab-intuition',
          title: 'Unification: Making Two Logic Patterns Identical Without Over-Committing',
          subtitle: 'Finding the Most General Unifier (MGU) preserves maximum generality for future deductions.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway:
            'A Most General Unifier (MGU) θ makes two terms syntactically identical (t₁θ = t₂θ) while imposing the fewest possible bindings — every other unifier is a specialization of θ.',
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
                <strong style={{ color: 'var(--accent)' }}>Intuition:</strong> Suppose our KB says{' '}
                <code>Knows(Alice, x)</code> and <code>Knows(y, Bob)</code>? Wait: to match{' '}
                <code>Knows(Alice, x)</code> with <code>Knows(Alice, z)</code>, binding{' '}
                <code>{'{x ↦ Bob, y ↦ Alice, z ↦ Bob}'}</code> works — but it prematurely throws away generality! The{' '}
                <strong>Most General Unifier</strong> simply binds <code>{'{x ↦ z}'}</code>, leaving <code>z</code> free
                for any future match.
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Substitutions &amp; MGU
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Substitution <MathFormula tex="\theta" />:</strong> Finite map from variables to terms, e.g.{' '}
                        <MathFormula tex="\{x \mapsto f(a), y \mapsto z\}" />.
                      </li>
                      <li>
                        <strong>Unifier:</strong> <MathFormula tex="\theta" /> unifies <MathFormula tex="s, t" /> iff{' '}
                        <MathFormula tex="s\theta = t\theta" />.
                      </li>
                      <li>
                        <strong>MGU (<MathFormula tex="\mu" />):</strong> Unique (up to variable renaming) unifier such
                        that any other unifier <MathFormula tex="\theta" /> factors as <MathFormula tex="\theta = \mu \circ \sigma" />.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      The Occurs-Check Trap
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Try unifying <MathFormula tex="X" /> with <MathFormula tex="f(X)" />. No <em>finite</em> term
                      satisfies <MathFormula tex="X = f(X)" /> (it unrolls forever to <MathFormula tex="f(f(f(\dots)))" />
                      )! Checking whether variable <MathFormula tex="X" /> appears inside term <MathFormula tex="t" />{' '}
                      takes <MathFormula tex="O(|t|)" /> time, so standard Prolog skips it for <MathFormula tex="O(1)" />{' '}
                      pointer binding — which can silently prove false statements!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                J. Alan Robinson proved in 1965 that whenever two FOL expressions are unifiable, a single{' '}
                <strong>Most General Unifier (MGU)</strong> exists and can be computed algorithmically. That theorem
                eliminated blind guessing of ground substitutions in automated theorem proving!
              </p>
              <p>
                Before unifying literals from two different clauses, always <strong>standardize apart</strong> (rename
                variables so the two clauses share no variable names). Otherwise unifying{' '}
                <code>Knows(x, Father(x))</code> with <code>Knows(y, Bob)</code> if both used <code>x</code> would
                falsely fail on <code>Father(x) ≟ Bob</code>!
              </p>
            </>
          ),
        },
        {
          id: 'robinson-code-walkthrough',
          title: 'Robinson Unification Algorithm with Occurs-Check',
          subtitle: 'Tracing recursive term decomposition, substitution composition, and cycle rejection.',
          tag: 'Code Walkthrough',
          takeaway: 'Applying existing bindings (apply_subst) before occurs_check is critical to catch indirect cycles like X ↦ f(Y) followed by Y ≟ g(X)!',
          visual: (
            <CodeWalkthrough
              title="Robinson MGU with Occurs-Check"
              filename="unify.py"
              language="python"
              code={UNIFY_PYTHON_CODE}
              steps={[
                {
                  title: 'Normalize with Current Substitution',
                  lines: [1, 2, 3, 4, 5],
                  tag: 'Substitution',
                  explanation:
                    'Always substitute already-bound variables before comparing terms, ensuring transitive chains like X ↦ f(Y), Y ↦ g(X) are visible.',
                },
                {
                  title: 'Variable Binding & Occurs-Check Guard',
                  lines: [7, 8, 9, 10, 11, 12, 13, 14],
                  tag: 'Soundness',
                  explanation:
                    'If var occurs anywhere inside expr (after chasing subst), abort with None! Without line 12, binding X ↦ f(X) produces a cyclic rational term.',
                },
                {
                  title: 'Structural Term Decomposition',
                  lines: [16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28],
                  tag: 'Recursion',
                  explanation:
                    'Identical constants/vars succeed; otherwise, compound terms must share the exact same operator and arity, unifying arguments left-to-right while threading updated subst.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Note a subtle complexity trap: naive Robinson unification can take <strong>exponential</strong> time and
              space on terms like <MathFormula tex="f(x_1, x_2, \dots) \stackrel{?}{=} f(g(x_0,x_0), g(x_1,x_1), \dots)" />{' '}
              if terms are copied eagerly as trees! Using DAG term sharing (Paterson–Wegman 1978 or Martelli–Montanari
              union-find) reduces unification with occurs-check to <strong>linear</strong> (or near-linear{' '}
              <MathFormula tex="O(n\,\alpha(n))" />) time.
            </p>
          ),
        },
        {
          id: 'mgu-worked-hand-trace',
          title: 'Worked Hand Trace: Unifying Nested Functions & Indirect Occurs-Check',
          subtitle: 'Hand-computing θ step-by-step and catching a two-variable cycle.',
          tag: 'Worked Example',
          takeaway: 'Threading θ into subsequent argument pairs turns indirect cycles (X = f(Y), Y = g(X)) into direct occurs-check violations (Y ∈ g(f(Y))).',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
              <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                  Example 1: P(X, g(X)) ≟ P(h(Y), g(h(a)))
                </div>
                <ol style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <li>Decompose <code>P/2</code>: <code>[X ≟ h(Y), g(X) ≟ g(h(a))]</code>.</li>
                  <li>Bind <code>X ↦ h(Y)</code> (<MathFormula tex="X \notin h(Y)" /> ✓).</li>
                  <li>Apply <code>θ</code> to pair 2: <code>g(h(Y)) ≟ g(h(a))</code>.</li>
                  <li>Decompose <code>g/1</code> and <code>h/1</code> → <code>Y ≟ a</code>.</li>
                  <li>Bind <code>Y ↦ a</code>. Final MGU: <code>{'{X ↦ h(a), Y ↦ a}'}</code>!</li>
                </ol>
              </div>

              <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                  Example 2 (Cycle!): P(X, f(X)) ≟ P(f(Y), Y)
                </div>
                <ol style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <li>Decompose <code>P/2</code>: <code>[X ≟ f(Y), f(X) ≟ Y]</code>.</li>
                  <li>Bind <code>X ↦ f(Y)</code> (<MathFormula tex="X \notin f(Y)" /> ✓).</li>
                  <li>Apply <code>{'{X ↦ f(Y)}'}</code> to pair 2: <code>f(f(Y)) ≟ Y</code>!</li>
                  <li>Occurs-check tests <code>Y ∈ vars(f(f(Y)))</code> → <strong>TRUE!</strong></li>
                  <li>Sound FOL returns <code>FAIL</code> (Prolog without occurs-check loops!).</li>
                </ol>
              </div>
            </div>
          ),
          notes: (
            <p>
              Notice in Example 1 step 5: we compose substitutions so <code>X ↦ h(Y)</code> updates to{' '}
              <code>X ↦ h(a)</code> (idempotent MGU). And in Example 2, neither pair looked cyclic on its own — only
              threading <code>X ↦ f(Y)</code> into the second pair revealed the hidden cycle!
            </p>
          ),
        },
        {
          id: 'check-mgu-occurs',
          title: 'Retrieval Check: Computing MGU & Detecting Cycles',
          subtitle: 'Compute the exact Most General Unifier or identify why unification fails.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="Consider unifying term A = Q(f(X, a), g(Y)) with term B = Q(f(g(Z), W), X)."
              prompt="What is the outcome of sound Robinson unification with occurs-check?"
              options={[
                {
                  id: 'a',
                  label: 'Fails at the occurs-check because X appears inside g(Z) after substitution',
                  detail: 'X = g(Z) creates a cycle',
                },
                {
                  id: 'b',
                  label: 'Succeeds with MGU {X ↦ g(Z), W ↦ a, Y ↦ Z}',
                  detail: 'f matches f, then X ↦ g(Z), a ↦ W, and g(Y) ≟ g(Z) forces Y ↦ Z',
                },
                {
                  id: 'c',
                  label: 'Succeeds with MGU {X ↦ g(a), W ↦ a, Y ↦ a, Z ↦ a}',
                  detail: 'Every free variable must bind to constant a',
                },
                {
                  id: 'd',
                  label: 'Fails with a functor clash between g(Y) and X',
                  detail: 'Variables cannot unify with compound terms',
                },
              ]}
              correctId="b"
              explanation="Pair 1 decomposes f(X, a) ≟ f(g(Z), W), giving X ↦ g(Z) and W ↦ a. Substituting X ↦ g(Z) into Pair 2 turns g(Y) ≟ X into g(Y) ≟ g(Z), yielding Y ↦ Z. Z stays free, making {X ↦ g(Z), W ↦ a, Y ↦ Z} the exact Most General Unifier (Option c is a less general unifier!)."
            />
          ),
          notes: (
            <p>
              Always double-check whether any variable stays free — replacing a free variable like <code>Z</code> with a
              constant <code>a</code> produces a valid unifier, but NOT the <em>Most General</em> Unifier!
            </p>
          ),
        },
      ],
    },
  ],
};
