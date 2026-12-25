import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';
import { InductionProofTreeLab } from './labs/InductionProofTreeLab';

function WeakInductionDominoSvg() {
  const dominos = [
    { label: 'P(b)', sub: 'Base Case', x: 34, tone: 'ok' as const },
    { label: 'P(b+1)', sub: 'Step b→b+1', x: 174, tone: 'accent' as const },
    { label: 'P(b+2)', sub: 'Step b+1→b+2', x: 314, tone: 'accent' as const },
    { label: 'P(k)', sub: 'Assume IH', x: 492, tone: 'teal' as const },
    { label: 'P(k+1)', sub: 'Prove Next', x: 642, tone: 'ok' as const },
  ];

  return (
    <svg
      viewBox="0 0 820 194"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Weak Mathematical Induction domino chain from Base Case P(b) through Inductive Hypothesis P(k) to P(k+1)"
    >
      <defs>
        <marker id="dom-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="dom-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="792" height="174" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="33" fontSize="12" fontWeight="700" fill="var(--text)">
        Weak Mathematical Induction: Base Anchor P(b) + Universal Step ∀k ≥ b, (P(k) ⇒ P(k + 1))
      </text>

      {dominos.map((d, idx) => {
        const fill =
          d.tone === 'ok'
            ? 'var(--ok-soft)'
            : d.tone === 'teal'
            ? 'var(--teal-soft)'
            : 'var(--accent-soft)';
        const stroke =
          d.tone === 'ok' ? 'var(--ok)' : d.tone === 'teal' ? 'var(--teal)' : 'var(--accent)';
        return (
          <g key={d.label}>
            <rect x={d.x} y="56" width="112" height="78" rx="8" fill={fill} stroke={stroke} strokeWidth="1.7" />
            <text x={d.x + 56} y="88" textAnchor="middle" fontSize="12.5" fontWeight="800" fontFamily="var(--font-mono)" fill={stroke}>
              {d.label}
            </text>
            <text x={d.x + 56} y="110" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="var(--text-secondary)">
              {d.sub}
            </text>
            {idx < 2 && (
              <line x1={d.x + 112} y1="95" x2={d.x + 136} y2="95" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#dom-arr)" />
            )}
            {idx === 3 && (
              <line x1={d.x + 112} y1="95" x2={d.x + 146} y2="95" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#dom-arr-ok)" />
            )}
          </g>
        );
      })}

      {/* Ellipsis between P(b+2) and P(k) */}
      <text x="459" y="100" textAnchor="middle" fontSize="16" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        ···
      </text>

      <text x="410" y="164" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Inductive Hypothesis (IH) assumes P(k) for one fixed k ≥ b solely to deduce P(k + 1)—zero circularity!
      </text>
    </svg>
  );
}

function WeakVsStrongSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Weak Induction depending only on P(k) versus Strong Induction depending on any earlier P(j) for b <= j <= k"
    >
      <defs>
        <marker id="ws-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ws-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Weak Induction */}
      <rect x="14" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="11.8" fontWeight="700" fill="var(--accent)">
        A. Weak Induction: Single-Step Lookback (k → k + 1)
      </text>
      <text x="30" y="50" fontSize="9.8" fill="var(--text-muted)">
        IH gives ONLY P(k) to prove P(k + 1)
      </text>

      {[
        { lbl: 'P(b)', x: 34, active: false },
        { lbl: '...', x: 108, active: false },
        { lbl: 'P(k−1)', x: 176, active: false },
        { lbl: 'P(k)', x: 254, active: true },
        { lbl: 'P(k+1)', x: 326, active: true },
      ].map((n) => (
        <g key={`w-${n.lbl}`}>
          <rect
            x={n.x}
            y="84"
            width="58"
            height="36"
            rx="6"
            fill={n.active ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
            stroke={n.active ? 'var(--accent)' : 'var(--border-strong)'}
            strokeWidth="1.4"
          />
          <text
            x={n.x + 29}
            y="106"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--text)"
          >
            {n.lbl}
          </text>
        </g>
      ))}
      <path d="M 283 84 C 283 62, 355 62, 355 81" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#ws-arr-accent)" />
      <text x="207" y="156" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Great for sums ∑, products, 2ⁿ &gt; n², +1 increments
      </text>

      {/* Right: Strong Induction */}
      <rect x="420" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="33" fontSize="11.8" fontWeight="700" fill="var(--ok)">
        B. Strong Induction: Full Prefix (∀j ∈ [b..k], P(j) ⇒ P(k+1))
      </text>
      <text x="436" y="50" fontSize="9.8" fill="var(--text-muted)">
        IH unlocks ALL earlier values: ⌊n/2⌋, factors a·b, k−3
      </text>

      {[
        { lbl: 'P(b)', x: 438 },
        { lbl: 'P(⌊k/2⌋)', x: 510 },
        { lbl: 'P(k−3)', x: 590 },
        { lbl: 'P(k)', x: 662 },
        { lbl: 'P(k+1)', x: 734 },
      ].map((n, idx) => (
        <g key={`s-${n.lbl}`}>
          <rect
            x={n.x}
            y="84"
            width="62"
            height="36"
            rx="6"
            fill={idx === 4 ? 'var(--ok-soft)' : 'var(--teal-soft)'}
            stroke={idx === 4 ? 'var(--ok)' : 'var(--teal)'}
            strokeWidth="1.4"
          />
          <text
            x={n.x + 31}
            y="106"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--text)"
          >
            {n.lbl}
          </text>
        </g>
      ))}
      <path d="M 541 84 C 570 55, 730 55, 765 81" fill="none" stroke="var(--ok)" strokeWidth="1.9" markerEnd="url(#ws-arr-ok)" />
      <path d="M 621 84 C 650 64, 730 64, 765 81" fill="none" stroke="var(--ok)" strokeWidth="1.9" markerEnd="url(#ws-arr-ok)" />
      <text x="613" y="156" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Essential for MergeSort T(n/2), prime factoring, postage
      </text>
    </svg>
  );
}

function StructuralInductionTreeSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Structural Induction on an Expression Abstract Syntax Tree maps Leaf constructors to Base Cases and Node constructors to Inductive Steps"
    >
      <defs>
        <marker id="str-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="str-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="792" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="33" fontSize="12" fontWeight="700" fill="var(--text)">
        Structural Induction on Algebraic Data Types (ADTs) &amp; Abstract Syntax Trees (ASTs)
      </text>

      {/* Left: Inductive Grammar */}
      <rect x="30" y="50" width="330" height="142" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="46" y="72" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        Inductive Definition (Grammar / Enum)
      </text>
      <text x="46" y="96" fontSize="10.4" fontFamily="var(--font-mono)" fill="var(--text)">
        Expr ::= Lit(n: int)
      </text>
      <text x="46" y="116" fontSize="10.4" fontFamily="var(--font-mono)" fill="var(--text)">
        {'       | Var(x: str)'}
      </text>
      <text x="46" y="136" fontSize="10.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        {'       | Add(e₁: Expr, e₂: Expr)'}
      </text>
      <text x="46" y="156" fontSize="10.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        {'       | Mul(e₁: Expr, e₂: Expr)'}
      </text>
      <text x="46" y="179" fontSize="9.6" fill="var(--text-muted)">
        Finite trees built bottom-up from atomic leaves
      </text>

      {/* Right: Proof Tree Mapping */}
      <rect x="460" y="50" width="330" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="625" y="70" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Prove P(Add(e₁, e₂)) &amp; P(Mul(e₁, e₂))
      </text>
      <text x="625" y="85" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Inductive Constructors (combine subtree properties)
      </text>

      <rect x="460" y="142" width="154" height="50" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="537" y="164" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        IH: P(e₁) &amp; P(e₂)
      </text>
      <text x="537" y="180" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Immediate sub-ASTs
      </text>

      <rect x="636" y="142" width="154" height="50" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="713" y="164" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Base: Lit(n), Var(x)
      </text>
      <text x="713" y="180" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Zero recursive children
      </text>

      <line x1="537" y1="142" x2="575" y2="96" stroke="var(--ok)" strokeWidth="1.9" markerEnd="url(#str-arr-ok)" />
      <line x1="713" y1="142" x2="675" y2="96" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#str-arr)" />

      {/* Center arrow */}
      <line x1="362" y1="121" x2="452" y2="121" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#str-arr)" />
      <text x="407" y="112" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        1-to-1 cases
      </text>
    </svg>
  );
}

