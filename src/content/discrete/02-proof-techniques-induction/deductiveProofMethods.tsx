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
      <rect x="34" y="123" width="214" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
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
      <rect x="303" y="123" width="214" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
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
      <rect x="572" y="123" width="214" height="24" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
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
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="2 by 2 matrix showing how to prove and disprove Universal (for all) and Existential (there exists) statements"
    >
      <rect x="14" y="10" width="792" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="33" fontSize="12" fontWeight="700" fill="var(--text)">
        Quantifier Proof Obligations: Universal (∀) vs. Existential (∃)
      </text>

      {/* Column Headers */}
      <text x="315" y="54" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--ok)">
        TO PROVE TRUE (Establish)
      </text>
      <text x="635" y="54" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--danger)">
        TO DISPROVE (Falsify via Negation)
      </text>

      {/* Row 1: Universal */}
      <rect x="28" y="64" width="126" height="62" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="91" y="90" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        ∀x ∈ D, P(x)
      </text>
      <text x="91" y="109" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        Universal Claim
      </text>

      <rect x="166" y="64" width="298" height="62" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="315" y="84" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        Arbitrary Element Proof
      </text>
      <text x="315" y="101" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Let x ∈ D be arbitrary (zero extra
      </text>
      <text x="315" y="115" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        assumptions); deduce P(x) directly.
      </text>

      <rect x="476" y="64" width="316" height="62" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="634" y="84" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--danger)">
        Single Counterexample: ∃x ∈ D, ¬P(x)
      </text>
      <text x="634" y="101" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Exhibit ONE concrete value x₀ ∈ D
      </text>
      <text x="634" y="115" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        where P(x₀) evaluates to false.
      </text>

      {/* Row 2: Existential */}
      <rect x="28" y="136" width="126" height="62" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="91" y="162" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        ∃x ∈ D, P(x)
      </text>
      <text x="91" y="181" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        Existential Claim
      </text>

      <rect x="166" y="136" width="298" height="62" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="315" y="156" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        Witness (or Non-Constructive)
      </text>
      <text x="315" y="173" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Exhibit one witness x₀ ∈ D with P(x₀)
      </text>
      <text x="315" y="187" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        (or prove ¬∀x ¬P(x) by case split).
      </text>

      <rect x="476" y="136" width="316" height="62" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="634" y="156" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--danger)">
        Exhaustive Proof: ∀x ∈ D, ¬P(x)
      </text>
      <text x="634" y="173" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Must rule out EVERY element x ∈ D
      </text>
      <text x="634" y="187" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        (a handful of examples never suffices!).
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

      <rect x="32" y="64" width="162" height="66" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="113" y="88" textAnchor="middle" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        1. Assume P ∧ ¬Q
      </text>
      <text x="113" y="107" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Hold hypothesis true,
      </text>
      <text x="113" y="120" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        negate desired target Q
      </text>

      <line x1="194" y1="97" x2="224" y2="97" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#con-flow-arr)" />

      <rect x="230" y="64" width="162" height="66" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="311" y="88" textAnchor="middle" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        2. Deductive Chain
      </text>
      <text x="311" y="107" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Apply axioms, algebra,
      </text>
      <text x="311" y="120" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        or parity/divisibility
      </text>

      <line x1="392" y1="97" x2="422" y2="97" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#con-flow-arr)" />

      <rect x="428" y="64" width="168" height="66" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="512" y="88" textAnchor="middle" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        3. Hit ⊥ (R ∧ ¬R)
      </text>
      <text x="512" y="107" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Impossible state!
      </text>
      <text x="512" y="120" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        (e.g., 2 | gcd = 1)
      </text>

      <line x1="596" y1="97" x2="626" y2="97" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#con-flow-ok)" />

      <rect x="632" y="64" width="156" height="66" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="710" y="90" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        4. P ⇒ Q ✓
      </text>
      <text x="710" y="110" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {/* Zero-Jargon Opening Primer */}
              <div
                className="panel-box"
                style={{
                  background: 'var(--bg-subtle)',
                  padding: '0.6rem 0.8rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.45rem',
                }}
              >
                <div className="panel-box-title" style={{ marginBottom: 0, color: 'var(--accent)' }}>
                  Proof Symbol &amp; Vocabulary Primer (Zero External Lookup)
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.28rem 0.9rem',
                    fontSize: '0.77rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <strong className="mono">⇒</strong> “implies” (if left is true, right is true)
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong className="mono">¬</strong> “not” (flips true ↔ false)
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong className="mono">∀</strong> “for all” / “for every”
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong className="mono">∃</strong> “there exists at least one”
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong className="mono">⊥</strong> contradiction (logical falsehood, e.g. R ∧ ¬R)
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong className="mono">≡</strong> logically equivalent (identical truth table)
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong className="mono">∈</strong> “is an element of” · <strong className="mono">ℤ</strong> integers{' '}
                    <span className="mono">{'{…, −2, −1, 0, 1, 2, …}'}</span>
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong className="mono">even / odd:</strong> <span className="mono">n = 2k</span> /{' '}
                    <span className="mono">2k+1</span> (<span className="mono">k ∈ ℤ</span>) ·{' '}
                    <strong className="mono">a | b</strong> (“a divides b”): <span className="mono">b = a·k</span>
                  </div>
                </div>
                <div style={{ fontSize: '0.76rem', color: 'var(--text)', borderTop: '1px solid var(--border)', paddingTop: '0.32rem' }}>
                  <strong>Chapter 1 Reminder (Contrapositive Rule):</strong>{' '}
                  <MathFormula tex="(P \Rightarrow Q) \equiv (\neg Q \Rightarrow \neg P)" /> — flipping and negating both
                  sides of an implication produces an exact logical twin with the same truth value on every input.
                </div>
              </div>

              <ImplicationEquivalenceSvg />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Direct Proof: Unpack Definitions Forward</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Assume <MathFormula tex="P" /> holds, expand definitions (e.g., even means{' '}
                      <MathFormula tex="n = 2k" /> for some <MathFormula tex="k \in \mathbb{Z}" />), and transform
                      algebraically until <MathFormula tex="Q" /> appears.
                    </p>
                    <p style={{ margin: '0.38rem 0 0', fontSize: '0.77rem', color: 'var(--text-muted)' }}>
                      <strong>Quick check (“n even ⇒ n² even”):</strong>{' '}
                      <span className="mono">n = 4 = 2·2 ⇒ n² = 16 = 2·8</span> ✓ (general:{' '}
                      <span className="mono">(2k)² = 2(2k²)</span>).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Contrapositive: Flip &amp; Negate Both Sides
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      When <MathFormula tex="P" /> is awkward, assume <MathFormula tex="\neg Q" /> and deduce{' '}
                      <MathFormula tex="\neg P" />. Never confuse it with the invalid{' '}
                      <strong>Converse</strong> (<MathFormula tex="Q \Rightarrow P" />)!
                    </p>
                    <p style={{ margin: '0.38rem 0 0', fontSize: '0.77rem', color: 'var(--text-muted)' }}>
                      <strong>Converse trap:</strong> “<span className="mono">4 | n ⇒ n even</span>” is true, but its
                      converse fails at <span className="mono">n = 6</span> (even, yet{' '}
                      <span className="mono">4 ∤ 6</span>)!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A mathematical proof is a finite chain of valid inference steps linking shared definitions and axioms to
                a target claim. Unlike a unit test that checks one input at a time, a proof covers <em>infinitely many</em>{' '}
                inputs in a single argument—no guesswork, no hidden edge case left behind.
              </p>
              <p>
                Think of the two strategies here as two doors into the exact same room. A <strong>direct proof</strong>{' '}
                walks forward from hypothesis <MathFormula tex="P" /> to conclusion <MathFormula tex="Q" />. A{' '}
                <strong>contrapositive proof</strong> uses the Chapter 1 rule{' '}
                <MathFormula tex="(P \Rightarrow Q) \equiv (\neg Q \Rightarrow \neg P)" /> to start from{' '}
                <MathFormula tex="\neg Q" /> instead and walk forward to <MathFormula tex="\neg P" />. In software
                engineering, this mirrors preconditions and postconditions: “If array <code>A</code> is sorted (
                <MathFormula tex="P" />), binary search finds target <code>x</code> if present (<MathFormula tex="Q" />)”
                has the exact same meaning as “If binary search misses <code>x</code>, then either <code>x</code> is
                absent or <code>A</code> wasn’t sorted.”
              </p>
              <Callout kind="pitfall" title="Circular Reasoning &amp; Affirming the Consequent">
                Starting from your goal <MathFormula tex="Q" /> and simplifying until you hit <MathFormula tex="0 = 0" />{' '}
                only proves <MathFormula tex="Q \Rightarrow \text{True}" />, which tells you nothing about whether{' '}
                <MathFormula tex="P" /> guarantees <MathFormula tex="Q" />! Always check that every arrow runs forward
                from <MathFormula tex="P" /> to <MathFormula tex="Q" /> (or <MathFormula tex="\neg Q" /> to{' '}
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div
                className="panel-box"
                style={{ background: 'var(--bg-subtle)', padding: '0.5rem 0.75rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}
              >
                <strong style={{ color: 'var(--text)' }}>Concrete Sanity Check First:</strong> Try small integers before
                generalizing! For “<span className="mono">n²</span> even ⇒ <span className="mono">n</span> even,” test
                its contrapositive (<span className="mono">n</span> odd ⇒ <span className="mono">n²</span> odd):{' '}
                <span className="mono">n = 3 → 9</span> (odd ✓), <span className="mono">n = 5 → 25</span> (odd ✓).
                And for “<span className="mono">x+y ≥ 15 ⇒ x ≥ 8 ∨ y ≥ 8</span>,” test{' '}
                <span className="mono">x=7, y=7 → 14 &lt; 15</span> ✓ vs.{' '}
                <span className="mono">x=8, y=7 → 15</span> ✓.
              </div>
              <div className="lab-grid-2" style={{ alignItems: 'start' }}>
                <div style={{ minWidth: 0 }}>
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
                </div>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', minWidth: 0 }}>
                    <div className="panel-box-title">Why Contrapositive Beats Direct on “OR” Conclusions</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Consider the claim: <em>“If <MathFormula tex="x + y \ge 15" />, then{' '}
                      <MathFormula tex="x \ge 8" /> or <MathFormula tex="y \ge 8" />”</em> (for{' '}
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
                      De Morgan turns a disjunctive target (<MathFormula tex="\lor" />, “or”) into a conjunctive
                      assumption (<MathFormula tex="\land" />, “and”), giving you <strong>two</strong> crisp facts to
                      combine instead of one vague promise!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Whenever you stare at a proof and feel stuck on the very first line, pause and ask: “Is the hypothesis{' '}
                <MathFormula tex="P" /> wrapped in an operation that is hard to undo?” Here <MathFormula tex="n^2" />{' '}
                being even wraps <MathFormula tex="n" /> inside a square, so trying to solve directly forces you into{' '}
                <MathFormula tex="n = \sqrt{2m}" />, which jumps outside integer arithmetic. Flipping to the
                contrapositive puts the simpler variable <MathFormula tex="n = 2k + 1" /> on the left, where squaring
                is effortless!
              </p>
              <p>
                The exact same instinct handles “OR” conclusions like <MathFormula tex="x \ge 8 \lor y \ge 8" />.
                Remembering De Morgan’s Law from Chapter 1, negating an OR turns it into an AND—meaning you suddenly
                hold both <MathFormula tex="x \le 7" /> <em>and</em> <MathFormula tex="y \le 7" /> at the same time. And
                always sanity-check that closure holds: since <MathFormula tex="k \in \mathbb{Z}" />,{' '}
                <MathFormula tex="m = 2k^2 + 2k" /> is guaranteed to be an integer, not a fraction.
              </p>
              <Callout kind="invariant" title="Proof Shorthand: Without Loss of Generality (WLOG)">
                When a claim is symmetric in two variables—such as “if <MathFormula tex="x \cdot y" /> is even, then{' '}
                <MathFormula tex="x" /> is even or <MathFormula tex="y" /> is even”—authors write{' '}
                <strong>Without Loss of Generality (WLOG)</strong>. It means any skipped case works identically by
                swapping variable names, never by quietly dropping an asymmetric edge case!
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
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Non-Constructive Existence (Excluded Middle)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>Theorem:</strong> There exist irrational <MathFormula tex="a, b" /> such that{' '}
                      <MathFormula tex="a^b" /> is rational. <em>Proof:</em> Let{' '}
                      <MathFormula tex="c = \sqrt{2}^{\sqrt{2}}" />. Either <MathFormula tex="c \in \mathbb{Q}" /> (done,
                      take <MathFormula tex="a=b=\sqrt{2}" />) or <MathFormula tex="c \notin \mathbb{Q}" />, in which
                      case <MathFormula tex="c^{\sqrt{2}} = (\sqrt{2}^{\sqrt{2}})^{\sqrt{2}} = \sqrt{2}^2 = 2 \in \mathbb{Q}" />!
                      We proved <MathFormula tex="\exists" /> without even knowing which branch holds!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Why Unit Tests Are Counterexample Hunters
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Testing 1,000,000 inputs via property-based testing searches for one{' '}
                      <MathFormula tex="x_0" /> witnessing <MathFormula tex="\exists x\, \neg P(x)" />. Consider
                      Euler’s formula <MathFormula tex="n^2 + n + 41" />: check{' '}
                      <span className="mono">n=0 → 41</span> (prime), <span className="mono">n=1 → 43</span> (prime),
                      all the way through <span className="mono">n=39</span>—yet at{' '}
                      <span className="mono">n = 40</span> it gives <span className="mono">40²+40+41 = 41² = 1681</span>{' '}
                      (composite)!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Edsger Dijkstra famously wrote: <em>“Program testing can be used to show the presence of bugs, but never
                to show their absence.”</em> That sentence is pure quantifier logic. A test suite or fuzzer tries to
                exhibit a single witness for <MathFormula tex="\exists x\, \neg P(x)" /> (a failing input), whereas
                claiming full correctness asserts <MathFormula tex="\forall x\, P(x)" />—which takes a general argument
                over an <em>arbitrary</em> <MathFormula tex="x" /> with zero special-case assumptions.
              </p>
              <p>
                By contrast, proving a single existential claim <MathFormula tex="\exists x\, P(x)" /> is often easy:
                hand over one concrete witness and verify it (a <em>constructive</em> proof). Sometimes, as in the{' '}
                <MathFormula tex="\sqrt{2}^{\sqrt{2}}" /> argument above, you can even prove existence without pointing
                at the exact witness by splitting on a true-or-false fact (here, “either <MathFormula tex="c" /> is
                rational or it isn’t”). Also watch out for <strong>vacuous truth</strong>: whenever a domain is empty,{' '}
                <MathFormula tex="\forall x \in \emptyset,\, P(x)" /> evaluates to true—just like calling{' '}
                <code>all([])</code> in Python returns <code>True</code>!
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
                Keep all four implication cousins straight on a single index card: original{' '}
                <MathFormula tex="P \Rightarrow Q" />, <strong>contrapositive</strong>{' '}
                <MathFormula tex="\neg Q \Rightarrow \neg P" /> (always equivalent to the original),{' '}
                <strong>converse</strong> <MathFormula tex="Q \Rightarrow P" /> (NOT equivalent), and{' '}
                <strong>inverse</strong> <MathFormula tex="\neg P \Rightarrow \neg Q" /> (equivalent to the converse, NOT
                the original). Once you write the true contrapositive here, assuming <MathFormula tex="n = 2k" /> gives{' '}
                <MathFormula tex="3(2k) + 2 = 2(3k + 1)" /> in one effortless line—zero fractions or division needed!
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {/* Plain-English Vocabulary Primer for 2.1.2 */}
              <div
                className="panel-box"
                style={{
                  background: 'var(--bg-subtle)',
                  padding: '0.6rem 0.8rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.35rem',
                }}
              >
                <div className="panel-box-title" style={{ marginBottom: 0, color: 'var(--accent)' }}>
                  Key Terms Defined (Before the Classical Proofs)
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.28rem 0.9rem',
                    fontSize: '0.77rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <strong>Reductio ad absurdum:</strong> Latin for “reduction to absurdity”—assume the claim is false
                    and deduce an impossible contradiction <span className="mono">⊥</span>.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Rational (ℚ) vs. Irrational:</strong> rational = fraction{' '}
                    <span className="mono">a/b</span> (<span className="mono">a, b ∈ ℤ, b ≠ 0</span>); irrational =
                    cannot be written as any integer fraction.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Coprime / Lowest Terms:</strong> <span className="mono">gcd(a, b) = 1</span> (no factor{' '}
                    <span className="mono">&gt; 1</span> divides both; e.g., <span className="mono">6/10</span> reduces
                    to coprime <span className="mono">3/5</span>).
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Prime:</strong> integer <span className="mono">p &gt; 1</span> divisible only by{' '}
                    <span className="mono">1</span> and <span className="mono">p</span> (e.g.,{' '}
                    <span className="mono">2, 3, 5, 7</span>; note <span className="mono">1</span> is not prime).
                  </div>
                  <div style={{ gridColumn: '1 / -1', minWidth: 0 }}>
                    <strong>Diagonalization:</strong> given an assumed complete list/table of objects, build a new
                    object that flips entry <span className="mono">i</span> of row <span className="mono">i</span>—so
                    it disagrees with <em>every</em> row and cannot appear in the list!
                  </div>
                </div>
              </div>

              <ContradictionFlowSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. When Contradiction Beats Contrapositive</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Contrapositive needs a crisp hypothesis <MathFormula tex="P" /> to disprove (
                      <MathFormula tex="\neg P" />). Standalone claims like “no fraction equals{' '}
                      <MathFormula tex="\sqrt{2}" />,” “there is no largest prime,” or “no program decides halting” have
                      no <MathFormula tex="P" />—so assuming <MathFormula tex="\neg Q" /> and hitting <em>any</em>{' '}
                      contradiction <MathFormula tex="R \land \neg R" /> unlocks the proof.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Careful: Contrapositive vs. Contradiction
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If you want to prove <MathFormula tex="P \Rightarrow Q" /> and you assume{' '}
                      <MathFormula tex="P \land \neg Q" /> only to deduce <MathFormula tex="\neg P" /> (contradicting{' '}
                      <MathFormula tex="P" />), prefer the cleaner <strong>Contrapositive</strong> (
                      <MathFormula tex="\neg Q \Rightarrow \neg P" />): it never assumes <MathFormula tex="P" /> and
                      reads much more directly!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Proof by contradiction—known historically by its Latin name <em>reductio ad absurdum</em>—is the
                mathematical equivalent of playing devil’s advocate until the opposing argument collapses under its own
                weight. Suppose you want to prove <MathFormula tex="P \Rightarrow Q" />. If <MathFormula tex="P" /> is
                false, the implication is already vacuously true. If <MathFormula tex="P" /> is true and{' '}
                <MathFormula tex="Q" /> were somehow false, then <MathFormula tex="P \land \neg Q" /> would hold—which
                we show leads to a logical impossibility <MathFormula tex="\bot" /> (such as “2 divides 1” or “this
                program both halts and loops forever”). Since an impossibility cannot happen, <MathFormula tex="Q" />{' '}
                must be true whenever <MathFormula tex="P" /> holds.
              </p>
              <p>
                Keep one practical rule of thumb in mind as you write proofs: if your contradiction simply ends up
                proving <MathFormula tex="\neg P" />, you really had a contrapositive proof all along—write it that way
                for clarity. Save contradiction for claims whose negation hands you rich new equations to manipulate,
                such as writing <MathFormula tex="\sqrt{2} = a/b" /> or listing all primes finitely.
              </p>
              <Callout kind="research" title="Constructive Logic Note (Brouwer / Type Theory)">
                In classical logic, deriving <MathFormula tex="\neg Q \to \bot" /> proves <MathFormula tex="Q" /> via
                Double-Negation Elimination (<MathFormula tex="\neg\neg Q \to Q" />). In constructive type theory
                (used in Lean 4 and Rocq when extracting executable code), proving a <em>negative</em> fact like{' '}
                <MathFormula tex="\sqrt{2} \notin \mathbb{Q}" />—literally defined as{' '}
                <MathFormula tex="\sqrt{2} \in \mathbb{Q} \to \bot" />—is already constructive!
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
              <div style={{ minWidth: 0 }}>
                <Derivation
                  title="Proof by Contradiction: √2 ∉ ℚ (Coprime / Lowest Terms gcd = 1)"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Assume ¬Q in Lowest Terms',
                      tex: '\\sqrt{2} = \\frac{a}{b}, \\quad a, b \\in \\mathbb{Z},\\; b \\neq 0,\\; \\gcd(a, b) = 1',
                      note: 'Any rational fraction can be reduced by dividing out common factors until gcd(a, b) = 1 (coprime).',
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
              </div>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', minWidth: 0 }}>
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
                    even! (Indeed <MathFormula tex="a=2, b=1" /> is coprime and gives <span className="mono">2/1 = 2</span>.)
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
                This proof—attributed to the Pythagoreans around 500 BCE—shows why choosing the right starting invariant
                matters so much. Because every fraction can be reduced to lowest terms (for example,{' '}
                <span className="mono">6/10</span> reduces by <span className="mono">gcd(6,10) = 2</span> to{' '}
                <span className="mono">3/5</span>), assuming <MathFormula tex="\sqrt{2} = a/b" /> with{' '}
                <MathFormula tex="\gcd(a, b) = 1" /> loses zero generality—yet hands you a sharp weapon to break!
              </p>
              <p>
                Watch what happens if you forget to assume lowest terms: you would still prove both{' '}
                <MathFormula tex="a" /> and <MathFormula tex="b" /> are even, so you could divide by 2 and repeat
                forever, producing an infinite descending chain of positive integers{' '}
                <MathFormula tex="b &gt; b/2 &gt; b/4 &gt; \dots &gt; 0" />. That infinite descent contradicts the
                Well-Ordering Principle (WOP), which we will formalize in Section 2.2.1.
              </p>
              <Callout kind="invariant" title="IEEE 754 Floating-Point Reality Check">
                Because <MathFormula tex="\sqrt{2} \notin \mathbb{Q}" />, no finite binary floating-point number (whose
                value is always a dyadic rational <MathFormula tex="m / 2^e \in \mathbb{Q}" />) can store{' '}
                <MathFormula tex="\sqrt{2}" /> exactly—in Python, <code>math.sqrt(2) ** 2</code> evaluates to{' '}
                <code>2.0000000000000004</code>!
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
              <div style={{ minWidth: 0 }}>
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
              </div>
              <Fragment index={1} focusMode="highlight">
                <div
                  className="panel-box"
                  style={{ borderColor: 'var(--warn-border)', display: 'flex', flexDirection: 'column', gap: '0.6rem', minWidth: 0 }}
                >
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    Classic Trap: N Itself Need NOT Be Prime!
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Sometimes <MathFormula tex="N" /> is prime (e.g., <span className="mono">2·3 + 1 = 7</span>), and
                    sometimes it isn’t! Check the first 6 primes:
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
                Euclid’s <em>Elements</em> (Book IX, Proposition 20, written around 300 BCE) is widely considered one of
                the cleanest proofs ever recorded. Interestingly, Euclid originally framed it constructively without
                ever talking about “all primes at once”: hand him <em>any</em> finite bag of primes, and he hands back
                one prime missing from your bag. Framing the same construction as a proof by contradiction makes the
                logical punchline even snappier: if your finite list claimed to contain every prime, finding a missing
                prime <MathFormula tex="q \notin \mathcal{P}" /> instantly yields <MathFormula tex="\bot" />.
              </p>
              <p>
                Look closely at the modular arithmetic in Step 4: dividing <MathFormula tex="N" /> by any{' '}
                <MathFormula tex="p_i" /> in the product leaves quotient{' '}
                <MathFormula tex="\prod_{j \neq i} p_j" /> and remainder <MathFormula tex="1" />. Since{' '}
                <MathFormula tex="p_i \ge 2" />, remainder <MathFormula tex="1" /> means{' '}
                <MathFormula tex="p_i" /> can never divide <MathFormula tex="N" /> evenly. And notice the tiny forward
                dependency in Step 3: why does every integer <MathFormula tex="N &gt; 1" /> have at least one prime
                factor? We will prove that cleanly with <strong>Strong Induction</strong> in Section 2.2.1!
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
                Notice the striking family resemblance between Euclid’s prime proof and Alan Turing’s 1936 Halting
                Problem proof! Euclid takes any finite list of primes and builds a prime guaranteed not to be on the
                list; Turing takes a hypothetical table of <em>every</em> program’s behavior—row{' '}
                <code>i</code> is program <code>pᵢ</code>, column <code>j</code> is input <code>pⱼ</code>—and walks
                down the diagonal <code>halts(pᵢ, pᵢ)</code>, deliberately doing the opposite action on every diagonal
                entry. That guarantees the new program <code>paradox</code> disagrees with every row in the table,
                including its own!
              </p>
              <p>
                This self-referential trick is called <strong>diagonalization</strong> (originally invented by Georg
                Cantor in set theory, which we explore in Chapter 3). In everyday proof writing, recognize the pattern
                whenever someone asks you to prove something is <em>impossible</em>: assume the forbidden algorithm or
                data structure exists, and feed it an adversarial input crafted specifically to break its own promise.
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
                  label: 'Yes—Euclid’s proof requires p₁⋯pₖ + 1 itself to be prime',
                  detail: 'Composites like 30,031 require restarting the list without 13.',
                },
                {
                  id: 'b',
                  label: 'Yes—since 59 divides N, 59 must also divide 2·3·5·7·11·13',
                  detail: 'Every divisor of N + 1 shares a factor with N.',
                },
                {
                  id: 'c',
                  label: 'No—because 30,031 is odd, √30031 must be irrational instead',
                  detail: 'Euclid’s proof relies on irrationality of square roots.',
                },
                {
                  id: 'd',
                  label: 'No—N has prime factor q = 59 ∉ {2..13} since N mod pᵢ = 1',
                  detail: 'Every integer > 1 has a prime divisor; 59 and 509 are missing from {2..13}, contradicting completeness of that list.',
                },
              ]}
              correctId="d"
              explanation="Euclid's proof NEVER claims N = p₁⋯pₖ + 1 is prime! It only uses the fact that every integer N > 1 has at least one prime factor q. Here q = 59 (or 509) divides 30,031, and since 30,031 ≡ 1 (mod pᵢ) for all pᵢ ∈ {2, 3, 5, 7, 11, 13}, q cannot be in the assumed finite list—contradicting that the list contained all primes."
            />
          ),
          notes: (
            <>
              <p>
                This misconception trips up almost everyone the first time they read Euclid’s proof, so testing{' '}
                <span className="mono">30,031</span> is well worth remembering! Whether{' '}
                <MathFormula tex="N = p_1 \cdots p_k + 1" /> happens to be prime (like{' '}
                <MathFormula tex="2\cdot 3 + 1 = 7" />) or composite (like{' '}
                <MathFormula tex="30{,}031 = 59 \times 509" />), every prime factor dividing <MathFormula tex="N" />{' '}
                must leave remainder <MathFormula tex="0" />—whereas every prime in the list leaves remainder{' '}
                <MathFormula tex="1" />. That mismatch alone guarantees a brand-new prime exists outside the list!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
