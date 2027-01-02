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
      <text x="205" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        ∀x ∈ D, P(x) ≡ P(d₁) ∧ P(d₂) ∧ P(d₃) ∧ P(d₄)
      </text>
      <text x="205" y="52" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        &quot;For EVERY&quot; — Generalized AND (1 counterexample falsifies!)
      </text>

      {domain.map((el) => (
        <g key={`u-${el.label}`}>
          <rect
            x={el.x - 31}
            y="72"
            width="62"
            height="54"
            rx="8"
            fill={el.pass ? 'var(--ok-soft)' : 'var(--danger-soft)'}
            stroke={el.pass ? 'var(--ok)' : 'var(--danger)'}
            strokeWidth="1.6"
          />
          <text x={el.x} y="95" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {el.label}
          </text>
          <text x={el.x} y="114" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill={el.pass ? 'var(--ok)' : 'var(--danger)'}>
            {el.pass ? 'P=T ✓' : 'P=F ✗'}
          </text>
        </g>
      ))}

      <rect x="30" y="142" width="350" height="42" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="205" y="160" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--danger)">
        Verdict: FALSE (d₃ is a counterexample!)
      </text>
      <text x="205" y="176" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Empty domain D = ∅ makes ∀x P(x) vacuously TRUE
      </text>

      {/* Right: Existential */}
      <rect x="422" y="10" width="386" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="615" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        ∃x ∈ D, P(x) ≡ P(d₁) ∨ P(d₂) ∨ P(d₃) ∨ P(d₄)
      </text>
      <text x="615" y="52" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        &quot;There EXISTS&quot; — Generalized OR (1 witness suffices!)
      </text>

      {domain.map((el) => (
        <g key={`e-${el.label}`}>
          <rect
            x={el.x + 410 - 31}
            y="72"
            width="62"
            height="54"
            rx="8"
            fill={el.pass ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
            stroke={el.pass ? 'var(--ok)' : 'var(--border-strong)'}
            strokeWidth="1.6"
          />
          <text x={el.x + 410} y="95" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {el.label}
          </text>
          <text x={el.x + 410} y="114" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill={el.pass ? 'var(--ok)' : 'var(--text-muted)'}>
            {el.pass ? 'P=T ✓' : 'P=F'}
          </text>
        </g>
      ))}

      <rect x="440" y="142" width="350" height="42" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="615" y="160" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        Verdict: TRUE (witness d₁ satisfies P(d₁)!)
      </text>
      <text x="615" y="176" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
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
      <text x="205" y="33" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        ∀x ∈ ℤ, ∃y ∈ ℤ : (y &gt; x) — TRUE ✓
      </text>
      <text x="205" y="50" textAnchor="middle" fontSize="9.6" fill="var(--text-muted)">
        Adversary picks x FIRST; you reply with y = f(x) = x + 1
      </text>

      {[
        { x: 'x = −1', y: 'y = 0' },
        { x: 'x = 0', y: 'y = 1' },
        { x: 'x = 99', y: 'y = 100' },
      ].map((row, idx) => {
        const ry = 66 + idx * 36;
        return (
          <g key={`ae-${idx}`}>
            <rect x="30" y={ry} width="120" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
            <text x="90" y={ry + 18} textAnchor="middle" fontSize="10.4" fontFamily="var(--font-mono)" fill="var(--text)">
              {row.x}
            </text>
            <text x="172" y={ry + 18} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
              →
            </text>
            <rect x="194" y={ry} width="186" height="28" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
            <text x="287" y={ry + 18} textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
              pick {row.y} (y &gt; x ✓)
            </text>
          </g>
        );
      })}

      <text x="205" y="196" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        Every x has a winning reply (y adapts to x)
      </text>

      {/* Right: ∃y ∀x (y > x) */}
      <rect x="422" y="10" width="386" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.7" />
      <text x="615" y="33" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        ∃y ∈ ℤ, ∀x ∈ ℤ : (y &gt; x) — FALSE ✗
      </text>
      <text x="615" y="50" textAnchor="middle" fontSize="9.6" fill="var(--text-muted)">
        You lock ONE fixed y FIRST; adversary picks x = y (y ≯ y!)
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

      <text x="615" y="196" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        No row is ALL T (adversary picks x ≥ y)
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
      <text x="28" y="33" fontSize="11.6" fontWeight="700" fill="var(--text)">
        Resolution Refutation Tree: (A ∨ p) ∧ (B ∨ ¬p) ⊢ (A ∨ B) → Empty Clause □
      </text>

      {/* Leaf Clauses */}
      <rect x="34" y="48" width="136" height="36" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="102" y="70" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        C₁: (p ∨ q)
      </text>

      <rect x="234" y="48" width="144" height="36" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="306" y="70" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        C₂: (¬p ∨ q)
      </text>

      <rect x="444" y="48" width="130" height="36" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="509" y="70" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        C₃: (¬q)
      </text>

      {/* Step 1 Resolvent */}
      <line x1="102" y1="84" x2="174" y2="110" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#res-arr)" />
      <line x1="306" y1="84" x2="234" y2="110" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#res-arr)" />
      <rect x="120" y="114" width="168" height="36" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="204" y="136" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        R₁: (q) [pivot p]
      </text>

      {/* Step 2 Empty Clause */}
      <line x1="288" y1="138" x2="322" y2="162" stroke="var(--danger)" strokeWidth="1.9" markerEnd="url(#res-arr-danger)" />
      <line x1="509" y1="84" x2="412" y2="162" stroke="var(--danger)" strokeWidth="1.9" markerEnd="url(#res-arr-danger)" />
      <rect x="268" y="164" width="196" height="38" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2" />
      <text x="366" y="187" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        □ (Empty Clause = ⊥)
      </text>

      {/* Right Explanation Box */}
      <rect x="602" y="48" width="190" height="154" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="616" y="70" fontSize="10.6" fontWeight="700" fill="var(--text)">
        Refutation Completeness
      </text>
      <text x="616" y="92" fontSize="9.6" fill="var(--text-secondary)">
        To prove KB ⊨ φ:
      </text>
      <text x="616" y="110" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--accent)">
        1. Negate goal: KB ∧ ¬φ
      </text>
      <text x="616" y="128" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--accent)">
        2. Convert to CNF
      </text>
      <text x="616" y="146" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--danger)">
        3. Derive □ ⇒ UNSAT!
      </text>
      <text x="616" y="172" fontSize="9.3" fill="var(--text-muted)">
        Here KB = (p∨q) ∧ (¬p∨q),
      </text>
      <text x="616" y="187" fontSize="9.3" fill="var(--text-muted)">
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
    'Move from propositional atoms to First-Order Logic (FOL) quantifiers and alternation (∀∃ vs. ∃∀) with everyday examples, apply Resolution refutation, contrast linear-time Horn-SAT and 2-SAT Strongly Connected Components (SCC) against 3-SAT, and trace SAT/Resolution interactively.',
  status: 'ready',
  sections: [
    {
      id: 'first-order-logic-and-quantifiers',
      number: '1.2.1',
      title: 'First-Order Predicate Logic, Quantifiers & Alternation',
      depth: 'mechanism',
      summary:
        'Extend propositional logic with domains of discourse, predicates, Universal (∀) and Existential (∃) quantifiers, everyday quantifier alternation examples and counterexamples (∀x ∃y vs. ∃y ∀x), and domain-guard negation rules.',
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
          subtitle: 'Reasoning over sets, students, and infinite numbers without writing infinite AND/OR chains',
          tag: 'Mechanism · Predicate Logic',
          fragments: 2,
          takeaway:
            'First-Order Logic (FOL) pairs a Domain D with Predicates P(x) and Quantifiers ∀x (for every) and ∃x (there exists); free variables stay unquantified parameters.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <QuantifierDomainSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Everyday Predicate Examples &amp; Counterexamples</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Let <code>D</code> = all students in a class and <code>HasLaptop(x)</code> mean <em>&quot;student x
                      brought a laptop&quot;</em>. <strong>∀x HasLaptop(x)</strong> (&quot;every student has a
                      laptop&quot;) fails if even <strong>one</strong> student <code>d₃</code> forgot theirs.{' '}
                      <strong>∃x HasLaptop(x)</strong> (&quot;at least one student has a laptop&quot;) succeeds as soon
                      as <code>d₁</code> brings one!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Bound vs. Free Variables (The Loop Analogy)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In <MathFormula tex="\forall x\,(x &lt; y)" />, variable <code>x</code> is <strong>bound</strong>{' '}
                      by <MathFormula tex="\forall x" /> (like a local <code>for x in D</code> loop variable), while{' '}
                      <code>y</code> is <strong>free</strong>—an outside parameter whose value decides whether the
                      statement is True or False!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Propositional logic gets stuck the moment you want to say <em>&quot;every element in this array is
                sorted&quot;</em> without knowing the array&apos;s length ahead of time. <strong>First-Order Logic
                (FOL)</strong> upgrades plain True/False letters into <strong>predicates</strong>—tiny True/False
                functions like <code>HasLaptop(x)</code>—paired with a <strong>Domain of Discourse</strong>{' '}
                <MathFormula tex="D" /> telling us what values <code>x</code> is allowed to take.
              </p>
              <p>
                Look at the diagram for a four-element domain <MathFormula tex="\{d_1, d_2, d_3, d_4\}" />. The
                upside-down A (<MathFormula tex="\forall x" />, read <em>&quot;for every x&quot;</em>) behaves like a
                giant AND: because <MathFormula tex="d_3" /> fails, the entire statement is <strong>False</strong>. The
                backwards E (<MathFormula tex="\exists x" />, read <em>&quot;there exists an x&quot;</em>) behaves like
                a giant OR: finding a single witness <MathFormula tex="d_1" /> immediately makes it <strong>True</strong>.
              </p>
              <Callout kind="invariant" title="Always Specify the Domain of Discourse">
                The exact same formula <MathFormula tex="\forall x\,\exists y\,(x \cdot y = 1)" /> is{' '}
                <strong>True</strong> over nonzero real numbers <MathFormula tex="\mathbb{R} \setminus \{0\}" />,{' '}
                <strong>False</strong> over <MathFormula tex="\mathbb{R}" /> (fails at <MathFormula tex="x = 0" />),
                and <strong>False</strong> over integers <MathFormula tex="\mathbb{Z}" /> (fails at{' '}
                <MathFormula tex="x = 2" />). Always state what <MathFormula tex="D" /> is!
              </Callout>
            </>
          ),
          terms: ['First-Order Logic (FOL)', 'Predicate & Domain of Discourse', 'Bound vs. Free Variable'],
        },
        {
          id: 'quantifier-alternation-order',
          title: 'Quantifier Alternation: Why ∀x ∃y ≠ ∃y ∀x',
          subtitle: 'Everyday English vs. counterexamples, Skolem dependency, and two-player game semantics',
          tag: 'Mechanism · Alternation',
          fragments: 2,
          takeaway:
            'Same-type quantifiers commute (∀x∀y ≡ ∀y∀x), whereas mixed quantifiers NEVER commute: ∃y ∀x P(x, y) is strictly stronger and implies ∀x ∃y P(x, y), never the reverse.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.65rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0, padding: '0.58rem 0.8rem', borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Everyday Example: Different Books Allowed
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <MathFormula tex="\forall x\,\exists y\;\text{Favorite}(x, y)" />: <em>&quot;Every student has a
                    favorite book.&quot;</em> Alice picks <em>Dune</em>, Bob picks <em>1984</em> →{' '}
                    <strong>TRUE ✓</strong> (each student chooses their own <code>y</code>).
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0, padding: '0.58rem 0.8rem', borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Flipped Order: One Book For Everyone!
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <MathFormula tex="\exists y\,\forall x\;\text{Favorite}(x, y)" />: <em>&quot;There is ONE book that
                    is every student&apos;s favorite.&quot;</em> Counterexample: Alice loves <em>Dune</em>, Bob loves{' '}
                    <em>1984</em> → <strong>FALSE ✗</strong>!
                  </p>
                </div>
              </div>
              <QuantifierAlternationSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. One-Way Implication Law</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="\exists y\,\forall x\,P(x,y) \;\models\; \forall x\,\exists y\,P(x,y)" /> always
                      holds: if one magic book works for everyone, then everyone has a favorite book. The reverse fails!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Why Order Matters in CS &amp; Calculus
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In math, switching <MathFormula tex="\forall/\exists" /> separates pointwise from uniform limits;
                      in complexity theory, alternating <MathFormula tex="\forall/\exists" /> blocks builds Quantified
                      Boolean Formulas (QBF) and the Polynomial Hierarchy.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Never swap a <MathFormula tex="\forall" /> past a <MathFormula tex="\exists" /> without checking the
                meaning! Compare the two everyday student–book cards across the top. Saying{' '}
                <em>&quot;every student has a favorite book&quot;</em> allows Alice and Bob to name completely different
                books. Swapping the two quantifiers claims <em>&quot;there is one single book that every student calls
                their favorite&quot;</em>—a much stronger claim that collapses immediately when Alice and Bob disagree.
              </p>
              <p>
                Now read the integer diagram right below as a <strong>two-player game</strong>: whoever goes{' '}
                <em>second</em> gets to see the first player&apos;s choice! On the left (
                <MathFormula tex="\forall x\,\exists y\,(y &gt; x)" />), your opponent picks any integer <code>x</code>{' '}
                first—even <code>99</code>—and you reply with <code>y = x + 1</code> (a <strong>Skolem function</strong>{' '}
                depending on <code>x</code>). You win every round, so it is <strong>True</strong>.
              </p>
              <p>
                On the right (<MathFormula tex="\exists y\,\forall x\,(y &gt; x)" />), you must lock in one fixed{' '}
                <code>y</code> first; your opponent simply picks <code>x = y</code>, and since <code>y &gt; y</code> is
                False, no row in the table is all <code>T</code>. (Note: matching quantifiers like{' '}
                <MathFormula tex="\forall x\,\forall y" /> or <MathFormula tex="\exists x\,\exists y" /> <em>do</em>{' '}
                commute freely.)
              </p>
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
          subtitle: 'Flipping ∀ ↔ ∃ across negation and writing "If a student is in CS101, they have a laptop" correctly',
          tag: 'Mechanism · Quantifier Algebra',
          fragments: 0,
          takeaway:
            'Negating a quantifier chain flips every ∀ to ∃ and ∃ to ∀ before negating the inner predicate; always guard ∀ with → and guard ∃ with ∧!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.65rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0, padding: '0.6rem 0.8rem', borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Rule 1: Guard Universal (∀) With →
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <em>&quot;If a student is in CS101, they have a laptop:&quot;</em>
                    <br />
                    <MathFormula tex="\forall x\,(\text{CS101}(x) \to \text{Laptop}(x))" /> ✓
                    <br />
                    Writing <code>∧</code> instead claims <em>everyone on Earth</em> is in CS101!
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0, padding: '0.6rem 0.8rem', borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Rule 2: Guard Existential (∃) With ∧
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <em>&quot;Some CS101 student has a laptop:&quot;</em>
                    <br />
                    <MathFormula tex="\exists x\,(\text{CS101}(x) \land \text{Laptop}(x))" /> ✓
                    <br />
                    Writing <code>→</code> turns vacuously True if 1 non-CS101 object exists!
                  </p>
                </div>
              </div>
              <Derivation
                title="Negating the Limit Definition (ε = error tolerance, δ = input radius): ¬(∀ε > 0, ∃δ > 0, ∀x, |x−c| < δ → |f(x)−L| < ε)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Push ¬ past ∀ε > 0 (flips to ∃ε > 0)',
                    tex: '\\exists \\varepsilon > 0,\\; \\neg\\big(\\exists \\delta > 0,\\; \\forall x,\\; |x - c| < \\delta \\to |f(x) - L| < \\varepsilon\\big)',
                    note: 'To disprove a limit, find ONE error tolerance ε > 0 that breaks.',
                  },
                  {
                    label: 'Push ¬ past ∃δ > 0 (flips to ∀δ > 0)',
                    tex: '\\exists \\varepsilon > 0,\\; \\forall \\delta > 0,\\; \\neg\\big(\\forall x,\\; |x - c| < \\delta \\to |f(x) - L| < \\varepsilon\\big)',
                    note: 'No matter how tiny an input radius δ > 0 the opponent chooses...',
                  },
                  {
                    label: 'Push ¬ past ∀x (flips to ∃x)',
                    tex: '\\exists \\varepsilon > 0,\\; \\forall \\delta > 0,\\; \\exists x,\\; \\neg\\big(|x - c| < \\delta \\to |f(x) - L| < \\varepsilon\\big)',
                    note: '...there exists at least one input x that violates the promise.',
                  },
                  {
                    label: 'Negate the implication ¬(P → Q) ≡ P ∧ ¬Q',
                    tex: '\\exists \\varepsilon > 0,\\; \\forall \\delta > 0,\\; \\exists x,\\; \\big(|x - c| < \\delta \\;\\land\\; |f(x) - L| \\ge \\varepsilon\\big)',
                    note: 'Domain bounds (ε > 0, δ > 0) stay fixed while quantifiers flip and → becomes ∧ ¬.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Two golden rules prevent almost every First-Order Logic bug. First, remember the{' '}
                <strong>generalized De Morgan laws</strong>: <MathFormula tex="\neg(\forall x\,P(x)) \equiv \exists x\,\neg P(x)" />{' '}
                (&quot;not everyone passed&quot; means &quot;someone didn&apos;t pass&quot;) and{' '}
                <MathFormula tex="\neg(\exists x\,P(x)) \equiv \forall x\,\neg P(x)" /> (&quot;nobody passed&quot; means
                &quot;everyone failed&quot;).
              </p>
              <p>
                Second, memorize the two top cards! <strong>∀ pairs with →</strong>, and <strong>∃ pairs with ∧</strong>.
                Why? Suppose you accidentally write <MathFormula tex="\exists x\,(\text{CS101}(x) \to \text{Laptop}(x))" />{' '}
                trying to say &quot;some CS101 student has a laptop.&quot; Pick a coffee mug (not in CS101):{' '}
                <code>False → Anything</code> is vacuously True, so the formula passes even if zero CS101 students own a
                laptop!
              </p>
              <p>
                Now click through the 4-step limit-negation derivation (where <MathFormula tex="\varepsilon" /> is an
                allowed output error, <MathFormula tex="\delta" /> is a distance around input <MathFormula tex="c" />,
                and <MathFormula tex="L" /> is the claimed limit). Every time <code>¬</code> steps past a quantifier it
                flips it—leaving the positivity guards untouched—and finishes by applying{' '}
                <MathFormula tex="\neg(P \to Q) \equiv P \land \neg Q" />.
              </p>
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
                Match the rule straight from the previous slide: we want to prove a <em>single witness exists</em>, so
                use <MathFormula tex="\exists" /> paired with <strong><MathFormula tex="\land" /></strong>—giving option{' '}
                <strong>A</strong>.
              </p>
              <p>
                Option <strong>B</strong> is the classic vacuous-truth bug: even if every single root process writes
                perfect audit logs, one harmless unprivileged worker process makes <code>Admin(x) = False</code> and
                turns the implication vacuously True! Option <strong>C</strong> is far too strong (it claims <em>no</em>{' '}
                admin process logs), and option <strong>D</strong> passes as soon as one non-admin process exists.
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
                    <div className="panel-box-title">1. Soundness &amp; What the Empty Clause □ Means</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If <MathFormula tex="(A \lor p)" /> and <MathFormula tex="(B \lor \neg p)" /> are both True, then{' '}
                      <code>p</code> is either False (forcing <code>A</code> True) or True (forcing <code>B</code> True)—so{' '}
                      <MathFormula tex="(A \lor B)" /> must hold! The <strong>empty clause □ (⊥)</strong> has zero
                      literals left to be True, meaning an impossible contradiction.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Never Cancel Two Pivots at Once!
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      On <MathFormula tex="(a \lor b)" /> and <MathFormula tex="(\neg a \lor \neg b)" />, pivoting on{' '}
                      <code>a</code> alone produces <MathFormula tex="(b \lor \neg b)" /> (useless tautology, still
                      sound). Canceling <em>both</em> <code>a</code> and <code>b</code> at once falsely outputs{' '}
                      <MathFormula tex="\square" /> even though <code>a=T, b=F</code> satisfies both clauses!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Resolution is remarkably minimal: it uses just <strong>one inference rule</strong>. Whenever one clause
                contains a literal <code>p</code> and another contains its opposite <code>¬p</code> (called the{' '}
                <strong>pivot</strong>), you may glue the remaining literals from both clauses together and drop the
                matched pair <code>p / ¬p</code>.
              </p>
              <p>
                Trace the tree above from top to bottom. Our knowledge base is{' '}
                <MathFormula tex="C_1: (p \lor q)" /> and <MathFormula tex="C_2: (\neg p \lor q)" />, and we want to
                prove <MathFormula tex="q" /> follows. Using <strong>proof by refutation</strong>, we add the{' '}
                <em>negated goal</em> <MathFormula tex="C_3: (\neg q)" /> and hunt for a contradiction. Resolving{' '}
                <MathFormula tex="C_1" /> and <MathFormula tex="C_2" /> on pivot <code>p</code> cancels{' '}
                <code>p / ¬p</code> and leaves <MathFormula tex="R_1: (q)" />. Resolving <code>(q)</code> with{' '}
                <code>(¬q)</code> leaves zero literals: the <strong>empty clause □</strong>, proving the negated goal
                is impossible!
              </p>
              <p>
                Note why we negate the goal first: Resolution is <strong>refutation-complete</strong>, not directly
                deduction-complete—it cannot invent extra unrelated atoms like deriving <code>(p ∨ q)</code> from{' '}
                <code>(p)</code>—yet it is mathematically guaranteed to reach <MathFormula tex="\square" /> on every
                unsatisfiable CNF formula.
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.6rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0, padding: '0.52rem 0.78rem', borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Horn Clause — O(N) Linear Time
                  </div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    At most <strong>1 positive literal</strong> per clause: <code>(¬a₁ ∨ ¬a₂ ∨ h)</code> is just the
                    if–then rule <code>(a₁ ∧ a₂) → h</code>. Powers Prolog, Datalog, and Rust&apos;s Polonius borrow
                    checker.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0, padding: '0.52rem 0.78rem', borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    2-SAT &amp; SCC — O(V + E) Linear Time
                  </div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    At most <strong>2 literals</strong> per clause: turn <code>(a ∨ b)</code> into arrows{' '}
                    <code>¬a → b</code> and <code>¬b → a</code>. An <strong>SCC</strong> (Strongly Connected Component)
                    is a mutual-reachability loop; <strong>SAT iff no x and ¬x share an SCC!</strong>
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0, padding: '0.52rem 0.78rem', borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    XOR-SAT — O(N³) Polynomial Time
                  </div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Chains of parity equations (<code>a ⊕ b ⊕ c = 1</code>) act like linear algebra modulo 2 and solve
                    cleanly via Gaussian elimination.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0, padding: '0.52rem 0.78rem', borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    3-SAT — NP-Complete Wall
                  </div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Allowing just <strong>3 literals</strong> per clause breaks the simple implication graph—no general
                    polynomial-time algorithm is known (Karp 1972).
                  </p>
                </div>
              </div>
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
            </div>
          ),
          notes: (
            <>
              <p>
                General 3-SAT is famously hard, yet <strong>Schaefer&apos;s Dichotomy Theorem (1978)</strong> shows that
                special clause shapes sit on fast &quot;tractable islands&quot; summarized in the four cards above. The
                two most famous in systems engineering are <strong>Horn-SAT</strong> and <strong>2-SAT</strong>.
              </p>
              <p>
                Step through the Python Horn-SAT solver line by line. Each rule is stored as{' '}
                <code>(body, head)</code>, meaning <em>&quot;if everything in body is True, then head must be True&quot;</em>{' '}
                (with <code>head = None</code> encoding a forbidden goal). Lines 13–21 build a reverse index{' '}
                <code>watches[atom]</code> and drop all already-known facts (<code>len(body) == 0</code>) into a queue.
                Lines 23–32 pop each True atom and decrement <code>remaining[c_idx]</code>; the instant a counter hits
                zero, its head fires. Because each literal is touched at most once, total runtime is strictly{' '}
                <MathFormula tex="O(\text{total literals})" />!
              </p>
              <p>
                In <strong>2-SAT</strong>, every 2-literal clause <MathFormula tex="(a \lor b)" /> splits into two
                directed arrows (<MathFormula tex="\neg a \to b" /> and <MathFormula tex="\neg b \to a" />). Using
                Tarjan&apos;s graph algorithm, we group nodes into <strong>Strongly Connected Components (SCCs)</strong>:
                if a variable <code>x</code> can reach <code>¬x</code> <em>and</em> <code>¬x</code> can reach{' '}
                <code>x</code>, they sit in the same SCC—an unavoidable contradiction!
              </p>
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
        'Connect propositional/predicate logic to modern Conflict-Driven Clause Learning (CDCL) solvers, Two-Watched Literals (2WL), VSIDS heuristics, Deletion Resolution Asymmetric Tautology (DRAT) proof certificates, Satisfiability Modulo Theories (SMT), and test your intuition in LogicTruthSatLab.',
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
          subtitle: 'How industrial SAT solvers scale with 2WL, VSIDS, machine-checkable DRAT logs, and SMT theories',
          tag: 'SOTA · Solvers & Verification',
          fragments: 0,
          takeaway:
            'Modern SAT solvers (Kissat, CaDiCaL) pair CDCL, 2WL, and VSIDS with machine-checkable DRAT proofs, while SMT solvers (Z3, cvc5) embed First-Order theories inside SAT.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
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
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.6rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0, padding: '0.58rem 0.8rem' }}>
                  <div className="panel-box-title">1. Inside CDCL: 2WL &amp; VSIDS</div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <strong>CDCL</strong> (<em>Conflict-Driven Clause Learning</em>) analyzes each conflict via
                    Resolution to learn a new clause and jump straight back past irrelevant guesses.{' '}
                    <strong>2WL</strong> (<em>Two-Watched Literals</em>) tracks just 2 literals per clause so solvers
                    ignore unrelated assignments. <strong>VSIDS</strong> (<em>Variable State Independent Decaying Sum</em>)
                    branches on variables active in recent conflicts while letting older scores decay.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0, padding: '0.58rem 0.8rem', borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    2. DRAT Proof Logs &amp; SMT Solvers
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <strong>DRAT</strong> (<em>Deletion Resolution Asymmetric Tautology</em>) logs let tools like{' '}
                    <code>drat-trim</code> and verified checkers (<code>cake_lpr</code>) double-check UNSAT answers
                    without trusting the solver&apos;s code. <strong>SMT</strong> (
                    <em>Satisfiability Modulo Theories</em>) solvers like <code>Z3</code> and <code>cvc5</code> attach
                    First-Order theories (bitvectors, arrays, arithmetic) onto a CDCL core.
                  </p>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every concept you learned in Chapter 1 powers today&apos;s industrial verification engines. The log-scale
                chart makes the motivation unmistakable: even at just <code>n = 30</code> variables, naive truth tables
                and naive distribution hit over a billion items, while Horn-SAT, 2-SAT, and Tseitin stay at ~90!
              </p>
              <p>
                Three engineering breakthroughs turn textbook DPLL into modern solvers like <code>CaDiCaL</code> and{' '}
                <code>Kissat</code>. First, <strong>CDCL</strong> treats every dead end as a mini Resolution proof,
                learning a permanent clause that blocks the same root mistake forever. Second, <strong>2WL</strong>{' '}
                (Two-Watched Literals) avoids scanning long clauses until one of their two watched literals flips False.
                Third, <strong>VSIDS</strong> scores variables involved in recent conflicts higher while decaying old
                scores, keeping the search locked on the hardest bottleneck subproblem.
              </p>
              <p>
                Because million-line solvers can have subtle bugs, they emit <strong>DRAT</strong> proof certificates
                that a tiny, formally verified checker replays to confirm every UNSAT verdict down to{' '}
                <MathFormula tex="\square" />. And when a problem involves integers, arrays, or bitvectors—not just
                booleans—<strong>SMT</strong> solvers like <code>Z3</code> (used in AWS Zelkova to verify cloud IAM
                policies) pair a CDCL skeleton with specialized theory solvers.
              </p>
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
                Use this interactive lab with a <strong>Predict → Observe → Explain</strong> habit: before clicking{' '}
                <strong>Next</strong> on any preset, click your prediction at Step 0, then watch the clause badges on
                the left and the variable chips on the right update step by step.
              </p>
              <ol>
                <li>
                  <strong>Horn Unit Cascade:</strong> notice how <code>C1 = (x1)</code> starts highlighted as{' '}
                  <code>UNIT!</code> and triggers a domino chain across <code>C2 → C3 → C4</code> with zero guesses.
                </li>
                <li>
                  <strong>Symmetric XOR:</strong> watch propagation stall completely at Step 1 because every clause has
                  width 2 and every variable appears in both signs—forcing a speculative branch decision.
                </li>
                <li>
                  <strong>Tseitin Gate (SAT):</strong> notice how pinning input <code>x1 = T</code> and output{' '}
                  <code>g = F</code> drives unit propagation <em>backward</em> to deduce <code>x2 = F</code>!
                </li>
                <li>
                  <strong>Resolution Refutation (UNSAT):</strong> see both search branches collide, then watch
                  Resolution cancel <code>x2</code> twice and <code>x1</code> once to derive the empty clause{' '}
                  <MathFormula tex="\square" />.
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
                Always run the quick counterexample check: plug <code>p = True, q = False</code> into both clauses.{' '}
                <code>C₁ = (T ∨ F) = T</code> and <code>C₂ = (F ∨ T) = T</code>! So the pair is definitely satisfiable—it
                encodes <MathFormula tex="p \oplus q" />—which instantly proves the student&apos;s{' '}
                <MathFormula tex="\square" /> claim cannot be valid.
              </p>
              <p>
                Option <strong>C</strong> nails the exact rule bug: eliminate <em>one</em> pivot pair at a time, keeping
                every other literal intact even when they form <MathFormula tex="(q \lor \neg q)" />. Options{' '}
                <strong>A</strong>, <strong>B</strong>, and <strong>D</strong> invent false restrictions (remember{' '}
                <MathFormula tex="\square" /> means False/contradiction, never True!).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