export const inductionAndStructuralProofsTopic: Topic = {
  id: 'induction-and-structural-proofs',
  number: '2.2',
  title: 'Mathematical Induction, Well-Ordering & Structural Induction',
  summary:
    'Master Weak Induction, Strong (Complete) Induction, and the Well-Ordering Principle (WOP), dissect classic induction fallacies, and scale proof by induction to Abstract Syntax Trees (ASTs), recursive data types, and mechanized verification (Lean 4, Rocq, Dafny, TLA+).',
  status: 'ready',
  sections: [
    {
      id: 'weak-strong-induction-and-wop',
      number: '2.2.1',
      title: 'Weak Induction, Strong Induction & The Well-Ordering Principle',
      depth: 'mechanism',
      summary:
        'Prove statements over all n ≥ b via Weak vs. Strong Induction, catch missing-base and overlap-collapse bugs, and relate induction to the Well-Ordering Principle (WOP) for loop termination.',
      prerequisites: [
        'Topic 2.1 (Direct, Contrapositive & Contradiction proofs)',
      ],
      terms: [
        'Weak Mathematical Induction',
        'Inductive Hypothesis (IH)',
        'Strong (Complete) Induction',
        'Well-Ordering Principle (WOP)',
        'Loop Termination Variant',
      ],
      slides: [
        {
          id: 'weak-induction-domino-model',
          title: 'Weak Mathematical Induction: Base Case & Inductive Step',
          subtitle: 'Establishing ∀n ≥ b, P(n) via P(b) and the single-step implication P(k) ⇒ P(k + 1) using the Inductive Hypothesis (IH)',
          tag: 'Mechanism · Weak Induction',
          fragments: 2,
          takeaway:
            'Weak Induction proves P(n) for every integer n ≥ b by anchoring one Base Case P(b) and proving the universal implication ∀k ≥ b, P(k) ⇒ P(k + 1) without circularity.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <WeakInductionDominoSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Assuming the Inductive Hypothesis (IH) Is Not Circular</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      You are <em>not</em> assuming <MathFormula tex="\forall n, P(n)" />! In the Inductive Step,{' '}
                      <MathFormula tex="k \ge b" /> is one arbitrary fixed integer, and you prove the{' '}
                      <strong>implication</strong> <MathFormula tex="P(k) \Rightarrow P(k + 1)" /> directly: assume{' '}
                      <MathFormula tex="P(k)" /> holds for that <MathFormula tex="k" />, then deduce{' '}
                      <MathFormula tex="P(k + 1)" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Worked Template: Sum of First n Integers
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Let <MathFormula tex="P(n): \sum_{i=1}^{n} i = \frac{n(n+1)}{2}" />. <strong>Base (<MathFormula tex="n=1" />):</strong>{' '}
                      <MathFormula tex="1 = \frac{1\cdot 2}{2}" /> ✓. <strong>Step:</strong>{' '}
                      <MathFormula tex="\sum_{i=1}^{k+1} i = \left(\sum_{i=1}^k i\right) + (k+1) \stackrel{\text{IH}}{=} \frac{k(k+1)}{2} + (k+1) = \frac{(k+1)(k+2)}{2}" /> ✓.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the Base Case does not need to be <MathFormula tex="n = 0" /> or{' '}
                <MathFormula tex="n = 1" />: to prove <MathFormula tex="2^n &gt; n^2" /> for all{' '}
                <MathFormula tex="n \ge 5" />, the Base Case is <MathFormula tex="n = 5" /> (<MathFormula tex="32 &gt; 25" />),
                and the Inductive Step runs for <MathFormula tex="k \ge 5" />.
              </p>
              <Callout kind="invariant" title="Proving Loop Invariants = Weak Induction on Iteration Count">
                Every loop-invariant proof in algorithms (Ch. 1 of Algorithms) is literally Weak Mathematical Induction on
                the iteration counter <MathFormula tex="t = 0, 1, 2, \dots" />: <em>Initialization</em> is the Base Case{' '}
                <MathFormula tex="P(0)" />, and <em>Maintenance</em> is the Inductive Step{' '}
                <MathFormula tex="P(t) \Rightarrow P(t + 1)" />!
              </Callout>
            </>
          ),
          terms: ['Weak Mathematical Induction', 'Inductive Hypothesis (IH)'],
          references: [
            {
              label: 'Discrete Mathematics and Its Applications (8th ed.), Ch. 5.1',
              authors: 'Rosen, K. H.',
              venue: 'McGraw-Hill',
              year: 2019,
            },
            {
              label: 'Mathematics for Computer Science (MIT 6.042J), Ch. 5.1',
              authors: 'Lehman, E., Leighton, F. T., & Meyer, A. R.',
              venue: 'MIT OpenCourseWare',
              year: 2018,
            },
          ],
        },
        {
          id: 'weak-induction-pitfalls-horses',
          title: 'Induction Fallacies: Boundary Gaps & "All Horses Are the Same Color"',
          subtitle: 'How a valid-looking inductive step fails when k = 1 → 2 has zero overlap or the base case is false',
          tag: 'Mechanism · Fallacy Audit',
          fragments: 1,
          takeaway:
            'An inductive proof fails if either (1) the Base Case is false/skipped, or (2) the Inductive Step silently breaks at a boundary like k = 1 ⇒ k + 1 = 2.',
          visual: (
            <div className="lab-grid-2" style={{ alignItems: 'start' }}>
              <Derivation
                title="Dissecting Pólya’s Horse Fallacy: Where P(k) ⇒ P(k + 1) Breaks"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Base Case P(1): True!',
                    tex: '|H| = 1 \\implies \\text{all horses in } H \\text{ share 1 color } \\checkmark',
                    note: 'A singleton set {h₁} trivially contains only one color. No bug yet.',
                  },
                  {
                    label: 'Claimed Inductive Step P(k) ⇒ P(k + 1)',
                    tex: 'A = \\{h_1, \\dots, h_k\\}, \\; B = \\{h_2, \\dots, h_{k+1}\\} \\implies |A|=|B|=k',
                    note: 'By IH on k, all horses in A have one color, and all horses in B have one color.',
                  },
                  {
                    label: 'Hidden Assumption: Overlap A ∩ B ≠ ∅',
                    tex: 'A \\cap B = \\{h_2, \\dots, h_k\\} \\;\\text{links } h_1 \\text{ and } h_{k+1} \\; (\\text{ONLY if } k \\ge 2!)',
                    note: 'For k ≥ 2, A ∩ B has size k − 1 ≥ 1, so the middle horses glue A and B to the same color.',
                  },
                  {
                    label: 'Failure at k = 1 ⇒ k + 1 = 2 (⊥)',
                    tex: 'k = 1 \\implies A = \\{h_1\\},\\; B = \\{h_2\\} \\implies A \\cap B = \\emptyset!',
                    note: 'The chain snaps right after P(1)! Because P(1) does NOT imply P(2), P(2), P(3), … are never proven.',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Two Classic Software/Math Induction Bugs
                  </div>
                  <div
                    className="panel-box"
                    style={{ background: 'var(--bg-subtle)', padding: '0.55rem 0.7rem', fontSize: '0.8rem' }}
                  >
                    <strong>1. Off-by-One Step Domain:</strong> Just like the Horse Fallacy breaks at{' '}
                    <MathFormula tex="k = 1 \to 2" />, recursive algorithms often break on empty or 1-element slices
                    when the inductive step implicitly assumes <MathFormula tex="n \ge 2" />!
                  </div>
                  <div
                    className="panel-box"
                    style={{ background: 'var(--bg-subtle)', padding: '0.55rem 0.7rem', fontSize: '0.8rem' }}
                  >
                    <strong>2. Unchecked Base Case:</strong> Claim{' '}
                    <MathFormula tex="1 + 3 + \dots + (2n-1) = n^2 + 1" /> satisfies the Inductive Step{' '}
                    <MathFormula tex="(k^2 + 1) + (2k + 1) = (k+1)^2 + 1" /> for <em>every</em>{' '}
                    <MathFormula tex="k \ge 1" />, yet is false for every <MathFormula tex="n" /> because{' '}
                    <MathFormula tex="P(1)" /> fails (<MathFormula tex="1 \neq 2" />)!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                George Pólya’s "All Horses Are the Same Color" paradox is the single best litmus test for induction rigor:
                every line of the step looks airtight for "generic <MathFormula tex="k" />", yet fails when{' '}
                <MathFormula tex="k" /> equals the base value <MathFormula tex="1" />! Always verify explicitly that your
                inductive step covers the <em>very first</em> transition out of your base cases.
              </p>
            </>
          ),
          terms: ['Weak Mathematical Induction', 'Inductive Hypothesis (IH)'],
        },
        {
          id: 'strong-induction-complete-history',
          title: 'Strong (Complete) Induction: Depending on Any Prefix j ≤ k',
          subtitle: 'Why prime factorization, postage-stamp bounds, and MergeSort recurrences need the full Inductive Hypothesis (IH) prefix [b .. k]',
          tag: 'Mechanism · Strong Induction',
          fragments: 2,
          takeaway:
            'Strong Induction assumes ∀j ∈ [b..k], P(j) when proving P(k + 1)—giving the prover access to arbitrary earlier subproblems (like ⌊n/2⌋ or divisors a, b ≤ k) while remaining logically equivalent to Weak Induction.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <WeakVsStrongSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Prime Factorization Existence (n ≥ 2)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>Base:</strong> <MathFormula tex="n = 2" /> is prime ✓. <strong>Step:</strong> Assume all{' '}
                      <MathFormula tex="2 \le j \le k" /> factor into primes. For <MathFormula tex="k + 1" />, either it
                      is prime (done) or <MathFormula tex="k + 1 = a \cdot b" /> with{' '}
                      <MathFormula tex="2 \le a, b \le k" />. Since <MathFormula tex="a, b" /> are <em>far smaller</em>{' '}
                      than <MathFormula tex="k" />, Strong IH factors both <MathFormula tex="a" /> and{' '}
                      <MathFormula tex="b" />, so their product factors <MathFormula tex="k + 1" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. MergeSort Recurrence &amp; Multi-Base Postage
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Divide-and-conquer recurrences like MergeSort{' '}
                      <MathFormula tex="T(n) = T(\lfloor n/2 \rfloor) + T(\lceil n/2 \rceil) + cn" /> jump back to{' '}
                      <MathFormula tex="\approx n/2" />, not <MathFormula tex="n - 1" />! Similarly, proving{' '}
                      <MathFormula tex="n \ge 12" /> cents from 4¢ and 5¢ stamps jumps back by 4 (<MathFormula tex="P(k-3) \Rightarrow P(k+1)" />),
                      requiring <strong>4 base cases</strong> (<MathFormula tex="12, 13, 14, 15" />).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A frequent question: <em>"Is Strong Induction a stronger axiom than Weak Induction?"</em> No! Defining{' '}
                <MathFormula tex="Q(k) \equiv \forall j \in [b..k],\, P(j)" /> turns any Strong Induction proof of{' '}
                <MathFormula tex="P" /> into a Weak Induction proof of <MathFormula tex="Q" />. "Strong" refers purely to
                the richer Inductive Hypothesis available inside the step.
              </p>
              <p>
                Remember the <strong>Lookback Rule</strong> for Strong Induction: if your inductive step reaches back{' '}
                <MathFormula tex="d" /> steps (e.g., Fibonacci <MathFormula tex="F(k+1) = F(k) + F(k-1)" /> reaches back{' '}
                <MathFormula tex="d=2" />, or 4¢ stamps reach back <MathFormula tex="d=4" />), you MUST verify{' '}
                <MathFormula tex="d" /> consecutive base cases so the lookback never lands below the domain floor!
              </p>
            </>
          ),
          terms: ['Strong (Complete) Induction', 'Inductive Hypothesis (IH)'],
          references: [
            {
              label: 'The Art of Computer Programming, Vol. 1: Fundamental Algorithms, Sec. 1.2.1',
              authors: 'Knuth, D. E.',
              venue: 'Addison-Wesley',
              year: 1997,
            },
          ],
        },
        {
          id: 'well-ordering-principle-equivalence',
          title: 'The Well-Ordering Principle (WOP) & Loop Termination Variants',
          subtitle: 'Every nonempty subset of ℕ has a least element—powering minimal counterexamples and while-loop termination',
          tag: 'Mechanism · WOP & Termination',
          fragments: 1,
          takeaway:
            'The Well-Ordering Principle (WOP) states every nonempty subset of ℕ has a minimum element; it is logically equivalent to Induction and proves loop termination via a strictly decreasing variant in ℕ.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <StateTrace
                title="Proving Euclidean Algorithm gcd(42, 18) Terminates via a Well-Ordered Variant V = b ∈ ℕ"
                columns={['Variable / Variant', 'State', 'WOP Transition']}
                steps={[
                  {
                    label: 'Init (a=42, b=18)',
                    summary: 'Loop invariant: gcd(a, b) = gcd(42, 18) and variant V = b = 18 ∈ ℕ.',
                    state: { a: '42', b: '18', 'Variant V = b ∈ ℕ': '18' },
                  },
                  {
                    label: 'Iter 1 (42 mod 18 = 6)',
                    summary: '(a, b) ← (18, 6). Remainder r = a mod b satisfies 0 ≤ r < b, so V strictly drops!',
                    state: { a: '18', b: '6', 'Variant V = b ∈ ℕ': '6' },
                  },
                  {
                    label: 'Iter 2 (18 mod 6 = 0)',
                    summary: '(a, b) ← (6, 0). Variant hits V = 0; loop terminates and returns a = 6!',
                    status: 'ok',
                    state: { a: '6', b: '0', 'Variant V = b ∈ ℕ': '0' },
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  <strong>Three-Way Equivalence (Weak Induction ⇔ Strong Induction ⇔ WOP):</strong> Why does a strictly
                  decreasing variant <MathFormula tex="V \in \mathbb{N}" /> guarantee termination? If the loop ran
                  forever, the set of variant values <MathFormula tex="S = \{V_0, V_1, V_2, \dots\} \subseteq \mathbb{N}" />{' '}
                  would be nonempty yet have <em>no least element</em> (<MathFormula tex="V_{t+1} &lt; V_t" />)—violating{' '}
                  <strong>WOP</strong>! Notice this fails over <MathFormula tex="\mathbb{Z}" /> (can descend{' '}
                  <MathFormula tex="-1, -2, -3, \dots" />) and over <MathFormula tex="\mathbb{R}^+" /> (can halve{' '}
                  <MathFormula tex="1, 1/2, 1/4, \dots" /> forever)!
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the <strong>Well-Ordering Principle (`WOP`)</strong> also reframes the irrationality of{' '}
                <MathFormula tex="\sqrt{2}" /> without ever mentioning <MathFormula tex="\gcd" />: suppose{' '}
                <MathFormula tex="\sqrt{2} \in \mathbb{Q}" />, and let{' '}
                <MathFormula tex="S = \{b \in \mathbb{Z}^+ \mid \exists a \in \mathbb{Z}^+,\, a^2 = 2b^2\}" />. Since{' '}
                <MathFormula tex="S \neq \emptyset" />, by `WOP` choose the <em>smallest</em> denominator{' '}
                <MathFormula tex="b_0 \in S" /> (with partner <MathFormula tex="a_0" />). Because <MathFormula tex="a_0" />{' '}
                is even (<MathFormula tex="a_0 = 2k" />), <MathFormula tex="b_0^2 = 2k^2" /> so <MathFormula tex="b_0" />{' '}
                is also even (<MathFormula tex="b_0 = 2m" />), yielding <MathFormula tex="k^2 = 2m^2" />—meaning{' '}
                <MathFormula tex="m = b_0 / 2 \in S" /> with <MathFormula tex="m &lt; b_0" />, contradicting minimality!
              </p>
              <Callout kind="pitfall" title="Floating-Point Termination Bug">
                Using a floating-point variable <code>x &gt; 0</code> updated by <code>x *= 0.5</code> is{' '}
                <em>not</em> well-ordered in mathematical <MathFormula tex="\mathbb{R}^+" /> (and in IEEE 754 can stall
                on subnormals or precision rounding if adding/subtracting small deltas). Always prove termination with a
                bounded integer or lexicographic <MathFormula tex="\mathbb{N}^k" /> variant!
              </Callout>
            </>
          ),
          terms: ['Well-Ordering Principle (WOP)', 'Loop Termination Variant'],
        },
        {
          id: 'check-weak-strong-wop',
          title: 'Diagnostic Check: Strong Induction Base Cases & Well-Ordering Principle (WOP)',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.2.1',
          takeaway:
            'When a Strong Induction step constructs P(k + 1) from P(k + 1 − d), you must prove d consecutive base cases so the lookback never falls below the threshold.',
          visual: (
            <CheckQuestion
              scenario="You want to prove by Strong Induction that every integer amount n ≥ 8 cents can be formed using only 3¢ and 5¢ coins, using the inductive step: 'Add one 3¢ coin to a solution for (k + 1) − 3 = k − 2.'"
              prompt="Which exact set of base cases makes this Strong Induction proof completely sound for all n ≥ 8?"
              options={[
                {
                  id: 'a',
                  label: 'Base cases n = 8, 9, 10 (three consecutive values: 8 = 3+5, 9 = 3+3+3, 10 = 5+5)',
                  detail: 'Then for every k + 1 ≥ 11, lookback k − 2 ≥ 8 falls squarely inside the verified prefix.',
                },
                {
                  id: 'b',
                  label: 'Base case n = 8 only (8 = 3 + 5)',
                  detail: 'One base case suffices for Strong Induction because the Inductive Hypothesis (IH) covers all j ≤ k.',
                },
                {
                  id: 'c',
                  label: 'Base cases n = 3 and n = 5',
                  detail: 'Start from the two coin denominations and induct upward.',
                },
                {
                  id: 'd',
                  label: 'Base cases n = 8, 9, 10, 11, 12 (five consecutive values)',
                  detail: 'You must always match the larger coin denomination (5¢).',
                },
              ]}
              correctId="a"
              explanation="Because the inductive step subtracts 3 (jumping from k − 2 to k + 1), the first value k + 1 not directly reachable from n ≥ 8 would be 9 (k − 2 = 6 < 8) and 10 (k − 2 = 7 < 8). Once n = 8, 9, and 10 are verified as base cases, every k + 1 ≥ 11 has k − 2 ≥ 8 inside the Strong Inductive Hypothesis!"
            />
          ),
          notes: (
            <>
              <p>
                Notice Option B’s trap: if you only prove <MathFormula tex="n = 8" />, then at{' '}
                <MathFormula tex="k + 1 = 9" /> your lookback asks for <MathFormula tex="P(6)" />—which is false! Option
                C fails at <MathFormula tex="n = 4" /> and <MathFormula tex="n = 7" />, and Option D over-proves (you could
                also use 5 base cases with +5¢ steps, or 3 base cases with +3¢ steps—3 is minimal for +3¢).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'structural-induction-asts-protocols',
      number: '2.2.2',
      title: 'Structural Induction on ASTs, Binary Trees & Recursive Protocols',
      depth: 'internals',
      summary:
        'Move beyond integers: prove invariants on Algebraic Data Types (ADTs), Abstract Syntax Trees (ASTs), full binary trees (L = I + 1), compiler constant folding, and recursive protocols—including strengthening the Inductive Hypothesis (IH).',
      prerequisites: [
        'Section 2.2.1 (Weak & Strong Induction, Well-Ordering Principle)',
      ],
      terms: [
        'Structural Induction',
        'Algebraic Data Type (ADT)',
        'Abstract Syntax Tree (AST)',
        'Inductive Hypothesis Strengthening',
      ],
      slides: [
        {
          id: 'structural-induction-adt-schema',
          title: 'Structural Induction on Algebraic Data Types (ADTs) & Abstract Syntax Trees (ASTs)',
          subtitle: 'Proving ∀x ∈ T, P(x) directly from recursive data constructors using an Inductive Hypothesis (IH) on immediate subtrees',
          tag: 'Internals · Structural Induction',
          fragments: 2,
          takeaway:
            'Structural Induction proves a property P across an inductively defined set (lists, binary trees, ASTs, grammars) by proving P on every base constructor and showing every recursive constructor preserves P given the IH on its immediate children.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <StructuralInductionTreeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Connection to Strong Induction on AST Depth</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Why is Structural Induction sound? Every finite <strong>AST</strong> node has strictly greater
                      height (and node count) than each of its immediate children <MathFormula tex="e_1, e_2" />. So
                      assuming <MathFormula tex="P(e_1)" /> and <MathFormula tex="P(e_2)" /> is simply Strong Induction
                      over tree height—without cluttering your proof with explicit integer height variables!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Where Computer Science Uses Structural Induction Daily
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Compilers prove optimizer passes preserve program semantics across every expression{' '}
                      <code>Expr</code>; programming-language designers prove Type Safety (Progress + Preservation) by
                      induction on typing derivations; parsers prove balanced-bracket invariants on context-free
                      grammars.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Rod Burstall (1969) popularized Structural Induction in computer science specifically to reason about
                recursive functions over Lisp lists and expression trees without translating every tree into a clumsy
                integer encoding first.
              </p>
              <Callout kind="invariant" title="Well-Foundedness Requirement: Finite Trees Only">
                Structural Induction applies to <em>inductive</em> (finite, well-founded) data structures built bottom-up
                from base constructors. Infinite streams or cyclic pointer graphs lack base leaves and require{' '}
                <em>coinduction</em> (bisimulation) instead!
              </Callout>
            </>
          ),
          terms: ['Structural Induction', 'Algebraic Data Type (ADT)', 'Abstract Syntax Tree (AST)'],
          references: [
            {
              label: 'Proving Properties of Programs by Structural Induction',
              authors: 'Burstall, R. M.',
              venue: 'The Computer Journal, 12(1), pp. 41–48',
              year: 1969,
            },
            {
              label: 'Types and Programming Languages, Ch. 3',
              authors: 'Pierce, B. C.',
              venue: 'MIT Press',
              year: 2002,
            },
          ],
        },
        {
          id: 'full-binary-tree-and-ast-proof',
          title: 'Worked Structural Proofs: Full Binary Trees (L = I + 1) & Abstract Syntax Tree (AST) Constant Folding',
          subtitle: 'Constructor-by-constructor proofs with an Inductive Hypothesis (IH) for tree geometry and compiler optimization soundness',
          tag: 'Internals · Worked AST Proofs',
          fragments: 1,
          takeaway:
            'In a Full Binary Tree, Leaf gives 1 = 0 + 1 and Node(T_L, T_R) sums both sub-tree IHs plus 1 root; in an AST constant folder, applying the IH to folded children preserves eval(fold(e)) == eval(e).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Derivation
                title="Structural Proof: ∀ Full Binary Tree T, Leaves L(T) = Internal(T) + 1"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Base Constructor: T = Leaf(v)',
                    tex: 'L(\\text{Leaf}) = 1, \\quad I(\\text{Leaf}) = 0 \\implies 1 = 0 + 1 \\; \\checkmark',
                    note: 'A single leaf node has 1 leaf and 0 internal nodes.',
                  },
                  {
                    label: 'Inductive Constructor: T = Node(T_L, T_R) — State IH',
                    tex: '\\text{IH: } L(T_L) = I(T_L) + 1 \\quad \\land \\quad L(T_R) = I(T_R) + 1',
                    note: 'Assume the invariant holds for both immediate subtrees T_L and T_R.',
                  },
                  {
                    label: 'Combine Counts at Root Node',
                    tex: 'L(T) = L(T_L) + L(T_R) = (I(T_L) + 1) + (I(T_R) + 1) = (I(T_L) + I(T_R) + 1) + 1 = I(T) + 1',
                    note: 'Because the root adds 1 new internal node (I(T) = I(T_L) + I(T_R) + 1), the invariant closes cleanly! QED.',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <CodeWalkthrough
                  title="Compiler Optimization Soundness: Structural Induction on AST Constant Folding"
                  filename="ast_const_fold.py"
                  language="python"
                  code={`def const_fold(e: Expr) -> Expr:
    match e:
        case Lit(_) | Var(_): return e                       # Base cases: unchanged
        case Add(left, right):
            l2 = const_fold(left)                            # By IH: eval(l2, env) == eval(left, env)
            r2 = const_fold(right)                           # By IH: eval(r2, env) == eval(right, env)
            if isinstance(l2, Lit) and isinstance(r2, Lit):
                return Lit(l2.val + r2.val)                  # Soundness: eval(Lit(a+b)) == a + b
            return Add(l2, r2)                               # Soundness: eval(l2) + eval(r2) == eval(left) + eval(right)`}
                  steps={[
                    {
                      title: '1. Base Constructors (Lit, Var)',
                      lines: [3],
                      tag: 'Base Case',
                      explanation:
                        'const_fold returns e unchanged on Lit and Var leaves, so eval(const_fold(e), env) == eval(e, env) trivially.',
                    },
                    {
                      title: '2. Apply Structural IH to Recursive Sub-ASTs',
                      lines: [5, 6],
                      tag: 'Inductive Step',
                      explanation:
                        'Because left and right are strictly smaller sub-ASTs of Add(left, right), the Structural IH guarantees eval(l2, env) == eval(left, env) and eval(r2, env) == eval(right, env).',
                    },
                    {
                      title: '3. Verify Constant-Fold & Fallback Branches',
                      lines: [7, 8, 9],
                      tag: 'Semantic Preservation',
                      explanation:
                        'If both folded subtrees are Lit, eval(Lit(l2.val + r2.val)) = l2.val + r2.val = eval(l2) + eval(r2) = eval(left) + eval(right). Otherwise Add(l2, r2) evaluates identically by IH!',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <MathFormula tex="L(T) = I(T) + 1" /> matters in systems and algorithms: in a binary expression
                tree or Huffman tree with <MathFormula tex="n" /> leaves (symbols), there are always{' '}
                <MathFormula tex="n - 1" /> internal operators and <MathFormula tex="2n - 1" /> total nodes—fixing the
                exact memory allocation budget up front!
              </p>
              <p>
                In real compilers, constant folding (plus algebraic identities like <code>Mul(e, Lit(0)) -&gt; Lit(0)</code>)
                is proven sound by this exact structural induction pattern—just remember in languages with side effects
                or division-by-zero, <code>Mul(div_by_zero(), Lit(0))</code> is <em>not</em> sound to fold away unless
                expressions are pure!
              </p>
            </>
          ),
          terms: ['Structural Induction', 'Abstract Syntax Tree (AST)'],
        },
        {
          id: 'recursive-protocols-and-strengthening',
          title: 'Strengthening the Inductive Hypothesis (IH) & Recursive Protocol Invariants',
          subtitle: 'Paradoxically, proving a stronger, generalized statement makes the inductive step easier to close',
          tag: 'Internals · IH Strengthening',
          fragments: 2,
          takeaway:
            'When a direct Inductive Hypothesis is too weak to match recursive call arguments (like an accumulator or tree-protocol path context), generalize the theorem statement so the IH carries the missing parameter.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CodeWalkthrough
                title="Why Accumulator Proofs Need a Strengthened Inductive Hypothesis (IH)"
                filename="tail_rev_proof.rs"
                language="rust"
                code={`// Tail-recursive list reversal: rev_acc(xs, acc)
fn rev_acc<T: Clone>(xs: &[T], mut acc: Vec<T>) -> Vec<T> {
    match xs.split_first() {
        None => acc,                                // Base: [] -> acc
        Some((head, rest)) => {
            acc.insert(0, head.clone());            // Prepend head onto acc
            rev_acc(rest, acc)                      // Recursive call changes BOTH args!
        }
    }
}
// Naive goal:       rev_acc(xs, []) == rev(xs)         <-- FAILS! IH only knows acc = []!
// Strengthened IH:  ∀acc, rev_acc(xs, acc) == rev(xs) ++ acc  <-- CLOSES IMMEDIATELY!`}
                steps={[
                  {
                    title: '1. Why Naive Goal rev_acc(xs, []) == rev(xs) Fails',
                    lines: [6, 7, 11],
                    tag: 'Weak IH Trap',
                    explanation:
                      'On Cons(head, rest), the recursive call is rev_acc(rest, [head]), NOT rev_acc(rest, [])! An IH restricted to acc == [] cannot say anything about rev_acc(rest, [head]).',
                  },
                  {
                    title: '2. Strengthen the Statement with ∀acc',
                    lines: [4, 12],
                    tag: 'Generalized IH',
                    explanation:
                      'Prove ∀acc, rev_acc(xs, acc) == rev(xs) ++ acc by structural induction on xs! Base []: acc == [] ++ acc. Step: rev_acc(rest, head :: acc) == rev(rest) ++ [head] ++ acc == rev(head :: rest) ++ acc! Then specialize acc = [] at the end.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. The Generalization Paradox</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Strengthening an invariant adds proof work in the Base Case, <strong>but gives you a much
                      stronger weapon</strong> in the Inductive Step! Example: trying to prove{' '}
                      <MathFormula tex="\sum_{i=1}^n \frac{1}{i^2} &lt; 2" /> directly fails at{' '}
                      <MathFormula tex="2 + \frac{1}{(k+1)^2} \not&lt; 2" />, whereas strengthening to{' '}
                      <MathFormula tex="\sum_{i=1}^n \frac{1}{i^2} \le 2 - \frac{1}{n}" /> closes cleanly!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Recursive Tree Broadcast / Aggregate Protocols
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      In a spanning-tree reduction protocol (convergecast), each node computes{' '}
                      <code>agg(Node(T_L, T_R)) = combine(val, agg(T_L), agg(T_R))</code>. Proving the protocol
                      computes the global sum/max requires strengthening the <code>IH</code> to cover{' '}
                      <em>every subtree</em> rooted at any node, not just the global root!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Strengthening the Inductive Hypothesis is the #1 skill separating routine textbook exercises from real
                systems verification. Whenever your Inductive Step gets stuck with an expression like{' '}
                <MathFormula tex="f(x, y)" /> where your `IH` only covers <MathFormula tex="f(x, 0)" />, quantify over{' '}
                <MathFormula tex="\forall y" />!
              </p>
            </>
          ),
          terms: ['Inductive Hypothesis Strengthening', 'Structural Induction'],
        },
        {
          id: 'check-structural-induction',
          title: 'Diagnostic Check: Structural Induction & Inductive Hypothesis (IH) Strengthening',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.2.2',
          takeaway:
            'In Structural Induction on Node(T_L, T_R), the IH applies ONLY to the immediate subtrees T_L and T_R; when a recursive function passes an extra accumulator, generalize the IH across ∀acc.',
          visual: (
            <CheckQuestion
              scenario="An engineer proves by Structural Induction that a tail-recursive tree-node counter count(T, acc) returns size(T) + acc. Base case: count(Leaf, acc) = 1 + acc = size(Leaf) + acc."
              prompt="In the inductive case T = Node(T_L, T_R) where count(Node(T_L, T_R), acc) = count(T_R, count(T_L, acc + 1)), why is quantifying ∀acc in the IH essential?"
              options={[
                {
                  id: 'a',
                  label: 'Because T_L and T_R might share pointers in a cyclic graph rather than a finite tree',
                  detail: 'Structural induction requires pointer-aliasing checks in the base case.',
                },
                {
                  id: 'b',
                  label: 'Because count(Leaf, acc) cannot be computed without knowing the height of the root',
                  detail: 'Leaf nodes depend on the global depth parameter.',
                },
                {
                  id: 'c',
                  label: 'Because the inner call passes acc + 1 and the outer call passes count(T_L, acc + 1)—so the IH must hold for arbitrary accumulator values, not just acc = 0',
                  detail: 'With ∀acc, count(T_L, acc + 1) = size(T_L) + acc + 1, then count(T_R, ...) = size(T_R) + size(T_L) + acc + 1 = size(T) + acc.',
                },
                {
                  id: 'd',
                  label: 'Because Weak Induction on integers is faster than Structural Induction on trees',
                  detail: 'Tree proofs must always be rewritten as Weak Induction over node indices.',
                },
              ]}
              correctId="c"
              explanation="If the theorem only stated count(T, 0) = size(T), the IH could not evaluate count(T_L, 1) or count(T_R, count(T_L, 1))! Quantifying ∀acc gives count(T_L, acc + 1) = size(T_L) + acc + 1 by IH on T_L, and plugging that into IH on T_R yields size(T_R) + size(T_L) + acc + 1 = size(Node(T_L, T_R)) + acc."
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the algebra locks together once <MathFormula tex="\forall \text{acc}" /> is in the
                hypothesis—literally one substitution per recursive call!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'mechanized-induction-and-lab',
      number: '2.2.3',
      title: 'Mechanized Proof Verification SOTA & InductionProofTreeLab',
      depth: 'sota',
      summary:
        'Connect mathematical and structural induction to modern verification systems—Lean 4, Rocq (Coq), Dafny with Satisfiability Modulo Theories (SMT), and Temporal Logic of Actions (TLA+)—then diagnose live proof trees in InductionProofTreeLab.',
      prerequisites: [
        'Section 2.2.1 (Weak, Strong & WOP)',
        'Section 2.2.2 (Structural Induction on ASTs & IH Strengthening)',
      ],
      terms: [
        'Proof Assistant (Lean 4 / Rocq)',
        'Satisfiability Modulo Theories (SMT)',
        'Inductive Invariant (TLA+)',
      ],
      slides: [
        {
          id: 'mechanized-induction-sota',
          title: 'State of the Art: Mechanized Induction in Lean 4, Rocq, Dafny & TLA+',
          subtitle: 'How modern proof checkers verify Structural Induction on Abstract Syntax Trees (ASTs), Satisfiability Modulo Theories (SMT) termination, and Temporal Logic of Actions (TLA+) invariants',
          tag: 'SOTA · Formal Verification',
          fragments: 3,
          takeaway:
            'Modern formal verification automates and kernel-checks Chapter 2 induction: Lean 4/Rocq enforce structural recursion on ASTs, Dafny checks WOP termination metrics via SMT, and TLA+ scales IH strengthening to distributed protocols.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)', padding: '0.55rem 0.75rem', fontSize: '0.82rem' }}>
                <strong>From Paper Proofs to Machine-Checked Kernels:</strong> Every modern verifier enforces the same
                two laws from this chapter—a valid <strong>Inductive Hypothesis (IH)</strong> on smaller structures
                and a <strong>Well-Ordering Principle (WOP)</strong> termination argument so no circular proof can slip
                through.
              </div>
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Lean 4 &amp; Rocq (Coq): AST Proofs</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Dependent type theories check structural induction on <code>inductive</code> types directly in a
                      small trusted kernel. Flagship proof: <strong>CompCert</strong> (Leroy, 2009) verified every C
                      compiler pass over intermediate <strong>Abstract Syntax Trees (ASTs)</strong> using structural
                      induction in Rocq; Lean 4 powers Mathlib and AI-assisted theorem proving.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Dafny &amp; SMT Solvers (Z3)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Verification-aware languages like <strong>Dafny</strong> compile Weak/Strong Induction
                      conditions and <code>decreases</code> termination measures (WOP on{' '}
                      <MathFormula tex="\mathbb{N}^k" />) into logic formulas discharged automatically by{' '}
                      <strong>Satisfiability Modulo Theories (SMT)</strong> solvers such as Z3.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. TLA+ Inductive Invariants
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      In <strong>Temporal Logic of Actions (TLA+)</strong>—used at AWS for S3, DynamoDB, and Raft—proving
                      safety across unbounded executions means strengthening a safety property into an{' '}
                      <em>Inductive Invariant</em> <MathFormula tex="Inv" />:{' '}
                      <MathFormula tex="Init \Rightarrow Inv" /> (Base) and{' '}
                      <MathFormula tex="Inv \land Next \Rightarrow Inv'" /> (Step).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how every real-world verification stack directly implements the concepts in Chapter 2:
              </p>
              <ul>
                <li>
                  <strong>Structural Termination Checking:</strong> Lean 4 and Rocq reject recursive functions unless
                  every recursive call operates on a structurally smaller subterm (or an explicit{' '}
                  <code>termination_by</code> measure in <MathFormula tex="\mathbb{N}" />), preventing non-terminating
                  "proofs" of <code>False</code> (Curry–Howard correspondence!).
                </li>
                <li>
                  <strong>Why TLA+ Requires IH Strengthening:</strong> A raw safety spec like "two nodes never hold the
                  leader lease simultaneously" is almost never inductive on its own (<MathFormula tex="Inv \land Next \Rightarrow Inv'" />{' '}
                  fails from unreachable states); engineers strengthen <MathFormula tex="Inv" /> with quorum and term
                  constraints until the single-step induction closes!
                </li>
              </ul>
            </>
          ),
          terms: [
            'Proof Assistant (Lean 4 / Rocq)',
            'Satisfiability Modulo Theories (SMT)',
            'Inductive Invariant (TLA+)',
          ],
          references: [
            {
              label: 'Formal Verification of a Realistic Compiler (CompCert)',
              authors: 'Leroy, X.',
              venue: 'Communications of the ACM, 52(7), pp. 107–115',
              year: 2009,
            },
            {
              label: 'The Lean 4 Theorem Prover and Programming Language',
              authors: 'de Moura, L. & Ullrich, S.',
              venue: 'CADE-28, Springer LNCS 12699, pp. 625–635',
              year: 2021,
            },
            {
              label: 'Specifying Systems: The TLA+ Language and Tools for Hardware and Software Engineers',
              authors: 'Lamport, L.',
              venue: 'Addison-Wesley',
              year: 2002,
            },
          ],
        },
        {
          id: 'induction-proof-tree-lab',
          title: 'Interactive Lab: Proof-Tree Verifier & Induction Strategy Inspector',
          subtitle: 'Predict the valid induction pattern at Step 0, then inspect base-case spans, dependency edges, and fallacy breaks',
          tag: 'Interactive Lab · Proof Trees',
          takeaway:
            'Sound induction requires matching the base-case span to the inductive step lookback (d consecutive base cases for lookback d), avoiding boundary gaps like k = 1 → 2, and aligning Structural Induction to ADT constructors.',
          visual: <InductionProofTreeLab />,
          notes: (
            <>
              <p>
                Work through all four presets in <strong>Predict–Observe–Explain (POE)</strong> order: commit to a
                prediction at Step 0 before advancing through Base Cases, Step Edges, and the Final Verdict!
              </p>
              <ul>
                <li>
                  <strong>Preset 1 (Postage Stamps ≥ 12¢):</strong> Observe why a 4-cent lookback{' '}
                  <MathFormula tex="P(k-3) \to P(k+1)" /> forces 4 consecutive base cases <MathFormula tex="12..15" />.
                </li>
                <li>
                  <strong>Preset 2 (2ⁿ &gt; n² for n ≥ 5):</strong> Observe why starting at <MathFormula tex="n = 5" />{' '}
                  lets Weak Induction (<MathFormula tex="k \to k + 1" />) work cleanly.
                </li>
                <li>
                  <strong>Preset 3 (All Horses Same Color):</strong> Observe the exact moment the chain breaks at{' '}
                  <MathFormula tex="k = 1 \to 2" /> where <MathFormula tex="A \cap B = \emptyset" />.
                </li>
                <li>
                  <strong>Preset 4 (Full Binary Tree / AST):</strong> Observe how Structural Induction maps directly to{' '}
                  <code>Leaf</code> and <code>Node(T_L, T_R)</code> constructors.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-final-induction-synthesis',
          title: 'Diagnostic Check: Choosing & Debugging Induction Strategies',
          subtitle: 'Predict → Observe → Explain on Temporal Logic of Actions (TLA+) and Inductive Hypothesis (IH) Strengthening',
          tag: 'Retrieval Check · Section 2.2.3',
          takeaway:
            'In distributed protocol verification (TLA+) and structural/strong proofs, an unprovable inductive step signals either a missing IH strengthening clause or an uncovered base/lookback gap.',
          visual: (
            <CheckQuestion
              scenario="While verifying a distributed lock protocol in Temporal Logic of Actions (TLA+), an engineer writes a desired safety invariant S: 'No two servers hold the lease at the same time.' Checking Base Case (Init ⇒ S) passes, but checking Step (S ∧ Next ⇒ S') fails with a counterexample trace starting from an artificial state that satisfies S yet has an impossible stale ballot number."
              prompt="Which Chapter 2 proof technique directly fixes this failed inductive step without weakening the safety guarantee?"
              options={[
                {
                  id: 'a',
                  label: 'Switch from Weak Induction to Proof by Contradiction on √2',
                  detail: 'Temporal safety invariants cannot be proven inductively.',
                },
                {
                  id: 'b',
                  label: 'Remove the Base Case check so only reachable transitions are tested',
                  detail: 'Skipping Init ⇒ S lets the solver ignore initial states.',
                },
                {
                  id: 'c',
                  label: 'Replace S with a weaker invariant S_weak that allows brief dual-lease overlaps',
                  detail: 'Weakening the goal eliminates false-positive counterexamples.',
                },
                {
                  id: 'd',
                  label: 'Strengthen S into an Inductive Invariant Inv = S ∧ B (conjoining ballot/quorum consistency B) so Inv ∧ Next ⇒ Inv′ closes',
                  detail: 'Inductive Hypothesis Strengthening rules out unreachable artificial states while still implying S.',
                },
              ]}
              correctId="d"
              explanation="When S ∧ Next ⇒ S' fails due to an unreachable state that satisfies S alone, S is too weak to serve as its own Inductive Hypothesis! Just like generalizing rev_acc(xs, acc) with ∀acc, you strengthen S into Inv = S ∧ B (adding auxiliary state invariants B that rule out corrupted ballots), prove Init ⇒ Inv and Inv ∧ Next ⇒ Inv', and obtain S as an immediate corollary."
            />
          ),
          notes: (
            <>
              <p>
                Congratulations on completing Chapter 2! With Direct, Contrapositive, Contradiction, Weak/Strong
                Induction, Well-Ordering, and Structural Induction in hand, you have every proof engine used in
                Chapter 3 (Cantor uncountability &amp; posets/lattices), Chapter 4 (combinatorial identities), and
                Chapter 7 (Master Theorem &amp; recurrence proofs).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
