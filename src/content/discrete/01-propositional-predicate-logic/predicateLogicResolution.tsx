import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { LogicTruthSatLab } from './labs/LogicTruthSatLab';

function QuantifierDomainSvg() {
  const domain = [
    { label: 'd₁', pass: true, x: 64 },
    { label: 'd₂', pass: true, x: 146 },
    { label: 'd₃', pass: false, x: 228 },
    { label: 'd₄', pass: true, x: 310 },
  ];

  return (
    <svg
      viewBox="0 0 820 208"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Universal Quantifier for-all x P(x) requiring every domain element to satisfy P versus Existential Quantifier there-exists x P(x) requiring at least one witness"
    >
      {/* Left: Universal */}
      <rect x="12" y="10" width="386" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="205" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--danger)">
        Universal: ∀x ∈ D, P(x)  ≡  P(d₁) ∧ P(d₂) ∧ P(d₃) ∧ P(d₄)
      </text>
      <text x="205" y="52" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Generalized AND over Domain D (1 counterexample falsifies!)
      </text>

      {domain.map((el) => (
        <g key={`u-${el.label}`}>
          <rect
            x={el.x - 28}
            y="72"
            width="56"
            height="54"
            rx="8"
            fill={el.pass ? 'var(--ok-soft)' : 'var(--danger-soft)'}
            stroke={el.pass ? 'var(--ok)' : 'var(--danger)'}
            strokeWidth="1.6"
          />
          <text x={el.x} y="95" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {el.label}
          </text>
          <text x={el.x} y="114" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={el.pass ? 'var(--ok)' : 'var(--danger)'}>
            {el.pass ? 'P=T ✓' : 'P=F ✗'}
          </text>
        </g>
      ))}

      <rect x="30" y="142" width="350" height="42" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="205" y="160" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        Verdict: FALSE (d₃ is a counterexample!)
      </text>
      <text x="205" y="176" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Empty domain D = ∅ makes ∀x P(x) vacuously TRUE
      </text>

      {/* Right: Existential */}
      <rect x="422" y="10" width="386" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="615" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        Existential: ∃x ∈ D, P(x)  ≡  P(d₁) ∨ P(d₂) ∨ P(d₃) ∨ P(d₄)
      </text>
      <text x="615" y="52" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Generalized OR over Domain D (1 witness suffices!)
      </text>

      {domain.map((el) => (
        <g key={`e-${el.label}`}>
          <rect
            x={el.x + 410 - 28}
            y="72"
            width="56"
            height="54"
            rx="8"
            fill={el.pass ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
            stroke={el.pass ? 'var(--ok)' : 'var(--border-strong)'}
            strokeWidth="1.6"
          />
          <text x={el.x + 410} y="95" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {el.label}
          </text>
          <text x={el.x + 410} y="114" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={el.pass ? 'var(--ok)' : 'var(--text-muted)'}>
            {el.pass ? 'P=T ✓' : 'P=F'}
          </text>
        </g>
      ))}

      <rect x="440" y="142" width="350" height="42" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="615" y="160" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Verdict: TRUE (witness d₁ satisfies P(d₁)!)
      </text>
      <text x="615" y="176" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Empty domain D = ∅ makes ∃x P(x) FALSE (no witness)
      </text>
    </svg>
  );
}

