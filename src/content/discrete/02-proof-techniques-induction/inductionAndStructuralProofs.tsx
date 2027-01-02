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
      <text x="30" y="33" fontSize="11.6" fontWeight="700" fill="var(--text)">
        Weak Induction: Base Case P(n₀) + Universal Step ∀k ≥ n₀, (P(k) ⇒ P(k + 1))  [here b = n₀]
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
      <text x="30" y="33" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        A. Weak Induction: Single-Step (k → k + 1)
      </text>
      <text x="30" y="50" fontSize="9.8" fill="var(--text-muted)">
        IH gives ONLY P(k) to prove P(k + 1)
      </text>

      {[
        { lbl: 'P(b)', x: 26, w: 62, active: false },
        { lbl: '···', x: 99, w: 50, active: false },
        { lbl: 'P(k−1)', x: 160, w: 72, active: false },
        { lbl: 'P(k)', x: 243, w: 62, active: true },
        { lbl: 'P(k+1)', x: 316, w: 72, active: true },
      ].map((n) => (
        <g key={`w-${n.lbl}`}>
          <rect
            x={n.x}
            y="84"
            width={n.w}
            height="36"
            rx="6"
            fill={n.active ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
            stroke={n.active ? 'var(--accent)' : 'var(--border-strong)'}
            strokeWidth="1.4"
          />
          <text
            x={n.x + n.w / 2}
            y="106"
            textAnchor="middle"
            fontSize="9.6"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--text)"
          >
            {n.lbl}
          </text>
        </g>
      ))}
      <path d="M 274 84 C 274 62, 352 62, 352 81" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#ws-arr-accent)" />
      <text x="207" y="156" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Great for sums ∑, products, 2ⁿ &gt; n², +1 increments
      </text>

      {/* Right: Strong Induction */}
      <rect x="420" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="33" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. Strong Induction: Prefix ∀j ≤ k ⇒ P(k+1)
      </text>
      <text x="436" y="50" fontSize="9.8" fill="var(--text-muted)">
        IH unlocks ALL earlier values: ⌊n/2⌋, factors a·b, k−3
      </text>

      {[
        { lbl: 'P(b)', x: 432, w: 58 },
        { lbl: 'P(⌊k/2⌋)', x: 500, w: 80 },
        { lbl: 'P(k−3)', x: 590, w: 68 },
        { lbl: 'P(k)', x: 668, w: 54 },
        { lbl: 'P(k+1)', x: 732, w: 64 },
      ].map((n, idx) => (
        <g key={`s-${n.lbl}`}>
          <rect
            x={n.x}
            y="84"
            width={n.w}
            height="36"
            rx="6"
            fill={idx === 4 ? 'var(--ok-soft)' : 'var(--teal-soft)'}
            stroke={idx === 4 ? 'var(--ok)' : 'var(--teal)'}
            strokeWidth="1.4"
          />
          <text
            x={n.x + n.w / 2}
            y="106"
            textAnchor="middle"
            fontSize="9.3"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--text)"
          >
            {n.lbl}
          </text>
        </g>
      ))}
      <path d="M 540 84 C 570 55, 728 55, 764 81" fill="none" stroke="var(--ok)" strokeWidth="1.9" markerEnd="url(#ws-arr-ok)" />
      <path d="M 624 84 C 654 64, 728 64, 764 81" fill="none" stroke="var(--ok)" strokeWidth="1.9" markerEnd="url(#ws-arr-ok)" />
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
      <text x="713" y="164" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              {/* Zero-Jargon Induction Terms + Concrete Trace */}
              <div
                className="panel-box"
                style={{
                  background: 'var(--bg-subtle)',
                  padding: '0.58rem 0.78rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.4rem',
                }}
              >
                <div className="panel-box-title" style={{ marginBottom: 0, color: 'var(--accent)' }}>
                  Core Terms &amp; Concrete Trace: 1 + 2 + ··· + n = n(n + 1)/2
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                    gap: '0.35rem 0.7rem',
                    fontSize: '0.76rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <strong>Base Case <span className="mono">P(n₀)</span>:</strong> prove the claim directly at the
                    smallest starting integer <span className="mono">n₀</span> (knocks down domino 1).
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Inductive Hypothesis (IH):</strong> temporarily assume <span className="mono">P(k)</span>{' '}
                    holds for one fixed <span className="mono">k ≥ n₀</span>.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Inductive Step <span className="mono">P(k) ⇒ P(k+1)</span>:</strong> use IH to deduce the
                    next domino <span className="mono">k + 1</span> falls too.
                  </div>
                </div>
                <div
                  className="mono"
                  style={{
                    fontSize: '0.75rem',
                    color: 'var(--text)',
                    borderTop: '1px solid var(--border)',
                    paddingTop: '0.32rem',
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.4rem 1rem',
                  }}
                >
                  <span>
                    <strong>n = 1 (base):</strong> 1 = 1·2/2 = 1 ✓
                  </span>
                  <span>
                    <strong>n = 2:</strong> (1) + 2 = 3 = 2·3/2 ✓
                  </span>
                  <span>
                    <strong>n = 3:</strong> (1 + 2) + 3 = 6 = 3·4/2 ✓
                  </span>
                </div>
              </div>

              <WeakInductionDominoSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Why Assuming the IH Is Not Circular</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      You are <em>not</em> assuming <MathFormula tex="\forall n, P(n)" />! In the Inductive Step,{' '}
                      <MathFormula tex="k \ge n_0" /> is one arbitrary fixed integer, and you prove the{' '}
                      <strong>implication</strong> <MathFormula tex="P(k) \Rightarrow P(k + 1)" />: assume{' '}
                      <MathFormula tex="P(k)" /> holds for that single <MathFormula tex="k" />, then deduce{' '}
                      <MathFormula tex="P(k + 1)" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. General Step: Sum of First n Integers
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Let <MathFormula tex="P(n): \sum_{i=1}^{n} i = \frac{n(n+1)}{2}" />. <strong>Base (<MathFormula tex="n_0=1" />):</strong>{' '}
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
                Induction feels magical the first time because it proves infinitely many statements in just two finite
                steps—like lining up an endless row of dominoes. The <strong>Base Case</strong>{' '}
                <MathFormula tex="P(n_0)" /> physically pushes over the first domino. The <strong>Inductive Step</strong>{' '}
                <MathFormula tex="\forall k \ge n_0,\, P(k) \Rightarrow P(k + 1)" /> checks that every domino stands close
                enough to knock down the very next one. Once both are true, <MathFormula tex="P(n_0)" /> triggers{' '}
                <MathFormula tex="P(n_0+1)" />, which triggers <MathFormula tex="P(n_0+2)" />, forever!
              </p>
              <p>
                Look at the concrete trace above for <MathFormula tex="n = 1, 2, 3" />: notice we did not recompute{' '}
                <span className="mono">1 + 2</span> from scratch at <span className="mono">n = 3</span>—we reused the
                previous row’s verified answer <span className="mono">3</span> and added <span className="mono">3</span>.
                That reuse is literally the <strong>Inductive Hypothesis (IH)</strong> in action! Also note that the
                starting point <MathFormula tex="n_0" /> need not be 0 or 1: to prove{' '}
                <MathFormula tex="2^n &gt; n^2" /> for all <MathFormula tex="n \ge 5" />, simply set{' '}
                <MathFormula tex="n_0 = 5" /> (<MathFormula tex="32 &gt; 25" />).
              </p>
              <Callout kind="invariant" title="Proving Loop Invariants = Weak Induction on Iteration Count">
                Every loop-invariant proof in algorithms is literally Weak Mathematical Induction on the iteration
                counter <MathFormula tex="t = 0, 1, 2, \dots" />: <em>Initialization</em> is the Base Case{' '}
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
              <div style={{ minWidth: 0 }}>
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
              </div>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', minWidth: 0 }}>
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
                George Pólya’s “All Horses Are the Same Color” paradox is the single best stress test for your proof
                instincts. Read lines 1 through 3 quickly and everything sounds airtight—because our brains naturally
                picture <MathFormula tex="k = 5" /> or <MathFormula tex="k = 10" /> horses where two overlapping subsets
                obviously share middle horses. The trap springs at the tiny boundary <MathFormula tex="k = 1" />,
                where <MathFormula tex="A = \{h_1\}" /> and <MathFormula tex="B = \{h_2\}" /> are completely disjoint!
              </p>
              <p>
                Develop one lifelong debugging habit for every induction proof you read or write: plug your smallest
                base value <MathFormula tex="n_0" /> directly into the inductive step and literally trace the very first
                transition <MathFormula tex="P(n_0) \Rightarrow P(n_0 + 1)" />. If a division by zero, an empty overlap,
                or a missing element sneaks in at that seam, you will catch it immediately—long before it turns into an
                off-by-one bug in production code!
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
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Prime Factorization Existence (n ≥ 2)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>Base:</strong> <MathFormula tex="n = 2" /> is prime ✓. <strong>Step:</strong> Assume all{' '}
                      <MathFormula tex="2 \le j \le k" /> factor into primes. For <MathFormula tex="k + 1" />, either it
                      is prime (done) or <MathFormula tex="k + 1 = a \cdot b" /> with{' '}
                      <MathFormula tex="2 \le a, b \le k" />. Since <MathFormula tex="a, b" /> are strictly smaller than{' '}
                      <MathFormula tex="k + 1" />, Strong IH factors both <MathFormula tex="a" /> and{' '}
                      <MathFormula tex="b" />, so their product factors <MathFormula tex="k + 1" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. MergeSort Recurrence &amp; Multi-Base Postage
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      MergeSort{' '}
                      <MathFormula tex="T(n) = T(\lfloor n/2 \rfloor) + T(\lceil n/2 \rceil) + cn" /> jumps back to{' '}
                      <MathFormula tex="\approx n/2" />, not <MathFormula tex="n - 1" />! Similarly, forming{' '}
                      <MathFormula tex="n \ge 12" /> cents from 4¢ and 5¢ stamps jumps back by 4 (
                      <MathFormula tex="P(k-3) \Rightarrow P(k+1)" />), requiring <strong>4 base cases</strong>:{' '}
                      <span className="mono">12=4+4+4, 13=4+4+5, 14=4+5+5, 15=5+5+5</span>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A very common question when learning Strong Induction is: <em>“Wait—isn’t Strong Induction cheating by
                assuming way more inside the step?”</em> Not at all! Think of dominoes again: by the time you are
                checking whether domino <MathFormula tex="k + 1" /> falls, <em>every</em> earlier domino from{' '}
                <MathFormula tex="n_0" /> through <MathFormula tex="k" /> has already toppled—not just domino{' '}
                <MathFormula tex="k" />. Mathematically, defining{' '}
                <MathFormula tex="Q(k) \equiv \forall j \in [n_0..k],\, P(j)" /> converts any Strong Induction proof of{' '}
                <MathFormula tex="P" /> into an ordinary Weak Induction proof of <MathFormula tex="Q" />.
              </p>
              <p>
                Also remember the <strong>Lookback Rule</strong>: whenever your step jumps backward by{' '}
                <MathFormula tex="d" /> positions (like Fibonacci jumping back <MathFormula tex="d = 2" />, or 4¢ stamps
                jumping back <MathFormula tex="d = 4" />), you must verify <MathFormula tex="d" /> consecutive base
                cases so your lookback never reaches below the starting threshold <MathFormula tex="n_0" />. Note that
                Step 3 of Euclid’s prime proof (Section 2.1.2) is now completely justified too: every{' '}
                <MathFormula tex="N &gt; 1" /> factors into primes, so it has at least one prime divisor!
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div
                className="panel-box"
                style={{
                  background: 'var(--bg-subtle)',
                  padding: '0.52rem 0.78rem',
                  fontSize: '0.78rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--text)' }}>Plain-English Definitions:</strong>{' '}
                <strong>Well-Ordering Principle (WOP)</strong> = every nonempty subset of the natural numbers{' '}
                <span className="mono">ℕ = {'{0, 1, 2, …}'}</span> has a single smallest element.{' '}
                <strong>Loop Variant</strong> = a non-negative integer expression computed from loop variables that{' '}
                <em>strictly decreases</em> on every iteration—proving the loop must stop.
              </div>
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
                The Well-Ordering Principle (WOP) sounds almost painfully obvious: pick any nonempty bag of natural
                numbers <MathFormula tex="\{0, 1, 2, \dots\}" />, and there must be a smallest number in that bag. Yet
                that tiny fact is logically equivalent to both Weak and Strong Induction—and gives you an effortless way
                to prove both impossibility theorems and <code>while</code>-loop termination!
              </p>
              <p>
                For example, here is a second proof that <MathFormula tex="\sqrt{2} \notin \mathbb{Q}" /> without even
                mentioning <MathFormula tex="\gcd" />: suppose <MathFormula tex="\sqrt{2} \in \mathbb{Q}" />, and put
                every valid positive denominator into{' '}
                <MathFormula tex="S = \{b \in \mathbb{Z}^+ \mid \exists a \in \mathbb{Z}^+,\, a^2 = 2b^2\}" />. Since{' '}
                <MathFormula tex="S \neq \emptyset" />, WOP picks the <em>smallest</em> denominator{' '}
                <MathFormula tex="b_0 \in S" /> (with partner <MathFormula tex="a_0" />). Because <MathFormula tex="a_0" />{' '}
                is even (<MathFormula tex="a_0 = 2k" />), <MathFormula tex="b_0^2 = 2k^2" /> forces{' '}
                <MathFormula tex="b_0 = 2m" />, giving <MathFormula tex="k^2 = 2m^2" />—so{' '}
                <MathFormula tex="m = b_0 / 2 \in S" /> is strictly smaller than <MathFormula tex="b_0" />, contradicting
                minimality!
              </p>
              <Callout kind="pitfall" title="Floating-Point Termination Bug">
                Using a floating-point variable <code>x &gt; 0</code> updated by <code>x *= 0.5</code> is{' '}
                <em>not</em> well-ordered in mathematical <MathFormula tex="\mathbb{R}^+" /> (and in IEEE 754 can stall
                when adding/subtracting small deltas loses precision). Always prove termination using an integer or
                lexicographic <MathFormula tex="\mathbb{N}^k" /> loop variant!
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
                  label: 'Base cases n = 8, 9, 10 (three consecutive values)',
                  detail: '8 = 3+5, 9 = 3+3+3, 10 = 5+5; then for every k + 1 ≥ 11, lookback k − 2 ≥ 8 falls squarely inside the verified prefix.',
                },
                {
                  id: 'b',
                  label: 'Base case n = 8 only (single minimal threshold)',
                  detail: 'One base case suffices for Strong Induction because the Inductive Hypothesis (IH) covers all j ≤ k.',
                },
                {
                  id: 'c',
                  label: 'Base cases n = 3 and n = 5 (both coin values)',
                  detail: 'Start from the two coin denominations and induct upward.',
                },
                {
                  id: 'd',
                  label: 'Base cases n = 8..12 (five consecutive values)',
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
                Use the Lookback Rule to sanity-check every option! Because adding a 3¢ coin jumps forward by 3, the
                inductive step reaches back to <MathFormula tex="k - 2 = (k + 1) - 3" />. Option B (only{' '}
                <MathFormula tex="n = 8" />) leaves the domain floor uncovered: at <MathFormula tex="n = 9" /> it reaches
                outside <MathFormula tex="n \ge 8" /> to <MathFormula tex="P(6)" />, and at <MathFormula tex="n = 10" />{' '}
                it asks for <MathFormula tex="P(7)" />, which genuinely cannot be made from 3¢ and 5¢ coins! Proving the
                three consecutive base cases 8, 9, and 10 cleanly seals the 3-step lookback window.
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div
                className="panel-box"
                style={{
                  background: 'var(--bg-subtle)',
                  padding: '0.52rem 0.78rem',
                  fontSize: '0.78rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--text)' }}>Plain-English Definitions:</strong>{' '}
                <strong>ADT (Algebraic Data Type)</strong> = a data type defined by a closed list of constructors—some
                atomic base cases and some recursive combinations (like a Rust <code>enum</code> or TypeScript union).{' '}
                <strong>AST (Abstract Syntax Tree)</strong> = the tree built by a parser for code/math expressions: leaves
                are literals/variables (<span className="mono">3, x</span>) and internal nodes are operators (
                <span className="mono">Add, Mul</span>).
              </div>
              <StructuralInductionTreeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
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
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Where Computer Science Uses Structural Induction Daily
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Compilers prove optimizer passes preserve program behavior across every expression{' '}
                      <code>Expr</code>; language designers prove Type Safety (no undefined crashes at runtime) by
                      induction on typing rules; parsers prove balanced-bracket invariants on context-free grammars.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Up to now, every induction proof marched along the number line <MathFormula tex="0, 1, 2, \dots" />.
                Real programs, however, are full of branching structures: linked lists, JSON documents, binary search
                trees, and parsed expressions. You <em>could</em> translate every tree into its integer height and run
                Strong Induction on height, but that forces clumsy bookkeeping (“let <MathFormula tex="T_L" /> have
                height <MathFormula tex="h_1 \le h - 1" />”).
              </p>
              <p>
                <strong>Structural Induction</strong>—popularized by Rod Burstall in 1969—lets you mirror the shape of
                the data type directly! Write one base case for each non-recursive constructor (like{' '}
                <code>Lit(n)</code> or <code>Var(x)</code>) and one inductive case for each recursive constructor (like{' '}
                <code>Add(e₁, e₂)</code>), where you get the Inductive Hypothesis on each immediate child for free. Think
                of it as the proof twin of recursive pattern matching: the exact same <code>match</code> arms you write
                to compute over a tree become the proof cases showing your function is correct!
              </p>
              <Callout kind="invariant" title="Well-Foundedness Requirement: Finite Trees Only">
                Structural Induction works on <em>inductive</em> (finite, acyclic) data structures built bottom-up from
                base constructors. Infinite streams or cyclic pointer graphs have no bottom leaves and require{' '}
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
                Test the full-binary-tree theorem on two tiny trees right now so it sticks in your memory. A single leaf
                has 1 leaf and 0 internal nodes (<span className="mono">1 = 0 + 1</span>). Join two leaves under one
                root and you get 2 leaves and 1 internal node (<span className="mono">2 = 1 + 1</span>). Attach another
                leaf under a new root and you get 3 leaves and 2 internal nodes (<span className="mono">3 = 2 + 1</span>).
                In systems code—such as Huffman coding trees or AST arena allocators—knowing a full tree with{' '}
                <MathFormula tex="n" /> leaves always contains exactly <MathFormula tex="n - 1" /> internal nodes and{' '}
                <MathFormula tex="2n - 1" /> total nodes lets you pre-allocate a single flat array with zero dynamic
                re-allocations!
              </p>
              <p>
                Now look at <code>const_fold</code> right below it: notice how the proof mirrors the Python{' '}
                <code>match</code> statement line for line! Base cases return unchanged; recursive cases apply the IH
                to both subtrees, then verify the combined node produces the exact same value. In real compilers, watch
                out for impure expressions or division by zero: folding <code>Mul(div_by_zero(), Lit(0))</code> into{' '}
                <code>Lit(0)</code> silently hides a crash unless the sub-expression is pure!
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
                  <div className="panel-box" style={{ minWidth: 0 }}>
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
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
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
                Strengthening the Inductive Hypothesis feels totally backwards at first: if you are already stuck
                proving a statement, why on earth would proving an even <em>bigger</em> statement make life easier? The
                secret is that the statement appears on <strong>both sides</strong> of the implication{' '}
                <MathFormula tex="P(k) \Rightarrow P(k + 1)" />. Tightening <MathFormula tex="P" /> makes the right side
                slightly harder to prove, yes—but it simultaneously hands you a much stronger assumption on the left!
              </p>
              <p>
                Trace <code>rev_acc([1, 2], [])</code> by hand to see the mismatch immediately: step 1 calls{' '}
                <code>rev_acc([2], [1])</code>, and step 2 calls <code>rev_acc([], [2, 1])</code>. The accumulator
                changes from <code>[]</code> to <code>[1]</code> to <code>[2, 1]</code>! If your theorem only mentions{' '}
                <code>acc = []</code>, your IH goes completely silent on the very first recursive call. Adding{' '}
                <MathFormula tex="\forall \text{acc}" /> lets the IH match <em>every</em> call seamlessly, and you
                simply plug in <code>acc = []</code> as the final one-line corollary. That same trick is the #1 skill
                behind real compiler, algorithm, and distributed-protocol verification!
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
                  label: 'Because T_L and T_R may share pointers in a cyclic graph instead of a finite tree',
                  detail: 'Structural induction requires pointer-aliasing checks in the base case.',
                },
                {
                  id: 'b',
                  label: 'Because count(Leaf, acc) cannot be evaluated without knowing the full tree height',
                  detail: 'Leaf nodes depend on the global depth parameter.',
                },
                {
                  id: 'c',
                  label: 'Because recursive calls pass modified values (acc + 1, subtree sums), not acc = 0',
                  detail: 'The inner call passes acc + 1 and the outer call passes count(T_L, acc + 1); with ∀acc, count(T_L, acc + 1) = size(T_L) + acc + 1, then count(T_R, ...) = size(T) + acc.',
                },
                {
                  id: 'd',
                  label: 'Because Weak Induction on integers always runs faster than Structural Induction',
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
                Notice how cleanly the algebra locks together once <MathFormula tex="\forall \text{acc}" /> sits inside
                your Inductive Hypothesis! Start with the inner call: by IH on <MathFormula tex="T_L" /> with
                accumulator <span className="mono">acc + 1</span>, you get{' '}
                <span className="mono">size(T_L) + acc + 1</span>. Feed that directly into the outer call: by IH on{' '}
                <MathFormula tex="T_R" />, you get{' '}
                <span className="mono">size(T_R) + size(T_L) + acc + 1 = size(Node(T_L, T_R)) + acc</span>—literally one
                substitution per recursive call!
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)', padding: '0.55rem 0.78rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--text)' }}>Plain-English Tool Primer:</strong>{' '}
                <strong>Lean 4 &amp; Rocq</strong> (formerly Coq) are <em>proof assistants</em>—programming languages
                with a tiny trusted math kernel that rejects even a one-symbol slip. <strong>Dafny</strong> is a{' '}
                <em>verification-aware coding language</em> whose built-in <strong>SMT solver</strong> (Z3, an automated
                logic engine) checks invariants and loop termination behind the scenes. <strong>TLA+</strong> is a
                specification language for modeling distributed systems and checking safety invariants across every
                possible message interleaving.
              </div>
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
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
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Dafny &amp; SMT Solvers (Z3)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      In <strong>Dafny</strong>, programmers write normal code plus <code>invariant</code> and{' '}
                      <code>decreases</code> clauses (WOP loop variants on <MathFormula tex="\mathbb{N}^k" />). Those
                      conditions compile into logic formulas discharged automatically by{' '}
                      <strong>Satisfiability Modulo Theories (SMT)</strong> solvers such as Z3.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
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
                Every technique you just learned on paper—base cases, inductive steps, Well-Ordering variants, structural
                recursion on ASTs, and IH strengthening—powers the industrial verification tools protecting real cloud
                services, compilers, and cryptographic libraries today.
              </p>
              <ul>
                <li>
                  <strong>Structural Termination Checking (Lean 4 / Rocq):</strong> Proof assistants reject recursive
                  functions unless every recursive call operates on a structurally smaller subterm (or provides an
                  explicit decreasing measure in <MathFormula tex="\mathbb{N}" />). Without that rule, you could write{' '}
                  <code>def loop() = loop()</code> as a fake infinite “proof” of <code>False</code>!
                </li>
                <li>
                  <strong>Automated Proof Checking (Dafny / SMT):</strong> Instead of manually proving every algebra
                  line, Dafny checks that your loop invariant holds at entry (Base) and after one body step (Step), and
                  hands the arithmetic to Z3.
                </li>
                <li>
                  <strong>Distributed Systems (TLA+):</strong> A raw safety goal like “never two leaders at once” is
                  rarely inductive alone (<MathFormula tex="Inv \land Next \Rightarrow Inv'" /> fails from weird
                  synthetic states). Engineers strengthen <MathFormula tex="Inv" /> with quorum and term rules until the
                  single-step induction closes!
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
                prediction at Step 0 before stepping through Base Cases, Step Edges, and the Final Verdict!
              </p>
              <ul>
                <li>
                  <strong>Preset 1 (Postage Stamps ≥ 12¢):</strong> Observe why a 4-cent lookback{' '}
                  <MathFormula tex="P(k-3) \to P(k+1)" /> forces 4 consecutive base cases <MathFormula tex="12..15" />.
                </li>
                <li>
                  <strong>Preset 2 (2ⁿ &gt; n² for n ≥ 5):</strong> Observe why starting at <MathFormula tex="n = 5" />{' '}
                  puts you strictly past the crossover point (<span className="mono">n=4</span> has{' '}
                  <span className="mono">16 = 16</span>), letting Weak Induction work cleanly.
                </li>
                <li>
                  <strong>Preset 3 (All Horses Same Color):</strong> Observe the exact moment the chain breaks at{' '}
                  <MathFormula tex="k = 1 \to 2" /> where <MathFormula tex="A \cap B = \emptyset" />.
                </li>
                <li>
                  <strong>Preset 4 (Full Binary Tree / AST):</strong> Observe how Structural Induction maps 1-to-1 to{' '}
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
                  label: 'Switch from Weak Induction to Proof by Contradiction on the lease',
                  detail: 'Temporal safety invariants cannot be proven inductively.',
                },
                {
                  id: 'b',
                  label: 'Remove the Base Case check so only reachable transitions are tested',
                  detail: 'Skipping Init ⇒ S lets the solver ignore initial states.',
                },
                {
                  id: 'c',
                  label: 'Weaken S to S_weak so brief dual-lease overlaps are permitted',
                  detail: 'Weakening the goal eliminates false-positive counterexamples.',
                },
                {
                  id: 'd',
                  label: 'Strengthen S to Inv = S ∧ B (conjoining auxiliary invariant B)',
                  detail: 'Inductive Hypothesis Strengthening conjoins ballot/quorum consistency B so Inv ∧ Next ⇒ Inv′ closes while still implying S.',
                },
              ]}
              correctId="d"
              explanation="When S ∧ Next ⇒ S' fails due to an unreachable state that satisfies S alone, S is too weak to serve as its own Inductive Hypothesis! Just like generalizing rev_acc(xs, acc) with ∀acc, you strengthen S into Inv = S ∧ B (adding auxiliary state invariants B that rule out corrupted ballots), prove Init ⇒ Inv and Inv ∧ Next ⇒ Inv', and obtain S as an immediate corollary."
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the same Chapter 2 pattern shows up in production cloud protocols and tiny textbook
                loops alike! When <MathFormula tex="S \land Next \Rightarrow S'" /> fails because of a bogus stale
                ballot, conjoining an auxiliary invariant <MathFormula tex="B" /> (forming{' '}
                <MathFormula tex="Inv = S \land B" />) rules out that unreachable state without weakening your safety
                promise. With Direct, Contrapositive, Contradiction, Weak/Strong Induction, Well-Ordering, and
                Structural Induction now in your toolkit, you are ready for every proof in Chapters 3, 4, and 9!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
