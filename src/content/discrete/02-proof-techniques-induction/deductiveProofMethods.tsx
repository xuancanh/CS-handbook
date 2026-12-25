import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function ImplicationEquivalenceSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Direct Proof (P leads to Q), Contrapositive Proof (not Q leads to not P), and the invalid Converse Fallacy (Q leads to P)"
    >
      <defs>
        <marker id="imp-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="imp-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="imp-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Panel A: Direct Proof */}
      <rect x="14" y="10" width="254" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="141" y="33" textAnchor="middle" fontSize="11.8" fontWeight="700" fill="var(--accent)">
        A. Direct Proof (P ⇒ Q)
      </text>
      <text x="141" y="50" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        Assume hypothesis P, deduce Q
      </text>

      <rect x="34" y="66" width="214" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="141" y="86" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Assume P is True
      </text>

      <line x1="141" y1="98" x2="141" y2="119" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#imp-arr-accent)" />
      <rect x="52" y="123" width="178" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="141" y="139" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Definitions + Algebra
      </text>
      <line x1="141" y1="147" x2="141" y2="165" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#imp-arr-accent)" />

      <rect x="34" y="168" width="214" height="28" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="141" y="186" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Conclude Q is True ✓
      </text>

      {/* Panel B: Contrapositive */}
      <rect x="283" y="10" width="254" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="410" y="33" textAnchor="middle" fontSize="11.8" fontWeight="700" fill="var(--ok)">
        B. Contrapositive (¬Q ⇒ ¬P)
      </text>
      <text x="410" y="50" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        Logically identical to P ⇒ Q!
      </text>

      <rect x="303" y="66" width="214" height="32" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="410" y="86" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Assume ¬Q is True
      </text>

      <line x1="410" y1="98" x2="410" y2="119" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#imp-arr-ok)" />
      <rect x="321" y="123" width="178" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="410" y="139" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Clean Algebraic Expansion
      </text>
      <line x1="410" y1="147" x2="410" y2="165" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#imp-arr-ok)" />

      <rect x="303" y="168" width="214" height="28" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="410" y="186" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Conclude ¬P is True ✓
      </text>

      {/* Panel C: Converse Trap */}
      <rect x="552" y="10" width="254" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="679" y="33" textAnchor="middle" fontSize="11.8" fontWeight="700" fill="var(--danger)">
        C. Converse Trap (Q ⇒ P) ✗
      </text>
      <text x="679" y="50" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        INVALID for proving P ⇒ Q!
      </text>

      <rect x="572" y="66" width="214" height="32" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="679" y="86" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Assume Q (the target!)
      </text>

      <line x1="679" y1="98" x2="679" y2="119" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#imp-arr-danger)" />
      <rect x="588" y="123" width="182" height="24" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="679" y="139" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--warn)">
        Circular / Wrong Direction
      </text>
      <line x1="679" y1="147" x2="679" y2="165" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#imp-arr-danger)" />

      <rect x="572" y="168" width="214" height="28" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="679" y="186" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Proves Q ⇒ P, NOT P ⇒ Q ✗
      </text>
    </svg>
  );
}

function QuantifierProofMatrixSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="2 by 2 matrix showing how to prove and disprove Universal (for all) and Existential (there exists) statements"
    >
      <rect x="14" y="10" width="792" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="33" fontSize="12" fontWeight="700" fill="var(--text)">
        Quantifier Proof Obligations: Universal (∀) vs. Existential (∃)
      </text>

      {/* Column Headers */}
      <text x="275" y="54" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        TO PROVE TRUE (Establish)
      </text>
      <text x="605" y="54" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        TO DISPROVE (Falsify via Negation)
      </text>

      {/* Row 1: Universal */}
      <rect x="28" y="64" width="118" height="52" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="87" y="87" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        ∀x ∈ D, P(x)
      </text>
      <text x="87" y="104" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        Universal Claim
      </text>

      <rect x="158" y="64" width="290" height="52" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="303" y="85" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        Arbitrary Element Proof
      </text>
      <text x="303" y="103" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        Let x ∈ D be arbitrary (no extra assumptions); prove P(x).
      </text>

      <rect x="460" y="64" width="330" height="52" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="625" y="85" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--danger)">
        Single Counterexample: ∃x ∈ D, ¬P(x)
      </text>
      <text x="625" y="103" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        Exhibit ONE concrete x₀ ∈ D where P(x₀) evaluates to false.
      </text>

      {/* Row 2: Existential */}
      <rect x="28" y="124" width="118" height="52" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="87" y="147" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        ∃x ∈ D, P(x)
      </text>
      <text x="87" y="164" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        Existential Claim
      </text>

      <rect x="158" y="124" width="290" height="52" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="303" y="145" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        Witness Construction (or Non-Constructive)
      </text>
      <text x="303" y="163" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        Exhibit one x₀ ∈ D satisfying P(x₀) (or prove ¬∀x ¬P(x)).
      </text>

      <rect x="460" y="124" width="330" height="52" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="625" y="145" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--danger)">
        Exhaustive Proof: ∀x ∈ D, ¬P(x)
      </text>
      <text x="625" y="163" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        Must rule out EVERY x ∈ D (examples alone never suffice!).
      </text>
    </svg>
  );
}

function ContradictionFlowSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Proof by Contradiction assumes P and not Q together, derives a logical contradiction R and not R, and concludes P implies Q"
    >
      <defs>
        <marker id="con-flow-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="con-flow-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="792" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="33" fontSize="12" fontWeight="700" fill="var(--text)">
        Reductio ad Absurdum (Proof by Contradiction): ((P ∧ ¬Q) ⇒ ⊥) ≡ (P ⇒ Q)
      </text>

      <rect x="32" y="64" width="168" height="66" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="116" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        1. Assume P ∧ ¬Q
      </text>
      <text x="116" y="107" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        Hold hypothesis true,
      </text>
      <text x="116" y="120" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        negate desired target Q
      </text>

      <line x1="200" y1="97" x2="246" y2="97" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#con-flow-arr)" />

      <rect x="252" y="64" width="180" height="66" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="342" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        2. Deductive Chain
      </text>
      <text x="342" y="107" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        Apply axioms, algebra,
      </text>
      <text x="342" y="120" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        or parity/divisibility
      </text>

      <line x1="432" y1="97" x2="478" y2="97" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#con-flow-arr)" />

      <rect x="484" y="64" width="144" height="66" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="556" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        3. Hit ⊥ (R ∧ ¬R)
      </text>
      <text x="556" y="107" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        Impossible state!
      </text>
      <text x="556" y="120" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        (e.g., 2 | gcd = 1)
      </text>

      <line x1="628" y1="97" x2="668" y2="97" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#con-flow-ok)" />

      <rect x="674" y="64" width="114" height="66" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="731" y="90" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        4. P ⇒ Q ✓
      </text>
      <text x="731" y="110" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        ¬Q cannot hold
      </text>

      <text x="410" y="164" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Contrapositive specifically derives ¬P from ¬Q; Contradiction may derive ANY absurdity R ∧ ¬R from P ∧ ¬Q.
      </text>
    </svg>
  );
}

