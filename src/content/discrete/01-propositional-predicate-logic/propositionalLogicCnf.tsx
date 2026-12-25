import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';

function BooleanConnectivesSvg() {
  const rows = [
    { p: 'T', q: 'T', and: 'T', or: 'T', xor: 'F', imp: 'T', iff: 'T' },
    { p: 'T', q: 'F', and: 'F', or: 'T', xor: 'T', imp: 'F', iff: 'F' },
    { p: 'F', q: 'T', and: 'F', or: 'T', xor: 'T', imp: 'T', iff: 'F' },
    { p: 'F', q: 'F', and: 'F', or: 'F', xor: 'F', imp: 'T', iff: 'T' },
  ];

  const cols = [
    { label: 'P', x: 58 },
    { label: 'Q', x: 118 },
    { label: 'P ∧ Q (AND)', x: 222 },
    { label: 'P ∨ Q (OR)', x: 350 },
    { label: 'P ⊕ Q (XOR)', x: 482 },
    { label: 'P → Q (IMP)', x: 618 },
    { label: 'P ↔ Q (IFF)', x: 746 },
  ];

  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Complete truth table for Boolean connectives AND, OR, Exclusive OR (XOR), Material Implication, and Biconditional If and Only If (IFF)"
    >
      <rect x="12" y="10" width="796" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="33" fontSize="12" fontWeight="700" fill="var(--text)">
        Truth Table of Core Boolean Connectives (XOR = Exclusive OR, IFF = If and Only If)
      </text>

      {/* Header bar */}
      <rect x="24" y="45" width="772" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      {cols.map((c) => (
        <text
          key={c.label}
          x={c.x}
          y="63"
          textAnchor="middle"
          fontSize="10.5"
          fontWeight="700"
          fontFamily="var(--font-mono)"
          fill="var(--text)"
        >
          {c.label}
        </text>
      ))}

      {/* Rows */}
      {rows.map((r, idx) => {
        const y = 80 + idx * 30;
        const vals = [r.p, r.q, r.and, r.or, r.xor, r.imp, r.iff];
        return (
          <g key={`row-${idx}`}>
            <rect
              x="24"
              y={y}
              width="772"
              height="26"
              rx="5"
              fill={idx === 1 ? 'var(--danger-soft)' : idx >= 2 ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
              stroke={idx === 1 ? 'var(--danger-border)' : 'var(--border)'}
            />
            {vals.map((val, cIdx) => {
              const isImpFalse = idx === 1 && cIdx === 5;
              const isVacuous = idx >= 2 && cIdx === 5;
              const color = isImpFalse
                ? 'var(--danger)'
                : isVacuous
                ? 'var(--ok)'
                : val === 'T'
                ? 'var(--accent)'
                : 'var(--text-muted)';
              return (
                <text
                  key={`c-${idx}-${cIdx}`}
                  x={cols[cIdx].x}
                  y={y + 17}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill={color}
                >
                  {val}
                </text>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}

function ImplicationSquareSvg() {
  return (
    <svg
      viewBox="0 0 820 208"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Equivalence comparison showing P implies Q is logically equivalent to its contrapositive not-Q implies not-P, while the converse Q implies P and inverse not-P implies not-Q are not equivalent"
    >
      <rect x="12" y="10" width="386" height="188" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="205" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        EQUIVALENT PAIR (Same Truth Table)
      </text>

      <rect x="28" y="48" width="354" height="58" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="205" y="71" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Original: P → Q   (≡ ¬P ∨ Q)
      </text>
      <text x="205" y="92" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        "If pointer is null (P), handler returns Err (Q)"
      </text>

      <rect x="28" y="122" width="354" height="58" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="205" y="145" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Contrapositive: ¬Q → ¬P
      </text>
      <text x="205" y="166" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        "If handler did NOT return Err (¬Q), pointer is non-null (¬P)"
      </text>

      <rect x="422" y="10" width="386" height="188" rx="10" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.7" />
      <text x="615" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--warn)">
        NON-EQUIVALENT FALLACIES (Converse / Inverse)
      </text>

      <rect x="438" y="48" width="354" height="58" rx="8" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="615" y="71" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Converse: Q → P   (≢ P → Q)
      </text>
      <text x="615" y="92" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        Fails when P=F, Q=T (e.g., returned Err due to timeout!)
      </text>

      <rect x="438" y="122" width="354" height="58" rx="8" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="615" y="145" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Inverse: ¬P → ¬Q   (≡ Converse)
      </text>
      <text x="615" y="166" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        Non-null pointer does NOT prevent other Err paths
      </text>
    </svg>
  );
}

function CnfVsDnfSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Conjunctive Normal Form (CNF, AND of OR clauses) and Disjunctive Normal Form (DNF, OR of AND minterms)"
    >
      {/* Left: CNF */}
      <rect x="12" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="205" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
        Conjunctive Normal Form (CNF): AND of ORs
      </text>
      <rect x="30" y="48" width="350" height="44" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="205" y="75" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        (x₁ ∨ ¬x₂)  ∧  (x₂ ∨ x₃)  ∧  (¬x₁ ∨ ¬x₃)
      </text>
      <rect x="30" y="106" width="166" height="72" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="113" y="128" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        SAT Check: NP-Complete
      </text>
      <text x="113" y="146" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Must pick 1 literal per
      </text>
      <text x="113" y="161" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        clause without clash
      </text>
      <rect x="214" y="106" width="166" height="72" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="297" y="128" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Validity Check: O(N)
      </text>
      <text x="297" y="146" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Valid iff every clause
      </text>
      <text x="297" y="161" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        contains both xᵢ and ¬xᵢ
      </text>

      {/* Right: DNF */}
      <rect x="422" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.7" />
      <text x="615" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--teal)">
        Disjunctive Normal Form (DNF): OR of ANDs
      </text>
      <rect x="440" y="48" width="350" height="44" rx="7" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="615" y="75" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        (x₁ ∧ ¬x₂)  ∨  (x₂ ∧ x₃)  ∨  (¬x₁ ∧ ¬x₃)
      </text>
      <rect x="440" y="106" width="166" height="72" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="523" y="128" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        SAT Check: O(N)
      </text>
      <text x="523" y="146" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        SAT iff at least 1 term
      </text>
      <text x="523" y="161" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        lacks (xᵢ ∧ ¬xᵢ)
      </text>
      <rect x="624" y="106" width="166" height="72" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="707" y="128" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        Validity Check: coNP-hard
      </text>
      <text x="707" y="146" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Negating a DNF gives CNF;
      </text>
      <text x="707" y="161" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        tautology is UNSAT(¬φ)
      </text>
    </svg>
  );
}

function TseitinDagSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Tseitin transformation introducing auxiliary gate variables g1, g2, g3 on an Abstract Syntax Tree (AST) to produce linear-size equisatisfiable 3-CNF clauses"
    >
      <defs>
        <marker id="ts-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="12" y="10" width="796" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="33" fontSize="12" fontWeight="700" fill="var(--text)">
        Tseitin Encoding of (x₁ ∧ x₂) ∨ (x₃ ∧ x₄): Linear O(|φ|) 3-CNF via Gate Variables
      </text>

      {/* Left: AST / Circuit DAG */}
      <rect x="28" y="52" width="66" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="61" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">x₁</text>
      <rect x="28" y="96" width="66" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="61" y="116" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">x₂</text>

      <rect x="28" y="140" width="66" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="61" y="160" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">x₃</text>
      <rect x="28" y="180" width="66" height="30" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="61" y="199" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">x₄</text>

      {/* Gate g1 and g2 */}
      <line x1="94" y1="68" x2="146" y2="86" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#ts-arr)" />
      <line x1="94" y1="112" x2="146" y2="94" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#ts-arr)" />
      <rect x="152" y="68" width="96" height="44" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="200" y="87" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">g₁ ↔ x₁∧x₂</text>
      <text x="200" y="103" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">3 clauses</text>

      <line x1="94" y1="156" x2="146" y2="172" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#ts-arr)" />
      <line x1="94" y1="194" x2="146" y2="178" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#ts-arr)" />
      <rect x="152" y="152" width="96" height="44" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="200" y="171" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">g₂ ↔ x₃∧x₄</text>
      <text x="200" y="187" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">3 clauses</text>

      {/* Root gate g3 */}
      <line x1="248" y1="90" x2="294" y2="126" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#ts-arr)" />
      <line x1="248" y1="174" x2="294" y2="138" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#ts-arr)" />
      <rect x="300" y="106" width="102" height="52" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="351" y="128" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">g₃ ↔ g₁∨g₂</text>
      <text x="351" y="146" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">assert (g₃)</text>

      {/* Right: Resulting Clauses */}
      <rect x="424" y="48" width="368" height="156" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="440" y="69" fontSize="11" fontWeight="700" fill="var(--text)">
        Total Clauses: 3 + 3 + 3 + 1 = 10 Linear Clauses
      </text>
      <text x="440" y="92" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent)">
        g₁: (¬x₁∨¬x₂∨g₁) ∧ (x₁∨¬g₁) ∧ (x₂∨¬g₁)
      </text>
      <text x="440" y="114" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent)">
        g₂: (¬x₃∨¬x₄∨g₂) ∧ (x₃∨¬g₂) ∧ (x₄∨¬g₂)
      </text>
      <text x="440" y="136" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">
        g₃: (g₁∨g₂∨¬g₃) ∧ (¬g₁∨g₃) ∧ (¬g₂∨g₃) ∧ (g₃)
      </text>
      <rect x="440" y="152" width="336" height="40" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="608" y="169" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        Equisatisfiable (NOT Logically Equivalent!):
      </text>
      <text x="608" y="184" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        k-level DNF/CNF distribution takes 2^(n/2) clauses; Tseitin takes O(n)
      </text>
    </svg>
  );
}

export const propositionalLogicCnfTopic: Topic = {
  id: 'propositional-logic-normal-forms',
  number: '1.1',
  title: 'Propositional Logic, Equivalence Laws & Normal Forms',
  summary:
    'Master Boolean connectives, implication and contrapositive reasoning, De Morgan and distributive equivalence laws, Conjunctive and Disjunctive Normal Forms (CNF/DNF), Tseitin equisatisfiable compilation, and unit-propagation SAT intuition.',
  status: 'ready',
  sections: [
    {
      id: 'connectives-and-logical-equivalence',
      number: '1.1.1',
      title: 'Boolean Connectives, Implication & Logical Equivalences',
      depth: 'concept',
      summary:
        'Define atomic propositions, truth-table semantics for negation, conjunction, disjunction, Exclusive OR (XOR), implication, and If and Only If (IFF), and derive algebraic equivalences including De Morgan’s Laws and the contrapositive.',
      prerequisites: [],
      terms: [
        'Proposition',
        'Material Implication',
        'Vacuous Truth',
        'Contrapositive',
        'De Morgan’s Laws',
        'Tautology & Contradiction',
      ],
      slides: [
        {
          id: 'propositions-connectives-truth',
          title: 'Propositions, Truth Tables & Boolean Connectives',
          subtitle: 'Building exact truth functions from NOT, AND, OR, Exclusive OR (XOR), Implication, and If and Only If (IFF)',
          tag: 'Concept · Truth Semantics',
          fragments: 2,
          takeaway:
            'Every propositional formula defines a deterministic function {T, F}^n → {T, F}; material implication P → Q is False ONLY when hypothesis P is True and conclusion Q is False.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <BooleanConnectivesSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Material Implication &amp; Vacuous Truth</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Think of <MathFormula tex="P \to Q" /> as a contract: "If precondition <code>P</code> holds,
                      postcondition <code>Q</code> must hold." When <code>P = F</code>, the precondition was never
                      triggered, so the contract is <strong>vacuously True</strong>—never violated!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Inclusive OR (∨) vs. Exclusive OR (XOR, ⊕)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In logic and programming, <code>P ∨ Q</code> is <strong>inclusive</strong> (True when both{' '}
                      <code>P</code> and <code>Q</code> are True), whereas <strong>Exclusive OR (XOR)</strong>{' '}
                      <code>P ⊕ Q</code> is True iff <code>P ≠ Q</code> (parity / bitwise difference).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A <strong>proposition</strong> is a declarative statement with an unambiguous truth value{' '}
                <MathFormula tex="\{\text{True}, \text{False}\}" />. Compound formulas combine atomic propositions
                using Boolean connectives whose precedence (highest to lowest) is{' '}
                <MathFormula tex="\neg,\; \land,\; \lor,\; \to,\; \leftrightarrow" />.
              </p>
              <ul>
                <li>
                  <strong>If and Only If (IFF, <MathFormula tex="P \leftrightarrow Q" />):</strong> Equivalent to{' '}
                  <MathFormula tex="(P \to Q) \land (Q \to P)" />; True precisely when <MathFormula tex="P" /> and{' '}
                  <MathFormula tex="Q" /> share the same truth value.
                </li>
                <li>
                  <strong>Implication is NOT causation:</strong> <MathFormula tex="P \to Q" /> asserts only that{' '}
                  <MathFormula tex="(P = \text{T}, Q = \text{F})" /> never happens. Hence{' '}
                  <MathFormula tex="\text{False} \to Q" /> is always True (<em>ex falso quodlibet</em>).
                </li>
              </ul>
              <Callout kind="pitfall" title="Short-Circuiting vs. Pure Truth Tables">
                In C/Rust/Python, <code>P &amp;&amp; Q</code> skips evaluating <code>Q</code> when <code>P</code> is
                false (guarded dereference), whereas mathematical conjunction <MathFormula tex="P \land Q" /> is
                commutative (<MathFormula tex="P \land Q \equiv Q \land P" />) because every atom already has a total
                truth value.
              </Callout>
            </>
          ),
          terms: ['Proposition', 'Material Implication', 'Vacuous Truth'],
        },
        {
          id: 'implication-contrapositive-converse',
          title: 'Implication, Contrapositive, Converse & Inverse',
          subtitle: 'Why flipping an implication breaks correctness—while negating and reversing it preserves truth',
          tag: 'Concept · Equivalence Pitfalls',
          fragments: 2,
          takeaway:
            'P → Q is always logically equivalent to ¬P ∨ Q and to its contrapositive ¬Q → ¬P; it is NEVER equivalent to its converse Q → P.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ImplicationSquareSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Necessary vs. Sufficient Conditions</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In <MathFormula tex="P \to Q" />, <code>P</code> is <strong>sufficient</strong> for{' '}
                      <code>Q</code> (having <code>P</code> guarantees <code>Q</code>), while <code>Q</code> is{' '}
                      <strong>necessary</strong> for <code>P</code> (without <code>Q</code>, <code>P</code> is
                      impossible by contrapositive <MathFormula tex="\neg Q \to \neg P" />).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Negating an Implication Correctly
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Since <MathFormula tex="P \to Q \equiv \neg P \lor Q" />, De Morgan gives{' '}
                      <MathFormula tex="\neg(P \to Q) \equiv P \land \neg Q" />. The negation of an implication is a{' '}
                      <strong>counterexample conjunction</strong> (hypothesis holds AND conclusion fails), NOT another
                      implication!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Confusing an implication with its converse is one of the most frequent bugs in system specifications
                and unit tests ("All passing tests mean zero bugs" assumes <code>NoBugs → TestsPass</code> equals{' '}
                <code>TestsPass → NoBugs</code>).
              </p>
              <ul>
                <li>
                  <strong>Only If = Implication (<MathFormula tex="P \text{ only if } Q" />):</strong> Means{' '}
                  <MathFormula tex="P \to Q" /> (because if <MathFormula tex="Q" /> fails, <MathFormula tex="P" />{' '}
                  cannot hold).
                </li>
                <li>
                  <strong>If = Reverse Implication (<MathFormula tex="P \text{ if } Q" />):</strong> Means{' '}
                  <MathFormula tex="Q \to P" />.
                </li>
              </ul>
              <Callout kind="invariant" title="Contrapositive Proof Engine">
                Whenever proving <MathFormula tex="P \to Q" /> directly feels messy (for instance,{' '}
                <MathFormula tex="n^2 \text{ even} \to n \text{ even}" />), switch to the contrapositive{' '}
                <MathFormula tex="\neg Q \to \neg P" /> (<MathFormula tex="n \text{ odd} \to n^2 \text{ odd}" />)—they
                have identical truth tables!
              </Callout>
            </>
          ),
          terms: ['Contrapositive'],
        },
        {
          id: 'equivalence-laws-de-morgan',
          title: 'Logical Equivalence Laws: De Morgan, Distributive & Absorption',
          subtitle: 'Simplifying complex Boolean guards algebraically without enumerating 2^n truth-table rows',
          tag: 'Concept · Boolean Algebra',
          fragments: 0,
          takeaway:
            'Two formulas φ ≡ ψ are logically equivalent iff φ ↔ ψ is a tautology; De Morgan flips ∧/∨ across negation while Distributive Laws factor or expand expressions.',
          visual: (
            <Derivation
              title="Algebraic Simplification of Guard ¬((A ∧ B) ∨ (¬A ∧ B))"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Start with negated branch guard',
                  tex: '\\neg\\big((A \\land B) \\lor (\\neg A \\land B)\\big)',
                  note: 'Suppose an access-control rule denies requests matching (A ∧ B) or (¬A ∧ B). Let us simplify it.',
                },
                {
                  label: 'Factor common B via Distributive Law',
                  tex: '\\equiv \\neg\\big((A \\lor \\neg A) \\land B\\big)',
                  note: 'Apply (X ∧ Z) ∨ (Y ∧ Z) ≡ (X ∨ Y) ∧ Z inside the parentheses.',
                },
                {
                  label: 'Apply Complement Law (Law of Excluded Middle)',
                  tex: '\\equiv \\neg(\\text{True} \\land B)',
                  note: 'A ∨ ¬A is a tautology (always True) regardless of A.',
                },
                {
                  label: 'Apply Identity Law',
                  tex: '\\equiv \\neg B',
                  note: 'True ∧ B ≡ B, leaving ¬B. Alternatively, De Morgan on line 1 gives (¬A ∨ ¬B) ∧ (A ∨ ¬B) ≡ ¬B ∨ (¬A ∧ A) ≡ ¬B.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Truth tables take <MathFormula tex="O(2^n)" /> rows and become unusable past ~10 variables. Logical
                equivalence laws let compilers, database query optimizers, and verification tools rewrite formulas in
                place:
              </p>
              <ul>
                <li>
                  <strong>De Morgan’s Laws:</strong>{' '}
                  <MathFormula tex="\neg(P \land Q) \equiv \neg P \lor \neg Q" /> and{' '}
                  <MathFormula tex="\neg(P \lor Q) \equiv \neg P \land \neg Q" />.
                </li>
                <li>
                  <strong>Both Distributive Laws Hold (Unlike Arithmetic!):</strong>{' '}
                  <MathFormula tex="P \land (Q \lor R) \equiv (P \land Q) \lor (P \land R)" /> AND{' '}
                  <MathFormula tex="P \lor (Q \land R) \equiv (P \lor Q) \land (P \lor R)" />. (In integer arithmetic,
                  addition does NOT distribute over multiplication!)
                </li>
                <li>
                  <strong>Absorption Laws:</strong> <MathFormula tex="P \lor (P \land Q) \equiv P" /> and{' '}
                  <MathFormula tex="P \land (P \lor Q) \equiv P" /> (crucial for pruning redundant clauses).
                </li>
                <li>
                  <strong>Tautology vs. Contradiction:</strong> A formula is a <strong>tautology</strong> (valid) if
                  True under every assignment, a <strong>contradiction</strong> if False under every assignment, and{' '}
                  <strong>satisfiable</strong> if True under at least one assignment.
                </li>
              </ul>
            </>
          ),
          terms: ['De Morgan’s Laws', 'Tautology & Contradiction'],
          references: [
            {
              label: 'An Investigation of the Laws of Thought',
              authors: 'Boole, G.',
              venue: 'Walton and Maberly, London',
              year: 1854,
            },
            {
              label: 'A Symbolic Analysis of Relay and Switching Circuits',
              authors: 'Shannon, C. E.',
              venue: 'Transactions of the American Institute of Electrical Engineers, 57(12), pp. 713–723',
              year: 1938,
            },
          ],
        },
        {
          id: 'check-connectives-equivalence',
          title: 'Diagnostic Check: Implication, Negation & De Morgan',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.1.1',
          takeaway:
            'Negating a conditional rule ¬(P → (Q ∧ R)) yields a counterexample witness P ∧ (¬Q ∨ ¬R) where the premise holds and at least one postcondition fails.',
          visual: (
            <CheckQuestion
              scenario="A specification invariant states: 'If a request is authenticated (P), then it passes rate-limit checks (Q) AND writes an audit log (R)', formalized as P → (Q ∧ R)."
              prompt="Which formula is logically equivalent to the VIOLATION (negation) ¬(P → (Q ∧ R))?"
              options={[
                {
                  id: 'a',
                  label: '¬P → (¬Q ∨ ¬R)',
                  detail: 'Inverts both sides into another implication.',
                },
                {
                  id: 'b',
                  label: 'P ∧ (¬Q ∨ ¬R)',
                  detail: 'Request is authenticated, yet either rate-limit OR audit log failed.',
                },
                {
                  id: 'c',
                  label: 'P ∧ ¬Q ∧ ¬R',
                  detail: 'Requires both rate-limit and audit log to fail simultaneously.',
                },
                {
                  id: 'd',
                  label: '(¬Q ∧ ¬R) → ¬P',
                  detail: 'Rewrites the original invariant rather than its negation.',
                },
              ]}
              correctId="b"
              explanation="First rewrite P → (Q ∧ R) as ¬P ∨ (Q ∧ R). Applying De Morgan twice gives ¬(¬P ∨ (Q ∧ R)) ≡ P ∧ ¬(Q ∧ R) ≡ P ∧ (¬Q ∨ ¬R). A violation requires the hypothesis P to be True and at least one of Q or R to be False (not necessarily both)."
            />
          ),
          notes: (
            <>
              <p>
                Option A is a classic mistake: negating an implication does NOT produce another implication (an
                implication is True whenever its left side is False, whereas the negation of{' '}
                <MathFormula tex="P \to X" /> must be False whenever <MathFormula tex="P" /> is False!). Option C
                forgets that De Morgan turns <MathFormula tex="\neg(Q \land R)" /> into a disjunction{' '}
                <MathFormula tex="\neg Q \lor \neg R" />.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'cnf-dnf-tseitin-and-sat',
      number: '1.1.2',
      title: 'CNF, DNF, Tseitin Transformation & SAT Intuition',
      depth: 'mechanism',
      summary:
        'Convert arbitrary formulas into Conjunctive Normal Form (CNF) and Disjunctive Normal Form (DNF), diagnose the 2^n distributive blowup, eliminate it via Tseitin gate variables in O(|φ|) space, and trace Boolean Satisfiability (SAT) via unit propagation.',
      prerequisites: ['Section 1.1.1 (Boolean Connectives & Equivalence Laws)'],
      terms: [
        'Conjunctive Normal Form (CNF)',
        'Disjunctive Normal Form (DNF)',
        'Equisatisfiability',
        'Tseitin Transformation',
        'Boolean Satisfiability (SAT)',
        'Unit Propagation',
      ],
      slides: [
        {
          id: 'cnf-vs-dnf-canonical-forms',
          title: 'Conjunctive & Disjunctive Normal Forms (CNF vs. DNF)',
          subtitle: 'Standardizing arbitrary Boolean formulas into two-level canonical structures for Boolean Satisfiability (SAT)',
          tag: 'Mechanism · Normal Forms',
          fragments: 2,
          takeaway:
            'Every propositional formula has equivalent CNF (AND of OR-clauses) and DNF (OR of AND-terms); DNF makes SAT trivial (O(N)) while CNF powers modern SAT solvers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CnfVsDnfSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why SAT Solvers Standardize on CNF</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In <strong>Conjunctive Normal Form (CNF)</strong>, every clause is an independent constraint
                      that MUST hold. Assigning one variable immediately falsifies literals across clauses, triggering
                      cascading deductions (unit propagation) and compact learned conflict clauses.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Complexity Symmetry: NP vs. coNP
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Testing satisfiability of <strong>Disjunctive Normal Form (DNF)</strong> is linear{' '}
                      <MathFormula tex="O(N)" />—just check if any single term lacks <MathFormula tex="x \land \neg x" />.
                      Testing <strong>Boolean Satisfiability (SAT)</strong> on CNF is{' '}
                      <strong>NP-complete</strong> (Nondeterministic Polynomial time; Cook 1971), while testing{' '}
                      <em>validity</em> of DNF is <strong>coNP-hard</strong>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A <strong>literal</strong> is either an atom <MathFormula tex="x" /> or its negation{' '}
                <MathFormula tex="\neg x" />. A <strong>clause</strong> is a disjunction of literals{' '}
                <MathFormula tex="(l_1 \lor l_2 \lor \dots \lor l_k)" />; a <strong>conjunction of clauses</strong> is
                CNF.
              </p>
              <p>
                Notice the exact duality: if you could convert an arbitrary CNF formula to DNF in polynomial time
                without blowing up formula size, you could solve SAT in polynomial time—implying{' '}
                <MathFormula tex="\text{P} = \text{NP}" />! That explains why naive CNF ↔ DNF conversion can explode
                exponentially.
              </p>
            </>
          ),
          terms: [
            'Conjunctive Normal Form (CNF)',
            'Disjunctive Normal Form (DNF)',
            'Boolean Satisfiability (SAT)',
          ],
          references: [
            {
              label: 'The Complexity of Theorem-Proving Procedures',
              authors: 'Cook, S. A.',
              venue: 'Proceedings of the 3rd Annual ACM Symposium on Theory of Computing (STOC), pp. 151–158',
              year: 1971,
            },
          ],
        },
        {
          id: 'exponential-blowup-and-tseitin',
          title: 'Exponential Blowup vs. Tseitin Transformation',
          subtitle: 'Trading strict logical equivalence for O(|φ|) linear-size equisatisfiable 3-CNF on the Abstract Syntax Tree (AST)',
          tag: 'Mechanism · Circuit Compilation',
          fragments: 2,
          takeaway:
            'Naive distribution of ∧ over ∨ can yield 2^n clauses; Tseitin adds one auxiliary variable per AST gate to emit ≤ 3 clauses per gate while preserving satisfiability.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <TseitinDagSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Why Naive Distribution Explodes
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Consider <MathFormula tex="(a_1 \land b_1) \lor (a_2 \land b_2) \lor \dots \lor (a_n \land b_n)" />.
                      Repeatedly applying <MathFormula tex="X \lor (Y \land Z) \equiv (X \lor Y) \land (X \lor Z)" />{' '}
                      generates <MathFormula tex="2^n" /> clauses (for <MathFormula tex="n = 40" />, over{' '}
                      <MathFormula tex="10^{12}" /> clauses—instant out-of-memory crash!).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Equisatisfiability: What Tseitin Preserves
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Let <MathFormula tex="T(\varphi)" /> be the Tseitin 3-CNF (3-literal CNF).{' '}
                      <MathFormula tex="T(\varphi)" /> is <strong>equisatisfiable</strong> with{' '}
                      <MathFormula tex="\varphi" />: <MathFormula tex="\varphi" /> has a model <em>if and only if</em>{' '}
                      <MathFormula tex="T(\varphi)" /> has a model, and projecting onto original variables recovers a
                      valid model of <MathFormula tex="\varphi" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why is <MathFormula tex="T(\varphi)" /> <em>equisatisfiable</em> rather than{' '}
                <em>logically equivalent</em>? Because <MathFormula tex="T(\varphi)" /> introduces fresh auxiliary
                variables <MathFormula tex="g_1, g_2, \dots" /> for internal nodes of the{' '}
                <strong>Abstract Syntax Tree (AST)</strong> or <strong>Directed Acyclic Graph (DAG)</strong>. Strictly
                speaking, two formulas over different variable sets cannot be logically equivalent, and if you assign{' '}
                <MathFormula tex="g_1" /> a wrong value not matching <MathFormula tex="x_1 \land x_2" />,{' '}
                <MathFormula tex="T(\varphi)" /> evaluates to False even when <MathFormula tex="\varphi" /> is True.
              </p>
              <Callout kind="production" title="Plaisted–Greenbaum Polarity Optimization">
                Full Tseitin encodes <MathFormula tex="g \leftrightarrow (a \land b)" /> using both directions (3
                clauses). Modern hardware/SMT compilers apply <strong>Plaisted–Greenbaum</strong> optimization: if gate{' '}
                <MathFormula tex="g" /> appears only positively, you only need <MathFormula tex="g \to (a \land b)" />{' '}
                (2 clauses instead of 3), halving clause counts on deep circuits!
              </Callout>
            </>
          ),
          terms: ['Equisatisfiability', 'Tseitin Transformation'],
          references: [
            {
              label: 'On the Complexity of Derivation in Propositional Calculus',
              authors: 'Tseitin, G. S.',
              venue: 'Studies in Constructive Mathematics and Mathematical Logic, Part II, pp. 115–125',
              year: 1968,
            },
          ],
        },
        {
          id: 'tseitin-gate-encoding-derivation',
          title: 'Step-by-Step Tseitin Gate Clauses: Compiling g ↔ (a ∧ b)',
          subtitle: 'Deriving exact 3-CNF clauses from every Boolean operator in linear time',
          tag: 'Mechanism · Gate Derivation',
          fragments: 0,
          takeaway:
            'Every binary gate g ↔ (a op b) compiles to at most 4 clauses of width ≤ 3 by rewriting the biconditional into two implications and applying De Morgan + Distribution.',
          visual: (
            <Derivation
              title="Deriving Tseitin CNF Clauses for an AND Gate: g ↔ (a ∧ b)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Split biconditional into two implications',
                  tex: 'g \\leftrightarrow (a \\land b) \\;\\equiv\\; \\big(g \\to (a \\land b)\\big) \\land \\big((a \\land b) \\to g\\big)',
                  note: 'An auxiliary variable g equals (a ∧ b) iff both forward and backward implications hold.',
                },
                {
                  label: 'Eliminate material implication (X → Y ≡ ¬X ∨ Y)',
                  tex: '\\equiv \\big(\\neg g \\lor (a \\land b)\\big) \\land \\big(\\neg(a \\land b) \\lor g\\big)',
                  note: 'Prepare both halves for Conjunctive Normal Form.',
                },
                {
                  label: 'Distribute ¬g over ∧ and apply De Morgan on ¬(a ∧ b)',
                  tex: '\\equiv (\\neg g \\lor a) \\land (\\neg g \\lor b) \\land (\\neg a \\lor \\neg b \\lor g)',
                  note: 'Three compact clauses: if g=T then a=T and b=T; if a=T and b=T then g=T.',
                },
                {
                  label: 'Compare OR gate g ↔ (a ∨ b) & NOT gate g ↔ ¬a',
                  tex: '\\text{OR: } (\\neg a \\lor g)\\land(\\neg b \\lor g)\\land(a \\lor b \\lor \\neg g) \\qquad \\text{NOT: } (a \\lor g)\\land(\\neg a \\lor \\neg g)',
                  note: 'Every gate in a k-gate circuit adds at most 3–4 clauses (4 for XOR/IFF), guaranteeing O(|φ|) total 3-CNF size.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice what happens if you want to test whether a formula <MathFormula tex="\varphi" /> is a{' '}
                <strong>tautology</strong> using a SAT solver: negate the root gate instead of asserting it! Assert{' '}
                <MathFormula tex="(\neg g_{\text{root}})" /> alongside the Tseitin gate clauses{' '}
                <MathFormula tex="T_{\text{gates}}(\varphi)" />. If the solver returns <strong>UNSAT</strong>, no
                assignment makes <MathFormula tex="\varphi" /> False, so <MathFormula tex="\varphi" /> is valid!
              </p>
            </>
          ),
        },
        {
          id: 'sat-unit-propagation-dpll-intuition',
          title: 'SAT Intuition: Unit Propagation & DPLL Search',
          subtitle: 'How Davis–Putnam–Logemann–Loveland (DPLL) and Conflict-Driven Clause Learning (CDCL) prune 2^n search spaces',
          tag: 'Mechanism · Solver Engine',
          fragments: 0,
          takeaway:
            'Whenever all literals in a clause except one are False, Unit Propagation forces the remaining literal True immediately—turning exponential guesswork into deterministic constraint cascades.',
          visual: (
            <StateTrace
              title="DPLL Unit Propagation Trace on (x₁) ∧ (¬x₁ ∨ x₂) ∧ (¬x₂ ∨ x₃) ∧ (¬x₁ ∨ ¬x₃)"
              columns={['Variable / Clause', 'Current State', 'Solver Action']}
              steps={[
                {
                  label: 'Init Clauses',
                  summary: '4 CNF clauses loaded. C1 = (x₁) is immediately a unit clause (only 1 unassigned literal).',
                  state: {
                    'x₁ / x₂ / x₃': '? / ? / ?',
                    'C1: (x₁)': 'UNIT (forces x₁=T)',
                    'C2: (¬x₁ ∨ x₂)': 'OPEN (2 literals)',
                    'C3: (¬x₂ ∨ x₃)': 'OPEN (2 literals)',
                    'C4: (¬x₁ ∨ ¬x₃)': 'OPEN (2 literals)',
                  },
                },
                {
                  label: 'Propagate x₁ = T',
                  summary: 'C1 forces x₁ = T. Falsifying ¬x₁ turns C2 into unit (x₂) and C4 into unit (¬x₃)!',
                  state: {
                    'x₁ / x₂ / x₃': 'T / ? / ?',
                    'C1: (x₁)': 'SAT ✓',
                    'C2: (¬x₁ ∨ x₂)': 'UNIT → x₂ = T',
                    'C3: (¬x₂ ∨ x₃)': 'OPEN (2 literals)',
                    'C4: (¬x₁ ∨ ¬x₃)': 'UNIT → x₃ = F',
                  },
                },
                {
                  label: 'Propagate x₂ = T',
                  summary: 'C2 forces x₂ = T. Falsifying ¬x₂ turns C3 into unit (x₃), clashing with C4!',
                  state: {
                    'x₁ / x₂ / x₃': 'T / T / ?',
                    'C1: (x₁)': 'SAT ✓',
                    'C2: (¬x₁ ∨ x₂)': 'SAT ✓',
                    'C3: (¬x₂ ∨ x₃)': 'UNIT → x₃ = T',
                    'C4: (¬x₁ ∨ ¬x₃)': 'UNIT → x₃ = F',
                  },
                },
                {
                  label: 'Conflict! UNSAT',
                  summary: 'C3 forces x₃ = T while C4 has ¬x₁=F and ¬x₃=F → empty clause conflict at root level (0 guesses)!',
                  status: 'fault',
                  state: {
                    'x₁ / x₂ / x₃': 'T / T / T (clash)',
                    'C1: (x₁)': 'SAT ✓',
                    'C2: (¬x₁ ∨ x₂)': 'SAT ✓',
                    'C3: (¬x₂ ∨ x₃)': 'SAT ✓',
                    'C4: (¬x₁ ∨ ¬x₃)': 'CONFLICT ✗ (F ∨ F)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                The <strong>Davis–Putnam–Logemann–Loveland (DPLL, 1962)</strong> algorithm alternates two phases:
              </p>
              <ol>
                <li>
                  <strong>Deduction (Unit Propagation + Pure Literal Elimination):</strong> Repeatedly force any unit
                  clause’s single remaining literal to True. (A <em>pure literal</em> appears with only one polarity
                  across all unsatisfied clauses and can be safely set True.)
                </li>
                <li>
                  <strong>Decision (Branching) + Backtracking:</strong> Only when unit propagation reaches a fixed point
                  does DPLL pick an unassigned variable <MathFormula tex="x" /> and try <MathFormula tex="x = \text{T}" />{' '}
                  (backtracking to <MathFormula tex="x = \text{F}" /> on conflict).
                </li>
              </ol>
              <p>
                Modern <strong>Conflict-Driven Clause Learning (CDCL)</strong> solvers supercharge DPLL by analyzing the
                implication graph on each conflict, learning a new CNF clause that forbids the root cause of the dead
                end, and non-chronologically backjumping past irrelevant decisions.
              </p>
            </>
          ),
          terms: ['Unit Propagation'],
          references: [
            {
              label: 'A Machine Program for Theorem-Proving',
              authors: 'Davis, M., Logemann, G., & Loveland, D.',
              venue: 'Communications of the ACM, 5(7), pp. 394–397',
              year: 1962,
            },
          ],
        },
        {
          id: 'check-cnf-tseitin-sat',
          title: 'Diagnostic Check: CNF, Tseitin Transformation & Unit Propagation',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.1.2',
          takeaway:
            'Tseitin transformation avoids the 2^n distributive blowup by emitting O(|φ|) equisatisfiable 3-CNF clauses over auxiliary gate variables.',
          visual: (
            <CheckQuestion
              scenario="A hardware verification pipeline needs to check satisfiability of a 50-level nested circuit formula φ = (a₁ ∧ b₁) ∨ (a₂ ∧ b₂) ∨ ... ∨ (a₅₀ ∧ b₅₀) using a CNF SAT solver."
              prompt="Why does the compiler use Tseitin transformation rather than distributing ∨ over ∧ directly?"
              options={[
                {
                  id: 'a',
                  label: 'Direct distribution produces formulas that are not logically equivalent to φ',
                  detail: 'Distributivity changes the truth table whenever ∨ and ∧ alternate.',
                },
                {
                  id: 'b',
                  label: 'Tseitin converts CNF into DNF so satisfiability can be checked in O(1) time',
                  detail: 'DNF satisfiability is constant-time regardless of variable count.',
                },
                {
                  id: 'c',
                  label: 'Direct distribution drops unit clauses, whereas Tseitin eliminates all variables',
                  detail: 'Auxiliary gate variables replace every original input variable.',
                },
                {
                  id: 'd',
                  label: 'Direct distribution blows up to 2^50 clauses; Tseitin yields O(|φ|) equisatisfiable clauses',
                  detail: 'Introducing 1 auxiliary variable per gate bounds clause count linearly.',
                },
              ]}
              correctId="d"
              explanation="Direct distribution is logically equivalent, NOT wrong—but it explodes exponentially to 2^50 ≈ 1.1×10^15 clauses! Tseitin introduces one auxiliary variable per internal AST/circuit gate (e.g., gᵢ ↔ (aᵢ ∧ bᵢ)), producing O(|φ|) 3-CNF clauses that are equisatisfiable with φ."
            />
          ),
          notes: (
            <>
              <p>
                Remember the crisp distinction: direct distribution preserves <em>logical equivalence</em> at the cost of{' '}
                <MathFormula tex="2^n" /> exponential size; Tseitin preserves <em>equisatisfiability</em> in{' '}
                <MathFormula tex="O(|\varphi|)" /> linear size!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