function QuantifierAlternationSvg() {
  const xs = [-1, 0, 1];
  const ys = [0, 1, 2];

  return (
    <svg
      viewBox="0 0 820 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Game semantics matrix showing why for-all x there-exists y (y > x) over integers is True because y can depend on x, whereas there-exists y for-all x (y > x) is False"
    >
      {/* Left: ∀x ∃y (y > x) */}
      <rect x="12" y="10" width="386" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="205" y="33" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        ∀x ∈ ℤ, ∃y ∈ ℤ : (y &gt; x)  —  TRUE ✓
      </text>
      <text x="205" y="50" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        Adversary picks x FIRST; you reply with y = f(x) = x + 1
      </text>

      {[
        { x: 'x = −1', y: 'y = 0', ok: true },
        { x: 'x = 0', y: 'y = 1', ok: true },
        { x: 'x = 99', y: 'y = 100', ok: true },
      ].map((row, idx) => {
        const ry = 66 + idx * 36;
        return (
          <g key={`ae-${idx}`}>
            <rect x="30" y={ry} width="120" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
            <text x="90" y={ry + 18} textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
              {row.x}
            </text>
            <text x="172" y={ry + 18} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
              →
            </text>
            <rect x="194" y={ry} width="186" height="28" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
            <text x="287" y={ry + 18} textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
              pick {row.y}  (y &gt; x ✓)
            </text>
          </g>
        );
      })}

      <text x="205" y="196" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        Every row has at least one T cell (choice of y adapts to x)
      </text>

      {/* Right: ∃y ∀x (y > x) */}
      <rect x="422" y="10" width="386" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.7" />
      <text x="615" y="33" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--danger)">
        ∃y ∈ ℤ, ∀x ∈ ℤ : (y &gt; x)  —  FALSE ✗
      </text>
      <text x="615" y="50" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        You commit to ONE fixed y FIRST; adversary picks x = y (y ≯ y!)
      </text>

      {/* 3x3 grid snippet */}
      <text x="488" y="75" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        y \ x
      </text>
      {xs.map((xv, cIdx) => (
        <text key={`xh-${xv}`} x={556 + cIdx * 78} y="75" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
          x={xv}
        </text>
      ))}
      {ys.map((yv, rIdx) => {
        const gy = 84 + rIdx * 31;
        return (
          <g key={`yr-${yv}`}>
            <text x="488" y={gy + 19} textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              y={yv}
            </text>
            {xs.map((xv, cIdx) => {
              const holds = yv > xv;
              return (
                <g key={`cell-${yv}-${xv}`}>
                  <rect
                    x={522 + cIdx * 78}
                    y={gy}
                    width="68"
                    height="25"
                    rx="5"
                    fill={holds ? 'var(--ok-soft)' : 'var(--danger-soft)'}
                    stroke={holds ? 'var(--ok-border)' : 'var(--danger-border)'}
                  />
                  <text
                    x={556 + cIdx * 78}
                    y={gy + 16}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={holds ? 'var(--ok)' : 'var(--danger)'}
                  >
                    {holds ? 'T' : 'F'}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}

      <text x="615" y="196" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--danger)">
        No single column/row is ALL T (adversary picks x ≥ y)
      </text>
    </svg>
  );
}

function ResolutionTreeSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Propositional resolution refutation tree deriving the empty clause contradiction from clauses (p or q), (not-p or q), and (not-q)"
    >
      <defs>
        <marker id="res-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="res-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      <rect x="12" y="10" width="796" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="33" fontSize="12" fontWeight="700" fill="var(--text)">
        Resolution Refutation Tree: (A ∨ p) ∧ (B ∨ ¬p) ⊢ (A ∨ B) → Empty Clause □
      </text>

      {/* Leaf Clauses */}
      <rect x="34" y="48" width="136" height="36" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="102" y="70" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        C₁: (p ∨ q)
      </text>

      <rect x="234" y="48" width="144" height="36" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="306" y="70" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        C₂: (¬p ∨ q)
      </text>

      <rect x="444" y="48" width="130" height="36" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="509" y="70" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        C₃: (¬q)
      </text>

      {/* Step 1 Resolvent */}
      <line x1="102" y1="84" x2="176" y2="110" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#res-arr)" />
      <line x1="306" y1="84" x2="232" y2="110" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#res-arr)" />
      <rect x="132" y="114" width="144" height="36" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="204" y="136" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        R₁: (q)  [pivot p]
      </text>

      {/* Step 2 Empty Clause */}
      <line x1="276" y1="138" x2="320" y2="162" stroke="var(--danger)" strokeWidth="1.9" markerEnd="url(#res-arr-danger)" />
      <line x1="509" y1="84" x2="404" y2="162" stroke="var(--danger)" strokeWidth="1.9" markerEnd="url(#res-arr-danger)" />
      <rect x="278" y="164" width="176" height="38" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2" />
      <text x="366" y="187" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        □ (Empty Clause = ⊥)
      </text>

      {/* Right Explanation Box */}
      <rect x="602" y="48" width="190" height="154" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="616" y="70" fontSize="10.8" fontWeight="700" fill="var(--text)">
        Refutation Completeness
      </text>
      <text x="616" y="92" fontSize="9.8" fill="var(--text-secondary)">
        To prove KB ⊨ φ:
      </text>
      <text x="616" y="110" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        1. Negate goal: KB ∧ ¬φ
      </text>
      <text x="616" y="128" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        2. Convert to CNF
      </text>
      <text x="616" y="146" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        3. Derive □ ⇒ UNSAT!
      </text>
      <text x="616" y="172" fontSize="9.4" fill="var(--text-muted)">
        Here KB = (p∨q) ∧ (¬p∨q),
      </text>
      <text x="616" y="187" fontSize="9.4" fill="var(--text-muted)">
        goal φ = q, so ¬φ = ¬q.
      </text>
    </svg>
  );
}

const HORN_SAT_PYTHON = `from collections import deque

def solve_horn_sat(clauses: list[tuple[list[str], str | None]]) -> dict[str, bool] | None:
    """Each clause is (neg_body_atoms, pos_head_or_None).
    Represents: (a1 & a2 & ... & ak) -> head  (or -> False if head is None).
    Runs in O(total literals) time!
    """
    remaining = [len(body) for body, _ in clauses]
    watches: dict[str, list[int]] = {}
    queue: deque[str] = deque()
    assigned_true: dict[str, bool] = {}

    for idx, (body, head) in enumerate(clauses):
        for atom in body:
            watches.setdefault(atom, []).append(idx)
        if len(body) == 0:
            if head is None:
                return None  # Empty clause: UNSAT!
            if head not in assigned_true:
                assigned_true[head] = True
                queue.append(head)

    while queue:
        atom = queue.popleft()
        for c_idx in watches.get(atom, ()):
            remaining[c_idx] -= 1
            if remaining[c_idx] == 0:
                head = clauses[c_idx][1]
                if head is None:
                    return None  # Goal falsified: UNSAT!
                if head not in assigned_true:
                    assigned_true[head] = True
                    queue.append(head)

    return assigned_true  # Any unmentioned atom defaults to False`;

export const predicateLogicResolutionTopic: Topic = {
  id: 'predicate-logic-and-resolution',
  number: '1.2',
  title: 'First-Order Predicate Logic, Resolution & SAT Lab',
  summary:
    'Move from propositional atoms to First-Order Logic (FOL) quantifiers and alternation (∀∃ vs. ∃∀), apply Resolution refutation, contrast linear-time Horn-SAT and 2-SAT Strongly Connected Components (SCC) against 3-SAT, and trace SAT/Resolution interactively.',
  status: 'ready',
  sections: [
    {
      id: 'first-order-logic-and-quantifiers',
      number: '1.2.1',
      title: 'First-Order Predicate Logic, Quantifiers & Alternation',
      depth: 'mechanism',
      summary:
        'Extend propositional logic with domains of discourse, predicates, Universal (∀) and Existential (∃) quantifiers, quantifier alternation semantics (∀x ∃y vs. ∃y ∀x), and generalized De Morgan negation.',
      prerequisites: ['Topic 1.1 (Propositional Logic, Equivalences & CNF)'],
      terms: [
        'First-Order Logic (FOL)',
        'Predicate & Domain of Discourse',
        'Quantifier Alternation',
        'Bound vs. Free Variable',
        'Quantifier Negation',
      ],
      slides: [
        {
          id: 'predicates-domain-quantifiers',
          title: 'First-Order Logic (FOL): Predicates, Domains & Quantifiers',
          subtitle: 'Reasoning over infinite sets, relations, and parameterized program states without writing infinite conjunctions',
          tag: 'Mechanism · Predicate Logic',
          fragments: 2,
          takeaway:
            'First-Order Logic (FOL) pairs a Domain D with Predicates P(x) and Quantifiers ∀x (every element) and ∃x (at least one witness); free variables stay unquantified parameters.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <QuantifierDomainSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Predicates as Boolean Functions Over D</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A predicate <MathFormula tex="P : D \to \{\text{T}, \text{F}\}" /> maps domain values (integers,
                      threads, graph nodes) to truth values. Binary predicates like <MathFormula tex="\text{Less}(x, y)" />{' '}
                      express relations across pairs of variables.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Bound vs. Free Variables (Scope)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In <MathFormula tex="\forall x\,(x &lt; y)" />, variable <code>x</code> is <strong>bound</strong>{' '}
                      by <MathFormula tex="\forall x" /> (like a local loop variable) while <code>y</code> is{' '}
                      <strong>free</strong> (a parameter whose value changes the sentence’s truth!).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Propositional logic cannot say "every sorted array element satisfies{' '}
                <MathFormula tex="A[i] \le A[i+1]" />" for arbitrary array length <MathFormula tex="n" /> without
                writing a separate formula for every <MathFormula tex="n" />. <strong>First-Order Logic (FOL)</strong>{' '}
                solves this via domains, predicates, and quantifiers.
              </p>
              <Callout kind="invariant" title="Always Specify the Domain of Discourse">
                The exact same formula <MathFormula tex="\forall x\,\exists y\,(x \cdot y = 1)" /> is{' '}
                <strong>True</strong> over <MathFormula tex="\mathbb{R} \setminus \{0\}" />, <strong>False</strong> over{' '}
                <MathFormula tex="\mathbb{R}" /> (fails at <MathFormula tex="x = 0" />), and <strong>False</strong> over{' '}
                <MathFormula tex="\mathbb{Z}" /> (fails at <MathFormula tex="x = 2" />). A predicate statement has no
                truth value until its domain <MathFormula tex="D" /> is fixed!
              </Callout>
            </>
          ),
          terms: ['First-Order Logic (FOL)', 'Predicate & Domain of Discourse', 'Bound vs. Free Variable'],
        },
        {
          id: 'quantifier-alternation-order',
          title: 'Quantifier Alternation: Why ∀x ∃y ≠ ∃y ∀x',
          subtitle: 'Understanding Skolem dependency and two-player game semantics when quantifiers switch',
          tag: 'Mechanism · Alternation',
          fragments: 2,
          takeaway:
            'Same-type quantifiers commute (∀x∀y ≡ ∀y∀x), whereas mixed quantifiers NEVER commute: ∃y ∀x P(x, y) is strictly stronger and implies ∀x ∃y P(x, y), never the reverse.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <QuantifierAlternationSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. One-Way Implication Law</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="\exists y\,\forall x\,P(x,y) \;\models\; \forall x\,\exists y\,P(x,y)" /> always
                      holds: if a single magic witness <MathFormula tex="y_0" /> works for every <MathFormula tex="x" />,
                      then for any <MathFormula tex="x" /> you can just return <MathFormula tex="y_0" />. The converse
                      fails!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Real-World Example: Convergence &amp; Complexity
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Uniform vs. pointwise bounds—and in complexity theory, alternating <MathFormula tex="\forall / \exists" />{' '}
                      blocks defines the <strong>Polynomial Hierarchy</strong> (<MathFormula tex="\Sigma_k^P, \Pi_k^P" />
                      ) and Quantified Boolean Formulas (QBF)!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of quantifier alternation as a two-player game: the <strong>∀-player (Adversary)</strong> picks
                values trying to falsify <MathFormula tex="P" />, and the <strong>∃-player (Prover)</strong> picks
                witnesses trying to satisfy <MathFormula tex="P" />. Whoever moves <em>second</em> gets to inspect the
                first player’s move!
              </p>
              <ul>
                <li>
                  <MathFormula tex="\forall x\,\exists y\,P(x, y)" /> means ∃ chooses a <em>Skolem function</em>{' '}
                  <MathFormula tex="y = f(x)" /> that depends on <MathFormula tex="x" />.
                </li>
                <li>
                  <MathFormula tex="\exists y\,\forall x\,P(x, y)" /> means ∃ chooses a single constant{' '}
                  <MathFormula tex="y_0" /> independent of <MathFormula tex="x" />.
                </li>
              </ul>
            </>
          ),
          terms: ['Quantifier Alternation'],
          references: [
            {
              label: 'A Mathematical Introduction to Logic (2nd ed.)',
              authors: 'Enderton, H. B.',
              venue: 'Academic Press / Harcourt',
              year: 2001,
            },
          ],
        },
        {
          id: 'quantifier-negation-and-domain-traps',
          title: 'Quantifier Negation & The Domain-Guard Trap',
          subtitle: 'Flipping ∀ ↔ ∃ across negation and avoiding the classic ∃x (S(x) → P(x)) vacuous bug',
          tag: 'Mechanism · Quantifier Algebra',
          fragments: 0,
          takeaway:
            'Negating a quantifier chain flips every ∀ to ∃ and ∃ to ∀ before negating the inner predicate; restrict ∀ with → and restrict ∃ with ∧!',
          visual: (
            <Derivation
              title="Negating the Epsilon–Delta Limit Specification: ¬(∀ε > 0, ∃δ > 0, ∀x, |x−c| < δ → |f(x)−L| < ε)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Push ¬ past ∀ε > 0 (flips to ∃ε > 0)',
                  tex: '\\exists \\varepsilon > 0,\\; \\neg\\big(\\exists \\delta > 0,\\; \\forall x,\\; |x - c| < \\delta \\to |f(x) - L| < \\varepsilon\\big)',
                  note: 'To disprove a limit, find ONE tolerance ε > 0 that breaks.',
                },
                {
                  label: 'Push ¬ past ∃δ > 0 (flips to ∀δ > 0)',
                  tex: '\\exists \\varepsilon > 0,\\; \\forall \\delta > 0,\\; \\neg\\big(\\forall x,\\; |x - c| < \\delta \\to |f(x) - L| < \\varepsilon\\big)',
                  note: 'No matter how small a neighborhood δ > 0 the opponent picks...',
                },
                {
                  label: 'Push ¬ past ∀x (flips to ∃x)',
                  tex: '\\exists \\varepsilon > 0,\\; \\forall \\delta > 0,\\; \\exists x,\\; \\neg\\big(|x - c| < \\delta \\to |f(x) - L| < \\varepsilon\\big)',
                  note: '...there exists at least one input x that violates the implication.',
                },
                {
                  label: 'Negate the implication ¬(P → Q) ≡ P ∧ ¬Q',
                  tex: '\\exists \\varepsilon > 0,\\; \\forall \\delta > 0,\\; \\exists x,\\; \\big(|x - c| < \\delta \\;\\land\\; |f(x) - L| \\ge \\varepsilon\\big)',
                  note: 'Notice: domain bounds (ε > 0, δ > 0) stay fixed while the quantifier flips and ¬(A → B) becomes A ∧ ¬B!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Generalized De Morgan Laws:</strong>{' '}
                <MathFormula tex="\neg(\forall x\,P(x)) \equiv \exists x\,\neg P(x)" /> and{' '}
                <MathFormula tex="\neg(\exists x\,P(x)) \equiv \forall x\,\neg P(x)" />.
              </p>
              <Callout kind="pitfall" title="The Top Formal-Spec Bug: ∀ uses →, ∃ uses ∧">
                To express "Every student <code>S(x)</code> passed <code>P(x)</code>", write{' '}
                <MathFormula tex="\forall x\,(S(x) \to P(x))" /> (if you mistakenly wrote{' '}
                <MathFormula tex="\forall x\,(S(x) \land P(x))" />, it would claim every object in the universe—including
                rocks—is a student!). Conversely, to say "Some student passed", write{' '}
                <MathFormula tex="\exists x\,(S(x) \land P(x))" />—writing <MathFormula tex="\exists x\,(S(x) \to P(x))" />{' '}
                becomes vacuously True if even a single non-student exists!
              </Callout>
            </>
          ),
          terms: ['Quantifier Negation'],
        },
        {
          id: 'check-quantifier-alternation',
          title: 'Diagnostic Check: Quantifier Negation & Domain Guards',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.2.1',
          takeaway:
            'In First-Order Logic, restricting ∃ requires conjunction ∧ (never →), and negating ∀x (S(x) → P(x)) yields ∃x (S(x) ∧ ¬P(x)).',
          visual: (
            <CheckQuestion
              scenario="Over the domain of all system processes x, let Admin(x) mean 'x has root privileges' and Audited(x) mean 'x writes audit logs'. An engineer wants to assert: 'There exists at least one root-privileged process that does NOT write audit logs.'"
              prompt="Which First-Order Logic (FOL) formula accurately captures this statement?"
              options={[
                {
                  id: 'a',
                  label: '∃x (Admin(x) ∧ ¬Audited(x))',
                  detail: 'Asserts an actual witness that is both Admin and un-audited.',
                },
                {
                  id: 'b',
                  label: '∃x (Admin(x) → ¬Audited(x))',
                  detail: 'Uses implication inside an existential quantifier.',
                },
                {
                  id: 'c',
                  label: '∀x (Admin(x) → ¬Audited(x))',
                  detail: 'Applies universal quantification over all processes.',
                },
                {
                  id: 'd',
                  label: '¬∀x (Admin(x) ∧ Audited(x))',
                  detail: 'Negates a universal conjunction rather than universal implication.',
                },
              ]}
              correctId="a"
              explanation="The target statement is the exact negation of 'Every Admin process is Audited': ¬∀x (Admin(x) → Audited(x)) ≡ ∃x ¬(Admin(x) → Audited(x)) ≡ ∃x (Admin(x) ∧ ¬Audited(x)). Option B is vacuously True whenever ANY non-Admin process exists! Option C claims NO Admin process is audited."
            />
          ),
          notes: (
            <>
              <p>
                Notice how Option B (<MathFormula tex="\exists x\,(\text{Admin}(x) \to \neg\text{Audited}(x))" />)
                looks deceptively natural in English ("there is some x where if x is admin then...") yet evaluates to
                True even if 100% of Admins are audited, simply because a single unprivileged worker process makes{' '}
                <code>Admin(x) = False</code>!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'resolution-horn-and-2sat',
      number: '1.2.2',
      title: 'Resolution Inference, Horn Clauses & 2-SAT vs. 3-SAT',
      depth: 'internals',
      summary:
        'Prove unsatisfiability algebraically using Robinson’s Resolution rule, distinguish sound single-pivot resolution from unsound multi-pivot cuts, and analyze why Horn-SAT and 2-SAT run in linear time while 3-SAT is NP-complete.',
      prerequisites: ['Section 1.1.2 (CNF & SAT)', 'Section 1.2.1 (First-Order Predicate Logic)'],
      terms: [
        'Resolution Inference Rule',
        'Refutation Completeness',
        'Empty Clause (□)',
        'Horn Clause',
        'Strongly Connected Components (SCC)',
      ],
      slides: [
        {
          id: 'propositional-resolution-rule',
          title: 'The Resolution Inference Rule & Refutation Completeness',
          subtitle: 'One complete algebraic rule for proving unsatisfiability in Conjunctive Normal Form (CNF)',
          tag: 'Internals · Proof Calculus',
          fragments: 2,
          takeaway:
            'Resolving (A ∨ p) and (B ∨ ¬p) on a single complementary pivot literal p/¬p yields (A ∨ B); a CNF formula is UNSAT iff Resolution can derive the empty clause □.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ResolutionTreeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Soundness: Why (A ∨ B) Must Hold</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Suppose <MathFormula tex="(A \lor p)" /> and <MathFormula tex="(B \lor \neg p)" /> are both True.
                      Either <MathFormula tex="p = \text{F}" /> (forcing <MathFormula tex="A = \text{T}" />) or{' '}
                      <MathFormula tex="p = \text{T}" /> (forcing <MathFormula tex="B = \text{T}" />). Either way,{' '}
                      <MathFormula tex="A \lor B" /> MUST be True!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Never Resolve Two Pivots at Once!
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Consider <MathFormula tex="(a \lor b)" /> and <MathFormula tex="(\neg a \lor \neg b)" />. Resolving
                      on <MathFormula tex="a" /> alone gives <MathFormula tex="(b \lor \neg b)" /> (a tautology, useless
                      but sound). Dropping BOTH <MathFormula tex="a" /> and <MathFormula tex="b" /> at once would falsely
                      derive <MathFormula tex="\square" /> even though <MathFormula tex="a=\text{T}, b=\text{F}" />{' '}
                      satisfies both clauses!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice a subtle theoretical fact: Resolution is <strong>refutation-complete</strong>, NOT directly
                deduction-complete! For example, <MathFormula tex="(p) \models (p \lor q)" />, yet Resolution cannot
                synthesize the extra atom <MathFormula tex="q" /> out of thin air from <MathFormula tex="(p)" />.
                Instead, to prove <MathFormula tex="KB \models \varphi" />, we negate the goal (<MathFormula tex="KB \land \neg\varphi" />)
                and derive <MathFormula tex="\square" />—which is guaranteed to succeed whenever{' '}
                <MathFormula tex="KB \land \neg\varphi" /> is unsatisfiable!
              </p>
            </>
          ),
          terms: ['Resolution Inference Rule', 'Refutation Completeness', 'Empty Clause (□)'],
          references: [
            {
              label: 'A Machine-Oriented Logic Based on the Resolution Principle',
              authors: 'Robinson, J. A.',
              venue: 'Journal of the ACM (JACM), 12(1), pp. 23–41',
              year: 1965,
            },
          ],
        },
        {
          id: 'horn-clauses-and-2sat-internals',
          title: 'Tractable Islands: Horn-SAT & 2-SAT Strongly Connected Components (SCC)',
          subtitle: 'Why 3-SAT is NP-complete while Horn clauses and 2-SAT run in O(N) linear time',
          tag: 'Internals · Tractability',
          fragments: 0,
          takeaway:
            'Restricting clauses to ≤ 1 positive literal (Horn) or ≤ 2 total literals (2-SAT) drops complexity from NP-complete to O(N) linear time via unit propagation or SCC graph condensation.',
          visual: (
            <CodeWalkthrough
              title="Linear-Time Horn-SAT Solver via Watched Body Counters (Python)"
              filename="horn_sat.py"
              language="python"
              code={HORN_SAT_PYTHON}
              steps={[
                {
                  title: '1. Horn Clause Representation',
                  tag: '≤ 1 Positive Literal',
                  lines: [3, 4, 5, 6],
                  explanation:
                    'A Horn clause (¬a1 ∨ ¬a2 ∨ ... ∨ ¬ak ∨ head) has at most one positive literal, equivalent to the rule (a1 ∧ ... ∧ ak) → head. Facts have empty body; integrity constraints have head=None (False).',
                },
                {
                  title: '2. Seed Queue With Unit Facts',
                  tag: 'O(N) Init',
                  lines: [13, 14, 15, 16, 17, 18, 19, 20, 21],
                  explanation:
                    'Register each clause in watches[atom] and enqueue all body-less facts (len(body) == 0). If a body-less clause has head=None, we immediately return None (UNSAT).',
                },
                {
                  title: '3. Forward Unit Cascade',
                  tag: 'Amortized O(1)/Literal',
                  lines: [23, 24, 25, 26, 27, 28, 29, 30, 31, 32],
                  explanation:
                    'When atom becomes True, decrement remaining[c_idx]. Once remaining hits 0, head is forced True (or triggers UNSAT if head is None). Each literal is popped/decremented at most once!',
                },
                {
                  title: '4. Minimal Model Property',
                  tag: 'Unique Least Model',
                  lines: [34],
                  explanation:
                    'Every remaining unforced atom can safely be set False because every unsatisfied clause has ≥ 1 negated atom that is False, making ¬atom = True!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Schaefer’s Dichotomy Theorem (1978)</strong> classifies all Boolean constraint problems: almost
                every restriction is NP-complete, with rare polynomial-time islands:
              </p>
              <ul>
                <li>
                  <strong>Horn-SAT (<MathFormula tex="O(N)" />, Dowling &amp; Gallier 1984):</strong> Every clause has at
                  most 1 positive literal. Powers Prolog, Datalog, Rust’s trait/borrow solver (Polonius), and database
                  rule engines.
                </li>
                <li>
                  <strong>2-SAT (<MathFormula tex="O(V + E)" />, Aspvall–Plass–Tarjan 1979):</strong> Rewrite every
                  2-clause <MathFormula tex="(a \lor b)" /> as two implications{' '}
                  <MathFormula tex="(\neg a \to b)" /> and <MathFormula tex="(\neg b \to a)" />. The formula is
                  satisfiable iff no variable <MathFormula tex="x" /> and its negation <MathFormula tex="\neg x" /> lie in
                  the same <strong>Strongly Connected Component (SCC)</strong>!
                </li>
                <li>
                  <strong>XOR-SAT (<MathFormula tex="O(N^3)" />):</strong> Linear equations over{' '}
                  <MathFormula tex="\mathbb{F}_2" /> solved by Gaussian elimination.
                </li>
                <li>
                  <strong>3-SAT (NP-Complete, Karp 1972):</strong> Just bumping clause width from 2 to 3 breaks
                  implication-graph linearity and hits the NP-completeness wall.
                </li>
              </ul>
            </>
          ),
          terms: ['Horn Clause', 'Strongly Connected Components (SCC)'],
          references: [
            {
              label: 'Linear-Time Algorithms for Testing the Satisfiability of Propositional Horn Formulae',
              authors: 'Dowling, W. F. & Gallier, J. H.',
              venue: 'Journal of Logic Programming, 1(3), pp. 267–284',
              year: 1984,
            },
            {
              label: 'A Linear-Time Algorithm for Testing the Truth of Certain Quantified Boolean Formulas',
              authors: 'Aspvall, B., Plass, M. F., & Tarjan, R. E.',
              venue: 'Information Processing Letters, 8(3), pp. 121–123',
              year: 1979,
            },
          ],
        },
      ],
    },
    {
      id: 'modern-sat-cdcl-and-interactive-lab',
      number: '1.2.3',
      title: 'Modern CDCL SAT Solvers, Proof Certificates & Interactive Lab',
      depth: 'sota',
      summary:
        'Connect propositional/predicate logic to modern Conflict-Driven Clause Learning (CDCL) solvers, Deletion Resolution Asymmetric Tautology (DRAT) proof certificates, Satisfiability Modulo Theories (SMT), and test your intuition in LogicTruthSatLab.',
      prerequisites: ['Section 1.2.2 (Resolution, Horn Clauses & 2-SAT)'],
      terms: [
        'Conflict-Driven Clause Learning (CDCL)',
        'DRAT Proof Certificate',
        'Satisfiability Modulo Theories (SMT)',
      ],
      slides: [
        {
          id: 'sota-cdcl-drat-and-smt-bridge',
          title: 'State of the Art: Conflict-Driven Clause Learning (CDCL), DRAT Proofs & SMT',
          subtitle: 'How industrial Boolean Satisfiability (SAT) solvers scale with Deletion Resolution Asymmetric Tautology (DRAT) certificates and Satisfiability Modulo Theories (SMT)',
          tag: 'SOTA · Solvers & Verification',
          fragments: 0,
          takeaway:
            'Modern SAT solvers (Kissat, CaDiCaL) pair Conflict-Driven Clause Learning (CDCL) with machine-checkable DRAT proofs, while SMT solvers (Z3, cvc5) embed First-Order theories inside SAT.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Exact Worst-Case Work for n = 30 Variables (Log₁₀ Scale)"
                defaultScale="log"
                items={[
                  {
                    label: 'Horn-SAT / 2-SAT (Linear)',
                    sublabel: 'O(N) unit cascade / Tarjan SCC for m = 90 clauses',
                    value: 90,
                    displayValue: '~90 ops',
                    tone: 'ok',
                  },
                  {
                    label: 'Tseitin Clauses (30-Gate Circuit)',
                    sublabel: 'O(|φ|) linear CNF size (~3 clauses/gate)',
                    value: 90,
                    displayValue: '90 clauses',
                    tone: 'teal',
                  },
                  {
                    label: 'Naive Truth Table (n = 30)',
                    sublabel: '2^30 exhaustive assignments',
                    value: 1073741824,
                    displayValue: '1.07 × 10⁹ rows',
                    tone: 'danger',
                  },
                  {
                    label: 'Naive Distribution (30-Stage OR-of-ANDs)',
                    sublabel: '2^30 CNF clauses before solving even begins',
                    value: 1073741824,
                    displayValue: '1.07 × 10⁹ clauses',
                    tone: 'warn',
                  },
                ]}
                footnote="Exact mathematical counts for n = 30 variables illustrate why Tseitin linear encoding and tractable fragments (Horn / 2-SAT) avoid exponential blowup."
              />
              <div className="lab-grid-2">
                <div className="panel-box">
                  <div className="panel-box-title">1. DRAT Proof Certificates (Zero-Trust UNSAT)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Solvers like <code>CaDiCaL</code> and <code>Kissat</code> emit{' '}
                    <strong>Deletion Resolution Asymmetric Tautology (DRAT)</strong> logs recording every learned
                    clause down to <MathFormula tex="\square" />. Tools like <code>drat-trim</code> elaborate DRAT
                    into Linear RAT/PR (<code>LRAT</code>/<code>LPR</code>) proofs so verified checkers (
                    <code>cake_lpr</code>) re-verify UNSAT certificates in time polynomial in{' '}
                    <strong>certificate length <MathFormula tex="|P|" /></strong> (not formula size{' '}
                    <MathFormula tex="|\varphi|" />)!
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    2. Satisfiability Modulo Theories (SMT) Bridge
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Solvers like <code>Z3</code> and <code>cvc5</code> combine a <strong>CDCL</strong> Boolean skeleton
                    with First-Order theories (bitvectors, arrays, linear arithmetic)—powering cloud access policy
                    proofs (AWS Zelkova), compiler verification, and symbolic execution!
                  </p>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every core idea in Chapter 1 directly underpins modern verification tooling:
              </p>
              <ul>
                <li>
                  <strong>Tseitin Transformation</strong> converts circuit/program ASTs into CNF without{' '}
                  <MathFormula tex="2^n" /> blowup.
                </li>
                <li>
                  <strong>Conflict-Driven Clause Learning (CDCL, Marques-Silva &amp; Sakallah 1999)</strong> learns new
                  clauses by performing on-the-fly <strong>Resolution</strong> along the implication graph at each
                  conflict.
                </li>
                <li>
                  <strong>DRAT Certificates (Wetzler, Heule &amp; Hunt 2014)</strong> generalize Resolution refutations so
                  even million-line solver optimizations (like variable elimination and bounded clause addition) remain
                  machine-verifiable.
                </li>
              </ul>
            </>
          ),
          terms: [
            'Conflict-Driven Clause Learning (CDCL)',
            'DRAT Proof Certificate',
            'Satisfiability Modulo Theories (SMT)',
          ],
          references: [
            {
              label: 'GRASP: A Search Algorithm for Propositional Satisfiability',
              authors: 'Marques-Silva, J. P. & Sakallah, K. A.',
              venue: 'IEEE Transactions on Computers, 48(5), pp. 506–521',
              year: 1999,
            },
            {
              label: 'DRAT-trim: Efficient Checking and Trimming Using Expressive Clausal Proofs',
              authors: 'Wetzler, N., Heule, M. J. H., & Hunt, W. A.',
              venue: 'Theory and Applications of Satisfiability Testing (SAT), pp. 422–429',
              year: 2014,
            },
          ],
        },
        {
          id: 'logic-truth-sat-lab',
          title: 'Interactive Lab: SAT Unit Propagation, Branching & Resolution □',
          subtitle: 'Predict the solver verdict at Step 0, then trace unit cascades, branching, and empty-clause refutation',
          tag: 'Interactive Lab · Section 1.2.3',
          takeaway:
            'Horn and pinned Tseitin circuits collapse deterministically via unit propagation, symmetric constraints force speculative branching, and unsatisfiable cores resolve to the empty clause □.',
          visual: <LogicTruthSatLab />,
          notes: (
            <>
              <p>
                Work through all four presets using the Predict → Observe → Explain loop:
              </p>
              <ol>
                <li>
                  <strong>Horn Unit Cascade:</strong> Watch how a single unit clause triggers an <MathFormula tex="O(N)" />{' '}
                  deterministic chain without a single guess.
                </li>
                <li>
                  <strong>Symmetric XOR:</strong> Observe why zero unit clauses and zero pure literals force a
                  speculative decision branch before propagation can resume.
                </li>
                <li>
                  <strong>Tseitin Gate Inversion:</strong> See how auxiliary gate variables let SAT solvers propagate
                  constraints backward from output <code>g = F</code> to input <code>x2 = F</code>.
                </li>
                <li>
                  <strong>Resolution Refutation (UNSAT):</strong> Trace how resolving complementary literals produces{' '}
                  <MathFormula tex="\square" />, certifying zero models exist.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-resolution-and-horn',
          title: 'Diagnostic Check: Resolution Soundness & Refutation',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.2.3',
          takeaway:
            'Resolution may eliminate only ONE complementary literal pair per step; deriving □ from KB ∧ ¬φ proves KB ⊨ φ.',
          visual: (
            <CheckQuestion
              scenario="A student applies Resolution to the two clauses C₁ = (p ∨ q) and C₂ = (¬p ∨ ¬q) in one step, claiming they cancel both p and q simultaneously to derive the empty clause □ (UNSAT)."
              prompt="Why is the student's deduction invalid, and what is the ONLY sound resolvent of C₁ and C₂?"
              options={[
                {
                  id: 'a',
                  label: 'Resolution cannot apply to 2-literal clauses; only 3-CNF clauses can resolve',
                  detail: 'Resolution requires at least three literals per input clause.',
                },
                {
                  id: 'b',
                  label: 'Deriving □ from C₁ ∧ C₂ means (p ∨ q) ∧ (¬p ∨ ¬q) is a tautology',
                  detail: 'The empty clause □ represents logical True (valid formula).',
                },
                {
                  id: 'c',
                  label: 'Resolution pivots on ONE literal at a time: resolving p yields (q ∨ ¬q), NOT □',
                  detail: 'Both C₁ and C₂ are satisfied by p=T, q=F (or p=F, q=T), so they are SAT!',
                },
                {
                  id: 'd',
                  label: 'C₁ and C₂ are Horn clauses, so Resolution must first add a Tseitin variable',
                  detail: 'Horn clauses forbid resolving on negated literals.',
                },
              ]}
              correctId="c"
              explanation="Sound Resolution eliminates exactly ONE pair of complementary literals (p and ¬p) per step: resolving (p ∨ q) and (¬p ∨ ¬q) on p yields (q ∨ ¬q), a trivial tautology—not □! Indeed, (p ∨ q) ∧ (¬p ∨ ¬q) encodes p ⊕ q, which is SAT under {p=T, q=F} and {p=F, q=T}."
            />
          ),
          notes: (
            <>
              <p>
                Eliminating two complementary pairs simultaneously is one of the most common bugs when implementing a
                resolution prover by hand. Always keep the remaining literals from both sides intact, even when they
                form a tautology <MathFormula tex="(q \lor \neg q)" />!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