export const deductiveProofMethodsTopic: Topic = {
  id: 'deductive-proof-methods',
  number: '2.1',
  title: 'Deductive Proof Strategies: Direct, Contrapositive & Contradiction',
  summary:
    'Turn propositional and predicate logic from Chapter 1 into rigorous proof templates: direct implication, contrapositive inversion, quantifier witness/counterexample obligations, and classical contradiction proofs (irrationality of √2, Euclid’s infinite primes, and diagonalization).',
  status: 'ready',
  sections: [
    {
      id: 'direct-and-contrapositive-proofs',
      number: '2.1.1',
      title: 'Direct & Contrapositive Proofs: Unpacking Implication',
      depth: 'concept',
      summary:
        'Connect logical equivalence (P ⇒ Q) ≡ (¬Q ⇒ ¬P) to real algebraic and program-correctness proofs, isolate the Converse Fallacy, and master existential witnesses vs. universal counterexamples.',
      prerequisites: [
        'Chapter 1 (Propositional equivalences, contrapositive, ∀ and ∃ quantifiers)',
      ],
      terms: [
        'Direct Proof',
        'Contrapositive Proof',
        'Converse Fallacy',
        'Constructive Existence Proof',
        'Counterexample',
      ],
      slides: [
        {
          id: 'proof-implication-anatomy',
          title: 'Anatomy of Implication: Direct Proof vs. Contrapositive',
          subtitle: 'Two logically equivalent paths to establish P ⇒ Q without falling into the Converse Trap',
          tag: 'Concept · Proof Structure',
          fragments: 2,
          takeaway:
            'Because (P ⇒ Q) ≡ (¬Q ⇒ ¬P), proving the contrapositive is 100% logically equivalent to a direct proof—whereas proving the converse (Q ⇒ P) proves nothing about P ⇒ Q.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ImplicationEquivalenceSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Direct Proof: Unpack Definitions Forward</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Assume <MathFormula tex="P" /> holds, expand definitions (e.g., "even" means{' '}
                      <MathFormula tex="n = 2k" /> for some <MathFormula tex="k \in \mathbb{Z}" />), and transform
                      algebraically until <MathFormula tex="Q" /> appears. Ideal when <MathFormula tex="P" /> gives
                      rich algebraic structure (sums, products, preconditions).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Contrapositive: Flip &amp; Negate Both Sides
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      When <MathFormula tex="P" /> is awkward (e.g., <MathFormula tex="n^2" /> is even, or "at least
                      one of <MathFormula tex="x, y" /> exceeds <MathFormula tex="8" />"), negate{' '}
                      <MathFormula tex="Q" /> first! Never confuse the <strong>Contrapositive</strong> (
                      <MathFormula tex="\neg Q \Rightarrow \neg P" />) with the invalid <strong>Converse</strong> (
                      <MathFormula tex="Q \Rightarrow P" />).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A mathematical proof is a finite sequence of valid inference steps linking known axioms and hypotheses
                to a target proposition—unlike empirical tests, a proof covers <em>infinitely many</em> inputs at once.
              </p>
              <p>
                In software engineering, implication proofs show up everywhere: "If array <code>A</code> is sorted
                (hypothesis <MathFormula tex="P" />), then binary search returns the target index if present (conclusion{' '}
                <MathFormula tex="Q" />)." Checking the contrapositive means: "If binary search fails to find an element,
                either the element isn’t in <code>A</code> or <code>A</code> wasn’t sorted."
              </p>
              <Callout kind="pitfall" title="Circular Reasoning &amp; Affirming the Consequent">
                Starting from the goal <MathFormula tex="Q" /> and manipulating equations until you reach a true
                identity like <MathFormula tex="0 = 0" /> only proves <MathFormula tex="Q \Rightarrow \text{True}" />—which
                is tautologically empty! Always check that every arrow in your derivation runs forward from{' '}
                <MathFormula tex="P" /> to <MathFormula tex="Q" /> (or <MathFormula tex="\neg Q" /> to{' '}
                <MathFormula tex="\neg P" />).
              </Callout>
            </>
          ),
          terms: ['Direct Proof', 'Contrapositive Proof', 'Converse Fallacy'],
          references: [
            {
              label: 'Mathematics for Computer Science (MIT 6.042J), Ch. 1–2',
              authors: 'Lehman, E., Leighton, F. T., & Meyer, A. R.',
              venue: 'MIT OpenCourseWare',
              year: 2018,
            },
            {
              label: 'Discrete Mathematics and Its Applications (8th ed.), Ch. 1.7',
              authors: 'Rosen, K. H.',
              venue: 'McGraw-Hill',
              year: 2019,
            },
          ],
        },
        {
          id: 'direct-vs-contrapositive-worked',
          title: 'Parity & Divisibility: When Direct Stalls and Contrapositive Shines',
          subtitle: 'Why proving "n² is even ⇒ n is even" fails directly in ℤ—and succeeds in two lines by contrapositive',
          tag: 'Concept · Worked Proofs',
          fragments: 1,
          takeaway:
            'Whenever P hides an inverse operation (like √(2k) or an OR-clause in Q), switching to ¬Q ⇒ ¬P turns an inverse problem into straightforward forward substitution.',
          visual: (
            <div className="lab-grid-2" style={{ alignItems: 'start' }}>
              <Derivation
                title="Contrapositive Proof: ∀n ∈ ℤ, (n² is even) ⇒ (n is even)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'State the Contrapositive (¬Q ⇒ ¬P)',
                    tex: '\\text{Prove: } (n \\text{ is odd}) \\implies (n^2 \\text{ is odd})',
                    note: 'In ℤ, every integer is either even (2k) or odd (2k + 1), never both. Thus ¬(even) ≡ odd.',
                  },
                  {
                    label: 'Unpack Hypothesis ¬Q',
                    tex: 'n = 2k + 1 \\quad \\text{for some } k \\in \\mathbb{Z}',
                    note: 'Compare with direct proof: starting from n² = 2m forces n = √(2m), leaving integer structure invisible.',
                  },
                  {
                    label: 'Expand n² and Factor Parity',
                    tex: 'n^2 = (2k + 1)^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1',
                    note: 'Let m = 2k² + 2k ∈ ℤ (integers are closed under + and ×). Then n² = 2m + 1, which is odd (¬P). QED.',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  <div className="panel-box-title">Why Contrapositive Beats Direct on "OR" Conclusions</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Consider the Pigeonhole-style claim: <em>"If <MathFormula tex="x + y \ge 15" />, then{' '}
                    <MathFormula tex="x \ge 8" /> or <MathFormula tex="y \ge 8" />"</em> (for{' '}
                    <MathFormula tex="x, y \in \mathbb{Z}" />).
                  </p>
                  <div
                    className="panel-box"
                    style={{ background: 'var(--bg-subtle)', padding: '0.55rem 0.7rem', fontSize: '0.8rem' }}
                  >
                    <strong>Contrapositive (<MathFormula tex="\neg Q \Rightarrow \neg P" />):</strong> By De Morgan’s
                    Law, <MathFormula tex="\neg(x \ge 8 \lor y \ge 8) \equiv (x \le 7 \land y \le 7)" />. Adding two
                    upper bounds immediately gives <MathFormula tex="x + y \le 14 &lt; 15" /> (<MathFormula tex="\neg P" />)!
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-muted)' }}>
                    De Morgan turns a disjunctive target (<MathFormula tex="\lor" />) into a conjunctive assumption (
                    <MathFormula tex="\land" />), giving you <strong>two</strong> facts to work with instead of one!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice a recurring heuristic across algorithms and discrete math: when the conclusion <MathFormula tex="Q" />{' '}
                is a disjunction (<MathFormula tex="A \lor B" />) or states a property of an unfactored input (like{' '}
                <MathFormula tex="n" /> inside <MathFormula tex="n^2" />), the contrapositive turns <MathFormula tex="\neg Q" />{' '}
                into concrete building blocks (<MathFormula tex="\neg A \land \neg B" />, or <MathFormula tex="n = 2k+1" />).
              </p>
              <Callout kind="invariant" title="Proof Shorthand: Without Loss of Generality (WLOG)">
                When a hypothesis is symmetric in two variables—such as "if <MathFormula tex="x \cdot y" /> is even,
                then <MathFormula tex="x" /> is even or <MathFormula tex="y" /> is even"—you will often see{' '}
                <strong>Without Loss of Generality (WLOG)</strong>. That means the omitted case follows identically by
                swapping variable names, never by silently dropping an asymmetric edge case!
              </Callout>
            </>
          ),
          terms: ['Direct Proof', 'Contrapositive Proof'],
        },
        {
          id: 'quantifiers-witnesses-and-counterexamples',
          title: 'Proving Quantifiers: Witnesses for ∃ vs. Counterexamples Against ∀',
          subtitle: 'Constructive existence proofs, non-constructive case splits, and why testing only finds counterexamples',
          tag: 'Concept · Quantifier Proofs',
          fragments: 2,
          takeaway:
            'One concrete counterexample disproves ∀x P(x), and one witness proves ∃x P(x)—but proving ∀x P(x) requires reasoning over an arbitrary x with zero special-case assumptions.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <QuantifierProofMatrixSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Non-Constructive Existence (Excluded Middle)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>Theorem:</strong> There exist irrational <MathFormula tex="a, b" /> such that{' '}
                      <MathFormula tex="a^b" /> is rational. <em>Proof:</em> Let{' '}
                      <MathFormula tex="c = \sqrt{2}^{\sqrt{2}}" />. Either <MathFormula tex="c \in \mathbb{Q}" /> (done,
                      take <MathFormula tex="a=b=\sqrt{2}" />) or <MathFormula tex="c \notin \mathbb{Q}" />, in which
                      case <MathFormula tex="c^{\sqrt{2}} = (\sqrt{2}^{\sqrt{2}})^{\sqrt{2}} = \sqrt{2}^2 = 2 \in \mathbb{Q}" />!
                      We proved <MathFormula tex="\exists" /> without knowing which branch holds!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Why Unit Tests Are Counterexample Hunters
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Testing 1,000,000 inputs via property-based testing (QuickCheck / Hypothesis) searches for an{' '}
                      <MathFormula tex="x_0" /> witnessing <MathFormula tex="\exists x\, \neg P(x)" />. Passing all
                      1,000,000 tests does <em>not</em> prove <MathFormula tex="\forall x\, P(x)" />—recall Euler’s
                      prime formula <MathFormula tex="n^2 + n + 41" />, which produces primes for{' '}
                      <MathFormula tex="n = 0 \dots 39" /> and fails at <MathFormula tex="n = 40" /> (<MathFormula tex="41^2" />)!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Edsger Dijkstra famously remarked: <em>"Program testing can be used to show the presence of bugs, but
                never to show their absence!"</em> That sentence is pure quantifier logic: a test suite produces witnesses
                for <MathFormula tex="\exists x\, \neg P(x)" /> (bugs), whereas correctness requires{' '}
                <MathFormula tex="\forall x\, P(x)" />.
              </p>
              <p>
                Also watch out for <strong>vacuous truth</strong> in universal implications:{' '}
                <MathFormula tex="\forall x \in \emptyset,\, P(x)" /> is always true! In code, iterating over an empty
                slice returns <code>true</code> for <code>all()</code>—a real source of subtle bugs when a precondition
                set is unexpectedly empty.
              </p>
            </>
          ),
          terms: ['Constructive Existence Proof', 'Counterexample'],
        },
        {
          id: 'check-direct-vs-contrapositive',
          title: 'Diagnostic Check: Choosing Direct vs. Contrapositive',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.1.1',
          takeaway:
            'To prove P ⇒ Q by contrapositive, assume ¬Q and deduce ¬P; proving ¬P ⇒ ¬Q is the inverse (logically equivalent to the converse Q ⇒ P), NOT P ⇒ Q.',
          visual: (
            <CheckQuestion
              scenario="An engineer wants to prove: 'For every integer n, if 3n + 2 is odd (P), then n is odd (Q).' A colleague proposes proving: 'If 3n + 2 is even, then n is even.'"
              prompt="Why is the colleague's proposed proof invalid for establishing P ⇒ Q, and what is the correct contrapositive statement?"
              options={[
                {
                  id: 'a',
                  label: 'It proves the contrapositive, which is valid; no correction is needed',
                  detail: 'Negating both P and Q in place preserves logical equivalence.',
                },
                {
                  id: 'b',
                  label: 'It proves the inverse (¬P ⇒ ¬Q), which equals the converse Q ⇒ P; prove ¬Q ⇒ ¬P ("n even ⇒ 3n + 2 even") instead',
                  detail: 'Contrapositive reverses AND negates: assume n = 2k and deduce 3n + 2 = 2(3k + 1).',
                },
                {
                  id: 'c',
                  label: 'Parity cannot be proven by contrapositive; only Proof by Contradiction works on linear polynomials',
                  detail: 'Direct and contrapositive proofs cannot handle integer coefficients like 3.',
                },
                {
                  id: 'd',
                  label: 'It proves P ⇒ Q only for positive integers; negative integers break the closure of addition',
                  detail: 'Even and odd definitions apply solely to natural numbers n ≥ 0.',
                },
              ]}
              correctId="b"
              explanation="The colleague negated P and Q without swapping them—that forms the INVERSE (¬P ⇒ ¬Q), which is logically equivalent to the CONVERSE (Q ⇒ P), NOT the original implication P ⇒ Q! The true contrapositive swaps and negates: ¬Q ⇒ ¬P, i.e., 'if n is even (n = 2k), then 3n + 2 = 6k + 2 = 2(3k + 1) is even.'"
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the true contrapositive works here: assuming <MathFormula tex="n = 2k" /> gives{' '}
                <MathFormula tex="3(2k) + 2 = 2(3k + 1)" /> in one line—whereas starting from{' '}
                <MathFormula tex="3n + 2 = 2m + 1" /> directly requires modular arithmetic or division by 3!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'contradiction-and-impossibility-proofs',
      number: '2.1.2',
      title: 'Proof by Contradiction & Classical Impossibility Theorems',
      depth: 'mechanism',
      summary:
        'Assume P ∧ ¬Q and derive a logical absurdity ⊥: master the irrationality of √2, Euclid’s proof of infinitely many primes, and computer-science diagonalization / adversarial lower bounds.',
      prerequisites: [
        'Section 2.1.1 (Direct & Contrapositive proofs, parity, quantifier negation)',
      ],
      terms: [
        'Proof by Contradiction',
        'Reductio ad Absurdum',
        'Greatest Common Divisor (gcd)',
        'Euclid’s Theorem',
        'Diagonalization',
      ],
      slides: [
        {
          id: 'reductio-ad-absurdum-mechanics',
          title: 'Proof by Contradiction: Deriving ⊥ from P ∧ ¬Q',
          subtitle: 'Reductio ad absurdum assumes the negation of the theorem and drives the system to an impossible state',
          tag: 'Mechanism · Proof by Contradiction',
          fragments: 2,
          takeaway:
            'Proof by Contradiction establishes P ⇒ Q by assuming P ∧ ¬Q and deriving any logical falsehood ⊥ (R ∧ ¬R)—making it the go-to engine for irrationality, infinity, and impossibility theorems.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ContradictionFlowSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. When Contradiction Beats Contrapositive</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Contrapositive needs a crisp hypothesis <MathFormula tex="P" /> to contradict (<MathFormula tex="\neg P" />).
                      When proving standalone negative facts—like "no rational number equals <MathFormula tex="\sqrt{2}" />",
                      "there is no largest prime", or "no program decides halting"—there is no <MathFormula tex="P" /> to
                      negate, so assuming <MathFormula tex="\neg Q" /> and hitting <em>any</em> contradiction{' '}
                      <MathFormula tex="R \land \neg R" /> unlocks the proof.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Careful: Contrapositive vs. Contradiction
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If you want to prove <MathFormula tex="P \Rightarrow Q" /> and you assume <MathFormula tex="P \land \neg Q" />{' '}
                      only to deduce <MathFormula tex="\neg P" /> (contradicting <MathFormula tex="P" />), prefer the
                      cleaner <strong>Contrapositive</strong> (<MathFormula tex="\neg Q \Rightarrow \neg P" />): it never
                      assumes <MathFormula tex="P" /> in the first place and avoids extra double-negation machinery.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                From propositional logic (Chapter 1), why is <MathFormula tex="((P \land \neg Q) \to \bot) \equiv (P \to Q)" />?
                If <MathFormula tex="P" /> is false, <MathFormula tex="P \to Q" /> is vacuously true. If{' '}
                <MathFormula tex="P" /> is true and <MathFormula tex="Q" /> were false, then <MathFormula tex="P \land \neg Q" />{' '}
                would be true—forcing <MathFormula tex="\bot" /> (impossible!). Hence whenever <MathFormula tex="P" /> is
                true, <MathFormula tex="Q" /> must be true.
              </p>
              <Callout kind="research" title="Constructive Logic Note (Brouwer / Type Theory)">
                In classical logic, proving <MathFormula tex="\neg Q \to \bot" /> proves <MathFormula tex="Q" /> via
                Double-Negation Elimination (<MathFormula tex="\neg\neg Q \to Q" />). In constructive type theory
                (used in Lean 4 / Rocq when extracting executable code), proving a <em>negative</em> statement like{' '}
                <MathFormula tex="\sqrt{2} \notin \mathbb{Q}" /> (which literally means{' '}
                <MathFormula tex="\sqrt{2} \in \mathbb{Q} \to \bot" />) is already constructive without classical axioms!
              </Callout>
            </>
          ),
          terms: ['Proof by Contradiction', 'Reductio ad Absurdum'],
          references: [
            {
              label: 'Mathematics for Computer Science (MIT 6.042J), Ch. 1.7',
              authors: 'Lehman, E., Leighton, F. T., & Meyer, A. R.',
              venue: 'MIT OpenCourseWare',
              year: 2018,
            },
          ],
        },
        {
          id: 'irrationality-of-sqrt2',
          title: 'Pythagorean Classic: Irrationality of √2 via Minimal-Terms Contradiction',
          subtitle: 'Assuming √2 = a / b with Greatest Common Divisor gcd(a, b) = 1 forces a common factor of 2',
          tag: 'Mechanism · Classical Proof',
          fragments: 1,
          takeaway:
            'Writing a rational √2 = a/b in lowest terms (gcd(a, b) = 1) turns a² = 2b² into a contradiction: both a and b must be even, violating gcd(a, b) = 1.',
          visual: (
            <div className="lab-grid-2" style={{ alignItems: 'start' }}>
              <Derivation
                title="Proof by Contradiction: √2 ∉ ℚ (Greatest Common Divisor gcd = 1)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Assume ¬Q in Lowest Terms',
                    tex: '\\sqrt{2} = \\frac{a}{b}, \\quad a, b \\in \\mathbb{Z},\\; b \\neq 0,\\; \\gcd(a, b) = 1',
                    note: 'Any rational fraction can be reduced by dividing out common factors until gcd(a, b) = 1 (no factor > 1 divides both).',
                  },
                  {
                    label: 'Square Both Sides',
                    tex: '2 = \\frac{a^2}{b^2} \\implies a^2 = 2b^2',
                    note: 'Since b² ∈ ℤ, a² is divisible by 2 (even).',
                  },
                  {
                    label: 'Deduce a Is Even (By 2.1.1)',
                    tex: 'a^2 \\text{ even} \\implies a \\text{ even} \\implies a = 2k \\; (k \\in \\mathbb{Z})',
                    note: 'Uses our contrapositive lemma from Section 2.1.1: if a were odd, a² would be odd.',
                  },
                  {
                    label: 'Substitute Back to Trap b',
                    tex: '(2k)^2 = 2b^2 \\implies 4k^2 = 2b^2 \\implies b^2 = 2k^2',
                    note: 'Now b² is even, so by the exact same lemma, b is ALSO even!',
                  },
                  {
                    label: 'Contradiction (⊥)',
                    tex: '2 \\mid a \\;\\land\\; 2 \\mid b \\implies \\gcd(a, b) \\ge 2 \\neq 1 \\quad (\\bot)',
                    note: 'Contradicts gcd(a, b) = 1! Therefore no such a, b exist, and √2 is irrational. QED.',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  <div className="panel-box-title">Sanity Check: Why Does This Fail for √4?</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Always stress-test a proof by seeing why it <em>doesn’t</em> prove something false like{' '}
                    <MathFormula tex="\sqrt{4} \notin \mathbb{Q}" />!
                  </p>
                  <div
                    className="panel-box"
                    style={{ background: 'var(--bg-subtle)', padding: '0.55rem 0.7rem', fontSize: '0.8rem' }}
                  >
                    If <MathFormula tex="\sqrt{4} = a/b" />, then <MathFormula tex="a^2 = 4b^2 \implies 2 \mid a" />.
                    Writing <MathFormula tex="a = 2k" /> gives <MathFormula tex="4k^2 = 4b^2 \implies b^2 = k^2" />.
                    The factor of 2 <strong>cancels completely</strong>, so <MathFormula tex="b" /> is NOT forced to be
                    even! (Indeed <MathFormula tex="a=2, b=1" /> works.)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-muted)' }}>
                    By contrast, for any prime <MathFormula tex="p" />, <MathFormula tex="p \mid a^2 \implies p \mid a" />{' '}
                    leaves <MathFormula tex="p^2 k^2 = p b^2 \implies b^2 = p k^2" />, so <MathFormula tex="\sqrt{p}" /> is
                    always irrational!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the hidden power of assuming <MathFormula tex="\gcd(a, b) = 1" /> (lowest terms): if you forgot to
                assume lowest terms, you wouldn’t immediately hit a contradiction—instead you’d get an{' '}
                <em>infinite descent</em> <MathFormula tex="a_0 > a_1 > a_2 > \dots > 0" /> of positive integers, which
                contradicts the Well-Ordering Principle (`WOP`) in Section 2.2.1!
              </p>
              <Callout kind="invariant" title="IEEE 754 Floating-Point Reality Check">
                Because <MathFormula tex="\sqrt{2} \notin \mathbb{Q}" />, no finite binary floating-point number (whose
                value is always a dyadic rational <MathFormula tex="m / 2^e \in \mathbb{Q}" />) can ever represent{' '}
                <MathFormula tex="\sqrt{2}" /> exactly—<code>math.sqrt(2) ** 2 == 2.0000000000000004</code> in IEEE 754!
              </Callout>
            </>
          ),
          terms: ['Proof by Contradiction', 'Greatest Common Divisor (gcd)'],
          references: [
            {
              label: 'An Introduction to the Theory of Numbers (6th ed.), Theorem 43',
              authors: 'Hardy, G. H. & Wright, E. M.',
              venue: 'Oxford University Press',
              year: 2008,
            },
          ],
        },
        {
          id: 'euclid-infinite-primes',
          title: 'Euclid’s Theorem: Infinitely Many Primes',
          subtitle: 'Constructing N = p₁p₂⋯pₖ + 1 leaves remainder 1 modulo every prime in any assumed finite list',
          tag: 'Mechanism · Number Theory Proof',
          fragments: 1,
          takeaway:
            'Given any finite prime list {p₁, …, pₖ}, N = (∏ pᵢ) + 1 has a prime factor q; since N ≡ 1 (mod pᵢ) for every i, q cannot appear in the list—proving infinitely many primes exist.',
          visual: (
            <div className="lab-grid-2" style={{ alignItems: 'start' }}>
              <Derivation
                title="Euclid’s Proof by Contradiction: |Primes| = ∞"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Assume ¬Q: Only Finitely Many Primes Exist',
                    tex: '\\mathcal{P} = \\{p_1, p_2, \\dots, p_k\\} \\quad \\text{(complete list of all primes)}',
                    note: 'The list is finite (nonempty, since 2 is prime). We aim for a prime outside 𝒫.',
                  },
                  {
                    label: 'Construct the Euclid Number N',
                    tex: 'N = \\left(\\prod_{i=1}^{k} p_i\\right) + 1 > 1',
                    note: 'Clearly N is an integer strictly larger than every pᵢ in 𝒫.',
                  },
                  {
                    label: 'Extract a Prime Factor q | N',
                    tex: '\\exists \\text{ prime } q \\text{ such that } q \\mid N',
                    note: 'Every integer N > 1 has at least one prime divisor (proven by Strong Induction in Section 2.2.1; if N is prime, q = N).',
                  },
                  {
                    label: 'Derive Contradiction Modulo Each pᵢ',
                    tex: '\\forall i \\in \\{1..k\\},\\; N \\equiv 1 \\pmod{p_i} \\implies p_i \\nmid N \\implies q \\notin \\mathcal{P} \\; (\\bot)',
                    note: 'If q = pᵢ for some i, then pᵢ divides both N and (∏ pⱼ), so pᵢ divides N − (∏ pⱼ) = 1—impossible! QED.',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div
                  className="panel-box"
                  style={{ borderColor: 'var(--warn-border)', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}
                >
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    Classic Trap: N Itself Need NOT Be Prime!
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Students often think Euclid proved <MathFormula tex="N = p_1 \cdots p_k + 1" /> is always prime.
                    Let’s check the first 6 primes:
                  </p>
                  <div
                    className="panel-box mono"
                    style={{ background: 'var(--bg-subtle)', padding: '0.55rem 0.7rem', fontSize: '0.79rem' }}
                  >
                    2·3·5·7·11·13 + 1 = 30,031 = <strong>59 × 509</strong> (composite!)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    That doesn’t hurt Euclid’s proof at all! Neither <code>59</code> nor <code>509</code> is in{' '}
                    <code>{'{2, 3, 5, 7, 11, 13}'}</code>—so any prime factor <MathFormula tex="q \mid N" /> still
                    contradicts completeness of the finite list.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Historically, Euclid’s <em>Elements</em> (Book IX, Proposition 20) phrased this constructively without
                mentioning "all" primes: given <em>any</em> finite set of primes, you can always produce at least one
                more prime not in that set. Framing it as a contradiction with "all primes" makes the existential step{' '}
                <MathFormula tex="q \notin \mathcal{P}" /> immediate.
              </p>
              <p>
                Notice also the subtle dependency: Step 3 relies on the fact that every integer{' '}
                <MathFormula tex="N &gt; 1" /> has a prime divisor—which we will prove rigorously using{' '}
                <strong>Strong Induction</strong> and the <strong>Well-Ordering Principle</strong> in Section 2.2.1!
              </p>
            </>
          ),
          terms: ['Euclid’s Theorem', 'Proof by Contradiction'],
          references: [
            {
              label: 'Elements, Book IX, Proposition 20',
              authors: 'Euclid',
              venue: 'c. 300 BCE (trans. Heath)',
            },
          ],
        },
        {
          id: 'cs-contradiction-halting-lower-bounds',
          title: 'Contradiction in Computer Science: Diagonalization & Impossibility Lower Bounds',
          subtitle: 'How assuming an impossible decider or fast algorithm creates a self-contradicting input',
          tag: 'Mechanism · CS Contradiction',
          fragments: 1,
          takeaway:
            'In computer science, Proof by Contradiction powers undecidability (Turing’s Halting Problem via diagonalization) and lower bounds (e.g., comparison-sort Ω(n log n) leaves).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CodeWalkthrough
                title="Turing’s Halting Problem Undecidability (Diagonalization by Contradiction)"
                filename="halting_paradox.py"
                language="python"
                code={`# Proof by Contradiction: Suppose a total decider halts(prog, inp) exists!
def halts(prog: str, inp: str) -> bool: ...  # Assumed to ALWAYS return True or False

def paradox(prog: str) -> None:
    if halts(prog, prog):    # Query the oracle on self-application
        while True: pass     # If oracle says it halts -> loop forever!
    else:
        return               # If oracle says it loops -> halt immediately!

# Feed paradox's own source code P_src into paradox(P_src):
paradox(source_of(paradox))  # Halts iff it does NOT halt -> CONTRADICTION!`}
                steps={[
                  {
                    title: '1. Assume ¬Q: Total Decider halts(prog, inp) Exists',
                    lines: [1, 2],
                    tag: 'Negated Target',
                    explanation:
                      'To prove no algorithm can decide halting for all programs, assume a total Python function halts(prog, inp) exists and always returns True or False in finite time.',
                  },
                  {
                    title: '2. Build Adversarial Wrapper paradox(prog)',
                    lines: [4, 5, 6, 7, 8],
                    tag: 'Diagonal Flip',
                    explanation:
                      'paradox inspects halts(prog, prog) and deliberately does the exact opposite of the oracle’s prediction: loop forever on True, return immediately on False.',
                  },
                  {
                    title: '3. Self-Apply paradox(source_of(paradox)) → ⊥',
                    lines: [10, 11],
                    tag: 'Contradiction',
                    explanation:
                      'If halts(P, P) is True, lines 5–6 loop forever (contradicting True!). If halts(P, P) is False, lines 7–8 return immediately (contradicting False!). Hence halts() cannot exist. QED.',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  <strong>Another CS Contradiction Pattern — Adversarial Lower Bounds:</strong> Suppose a comparison
                  sort used strictly fewer than <MathFormula tex="\lceil \log_2(n!) \rceil" /> comparisons in the worst
                  case. Its binary decision tree has depth <MathFormula tex="d" />, hence at most{' '}
                  <MathFormula tex="2^d &lt; n!" /> leaves. By the Pigeonhole Principle, two distinct permutations
                  must land on the same leaf—so an adversary swaps them and forces the algorithm to output the wrong
                  order!
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Alan Turing (1936) adapted Georg Cantor’s diagonalization trick (Chapter 3) from set theory into
                computability: flipping the diagonal entry <code>halts(p, p)</code> guarantees{' '}
                <code>paradox</code> differs from every row in the table of halting predictions—including its own row!
              </p>
              <Callout kind="production" title="Why Halting Undecidability Shapes Real Compilers &amp; Linters">
                Because deciding arbitrary termination or reachability is undecidable (Rice’s Theorem), static analyzers,
                Rust’s borrow checker, and TypeScript’s type system deliberately enforce <em>conservative sound
                approximations</em>: they reject a tiny fraction of safe programs rather than missing real bugs or
                hanging forever!
              </Callout>
            </>
          ),
          terms: ['Diagonalization', 'Proof by Contradiction'],
          references: [
            {
              label: 'On Computable Numbers, with an Application to the Entscheidungsproblem',
              authors: 'Turing, A. M.',
              venue: 'Proceedings of the London Mathematical Society, s2-42(1), pp. 230–265',
              year: 1936,
            },
          ],
        },
        {
          id: 'check-contradiction-proofs',
          title: 'Diagnostic Check: Contradiction & Euclid’s Proof',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.1.2',
          takeaway:
            'Euclid’s number N = p₁⋯pₖ + 1 need not be prime itself (e.g., 30,031 = 59 × 509); the contradiction arises because any prime factor q | N cannot equal any pᵢ.',
          visual: (
            <CheckQuestion
              scenario="A student tests Euclid's infinite-primes proof on the first 6 primes {2, 3, 5, 7, 11, 13} and finds N = 2·3·5·7·11·13 + 1 = 30,031 = 59 × 509, which is composite."
              prompt="Does N = 30,031 being composite invalidate Euclid's proof by contradiction?"
              options={[
                {
                  id: 'a',
                  label: 'Yes—Euclid’s proof only works when p₁⋯pₖ + 1 is itself a prime number',
                  detail: 'Composites like 30,031 require restarting the list without 13.',
                },
                {
                  id: 'b',
                  label: 'Yes—because 59 divides N, 59 must also divide 2·3·5·7·11·13',
                  detail: 'Every divisor of N + 1 shares a factor with N.',
                },
                {
                  id: 'c',
                  label: 'No—because 30,031 is odd, it forces √30031 to be irrational instead',
                  detail: 'Euclid’s proof relies on irrationality of square roots.',
                },
                {
                  id: 'd',
                  label: 'No—every integer > 1 has at least one prime divisor q (here 59), and q cannot be in {2..13} because N mod pᵢ = 1',
                  detail: '59 and 509 are both missing from {2, 3, 5, 7, 11, 13}, contradicting completeness of that list.',
                },
              ]}
              correctId="d"
              explanation="Euclid's proof NEVER claims N = p₁⋯pₖ + 1 is prime! It only uses the fact that every integer N > 1 has at least one prime factor q. Here q = 59 (or 509) divides 30,031, and since 30,031 ≡ 1 (mod pᵢ) for all pᵢ ∈ {2, 3, 5, 7, 11, 13}, q cannot be in the assumed finite list—contradicting that the list contained all primes."
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly 30,031 illustrates the exact mechanism: whether <MathFormula tex="N" /> is prime (like{' '}
                <MathFormula tex="2\cdot 3 + 1 = 7" />) or composite (like <MathFormula tex="30{,}031 = 59 \times 509" />),
                the minimal prime divisor <MathFormula tex="q \mid N" /> is guaranteed to be a <em>new</em> prime outside
                the finite set!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
