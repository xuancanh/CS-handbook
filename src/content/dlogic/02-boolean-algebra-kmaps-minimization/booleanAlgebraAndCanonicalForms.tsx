import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';

function DeMorganBubbleSvg() {
  return (
    <svg
      viewBox="0 0 760 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="De Morgan's duality showing NAND equals inverted-input OR, and NOR equals inverted-input AND"
    >
      {/* Top Row: NAND == Negative-OR */}
      <rect x="20" y="16" width="720" height="86" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="42" y="42" fontSize="11.5" fontWeight="700" fill="var(--accent)">De Morgan #1: (A · B)&apos; = A&apos; + B&apos;</text>
      {/* NAND gate */}
      <line x1="100" y1="54" x2="145" y2="54" stroke="var(--text)" strokeWidth="2" />
      <line x1="100" y1="78" x2="145" y2="78" stroke="var(--text)" strokeWidth="2" />
      <path d="M 145 45 L 172 45 A 21 21 0 0 1 172 87 L 145 87 Z" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <circle cx="199" cy="66" r="5" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="2" />
      <line x1="204" y1="66" x2="245" y2="66" stroke="var(--text)" strokeWidth="2" />
      <text x="90" y="58" textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">A</text>
      <text x="90" y="82" textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">B</text>
      <text x="340" y="72" textAnchor="middle" fontSize="22" fontWeight="800" fill="var(--ok)">≡</text>
      {/* Negative-OR gate */}
      <line x1="435" y1="54" x2="466" y2="54" stroke="var(--text)" strokeWidth="2" />
      <line x1="435" y1="78" x2="466" y2="78" stroke="var(--text)" strokeWidth="2" />
      <circle cx="472" cy="54" r="5" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="2" />
      <circle cx="472" cy="78" r="5" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="2" />
      <path d="M 477 45 Q 492 66 477 87 Q 520 87 540 66 Q 520 45 477 45 Z" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2" />
      <line x1="540" y1="66" x2="585" y2="66" stroke="var(--text)" strokeWidth="2" />
      <text x="426" y="58" textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">A</text>
      <text x="426" y="82" textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">B</text>
      <text x="655" y="70" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text-muted)">
        Push bubble back → AND flips to OR!
      </text>

      {/* Bottom Row: NOR == Negative-AND */}
      <rect x="20" y="118" width="720" height="86" rx="10" fill="var(--bg-elevated)" stroke="var(--teal-border)" strokeWidth="1.4" />
      <text x="42" y="144" fontSize="11.5" fontWeight="700" fill="var(--teal)">De Morgan #2: (A + B)&apos; = A&apos; · B&apos;</text>
      {/* NOR gate */}
      <line x1="100" y1="156" x2="148" y2="156" stroke="var(--text)" strokeWidth="2" />
      <line x1="100" y1="180" x2="148" y2="180" stroke="var(--text)" strokeWidth="2" />
      <path d="M 142 147 Q 157 168 142 189 Q 184 189 202 168 Q 184 147 142 147 Z" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="2" />
      <circle cx="208" cy="168" r="5" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="2" />
      <line x1="213" y1="168" x2="245" y2="168" stroke="var(--text)" strokeWidth="2" />
      <text x="90" y="160" textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">A</text>
      <text x="90" y="184" textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">B</text>
      <text x="340" y="174" textAnchor="middle" fontSize="22" fontWeight="800" fill="var(--ok)">≡</text>
      {/* Negative-AND gate */}
      <line x1="435" y1="156" x2="466" y2="156" stroke="var(--text)" strokeWidth="2" />
      <line x1="435" y1="180" x2="466" y2="180" stroke="var(--text)" strokeWidth="2" />
      <circle cx="472" cy="156" r="5" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="2" />
      <circle cx="472" cy="180" r="5" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="2" />
      <path d="M 477 147 L 504 147 A 21 21 0 0 1 504 189 L 477 189 Z" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="2" />
      <line x1="525" y1="168" x2="585" y2="168" stroke="var(--text)" strokeWidth="2" />
      <text x="426" y="160" textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">A</text>
      <text x="426" y="184" textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">B</text>
      <text x="655" y="172" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text-muted)">
        Push bubble back → OR flips to AND!
      </text>
    </svg>
  );
}

function CanonicalSopPosSvg() {
  const rows = [
    { a: 0, b: 0, c: 0, f: 0, idx: 0 },
    { a: 0, b: 0, c: 1, f: 0, idx: 1 },
    { a: 0, b: 1, c: 0, f: 0, idx: 2 },
    { a: 0, b: 1, c: 1, f: 1, idx: 3 },
    { a: 1, b: 0, c: 0, f: 0, idx: 4 },
    { a: 1, b: 0, c: 1, f: 1, idx: 5 },
    { a: 1, b: 1, c: 0, f: 1, idx: 6 },
    { a: 1, b: 1, c: 1, f: 1, idx: 7 },
  ];
  return (
    <svg
      viewBox="0 0 760 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="3-variable majority function truth table mapped simultaneously to canonical SOP minterms and POS maxterms"
    >
      <rect x="20" y="14" width="320" height="218" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="180" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">Majority Function M(A,B,C)</text>
      <text x="58" y="56" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-muted)">m</text>
      <text x="128" y="56" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-muted)">A B C</text>
      <text x="198" y="56" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-muted)">F</text>
      <text x="278" y="56" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-muted)">Role</text>
      {rows.map((r, i) => {
        const y = 76 + i * 20;
        const isOne = r.f === 1;
        return (
          <g key={r.idx}>
            <rect x="28" y={y - 12} width="304" height="17" rx="3" fill={isOne ? 'var(--accent-soft)' : 'var(--purple-soft)'} opacity="0.65" />
            <text x="58" y={y} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">{r.idx}</text>
            <text x="128" y={y} textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">{r.a} {r.b} {r.c}</text>
            <text x="198" y={y} textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill={isOne ? 'var(--accent)' : 'var(--purple)'}>{r.f}</text>
            <text x="278" y={y} textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill={isOne ? 'var(--accent)' : 'var(--purple)'}>
              {isOne ? `minterm m${r.idx}` : `MAXTERM M${r.idx}`}
            </text>
          </g>
        );
      })}

      {/* Right side: SOP vs POS cards */}
      <rect x="366" y="14" width="374" height="102" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="386" y="39" fontSize="12" fontWeight="700" fill="var(--accent)">Canonical SOP (OR of 1-rows / minterms)</text>
      <text x="386" y="64" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">F = Σm(3, 5, 6, 7)</text>
      <text x="386" y="88" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">= A&apos;BC + AB&apos;C + ABC&apos; + ABC</text>
      <text x="386" y="106" fontSize="9.8" fill="var(--text-muted)">In minterm: 1 → unprimed (A), 0 → primed (A&apos;)</text>

      <rect x="366" y="130" width="374" height="102" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.4" />
      <text x="386" y="155" fontSize="12" fontWeight="700" fill="var(--purple)">Canonical POS (AND of 0-rows / Maxterms)</text>
      <text x="386" y="180" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">F = ΠM(0, 1, 2, 4)</text>
      <text x="386" y="204" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">= (A+B+C)(A+B+C&apos;)(A+B&apos;+C)(A&apos;+B+C)</text>
      <text x="386" y="222" fontSize="9.8" fill="var(--text-muted)">In MAXTERM: 0 → unprimed (A), 1 → primed (A&apos;)</text>
    </svg>
  );
}

export const booleanAlgebraCanonicalTopic: Topic = {
  id: 'boolean-algebra-canonical-forms',
  number: '2.1',
  title: 'Boolean Axioms, De Morgan & Canonical Forms',
  summary:
    'Huntington\'s axioms, principle of duality, De Morgan bubble-pushing, consensus theorem proofs, and exact SOP/POS canonical truth-table fingerprints.',
  status: 'ready',
  sections: [
    {
      id: 'boolean-axioms-demorgan',
      number: '2.1.1',
      title: 'Boolean Axioms, Duality & De Morgan Laws',
      depth: 'concept',
      summary:
        'Why Boolean algebra differs from ordinary arithmetic (OR distributes over AND!), duality symmetry, and visual bubble-pushing.',
      terms: ['literal', 'dual', 'complement', 'distributivity', 'De Morgan', 'consensus theorem'],
      slides: [
        {
          id: 'dl02-bool-vocab',
          title: 'The Rules of Logic: Motivation & Vocabulary Primer',
          subtitle: 'Every gate reduction in a $100M CPU relies on six tiny algebraic axioms.',
          tag: 'Primer',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-banner" style={{ fontSize: '0.88rem' }}>
                <strong>Why simplify logic?</strong> Every redundant gate wastes silicon area, burns dynamic power, and
                adds picoseconds to the critical path. Boolean algebra is the exact calculus that turns a bloated truth
                table into the smallest, fastest equivalent circuit.
              </div>
              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box">
                    <div className="panel-box-title">Literal &amp; Term</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      A <strong>literal</strong> is a variable or its complement (<code>A</code> or <code>A&apos;</code>).
                      A <strong>product term</strong> ANDs literals (<code>A&apos;BC</code>); a <strong>sum term</strong>{' '}
                      ORs them (<code>A+B&apos;</code>).
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Principle of Duality</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      Swap every <code>AND (·) ↔ OR (+)</code> and every <code>0 ↔ 1</code> (leaving variables intact).
                      Any true Boolean theorem stays <strong>automatically true</strong>!
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Complement (NOT)</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      Swap <code>· ↔ +</code>, <code>0 ↔ 1</code>, <strong>AND</strong> invert every literal (
                      <code>A ↔ A&apos;</code>). That is De Morgan&apos;s generalized law!
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Superpower Missing in Regular Algebra">
                  In Boolean algebra, <strong>OR distributes over AND</strong>:{' '}
                  <MathFormula tex="A + (B \cdot C) = (A + B)\cdot(A + C)" />! Never assume ordinary high-school
                  arithmetic rules like cancellation (<span className="mono">A+B = A+C ⇏ B=C</span>).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the subtle distinction between <strong>Dual</strong> and <strong>Complement</strong>: taking the
                dual keeps variable names unflipped (<code>A + 0 = A</code> dualizes to <code>A · 1 = A</code>), while
                taking the complement flips every variable too.
              </p>
              <p>
                Also watch out for the classic trap: in normal algebra, if <code>x + y = x + z</code> you cancel{' '}
                <code>x</code>. In Boolean algebra, <code>1 + 0 = 1 + 1</code>, yet <code>0 ≠ 1</code>! Use algebraic
                theorems, K-Maps, or truth tables — never divide or subtract.
              </p>
            </>
          ),
        },
        {
          id: 'dl02-demorgan-visual',
          title: 'De Morgan\'s Law as Bubble-Pushing',
          subtitle: 'Reading NAND and NOR gates in whichever equivalent shape matches your circuit.',
          tag: 'Visual',
          visual: <DeMorganBubbleSvg />,
          notes: (
            <>
              <p>
                Hardware engineers rarely write long bar-over-everything expressions on schematics. Instead they{' '}
                <strong>push bubbles</strong> across gates using De Morgan&apos;s rule: whenever a bubble passes through
                a gate body from output to inputs (or inputs to output), an <strong>AND shape transforms into an OR
                shape</strong>, and an <strong>OR shape transforms into an AND shape</strong>.
              </p>
              <p>
                Look at the top row: a NAND gate asserts LOW only when both A and B are HIGH. Equivalently, it asserts
                HIGH whenever <em>either</em> A is LOW <em>or</em> B is LOW (an OR gate with bubbled inputs). Both
                symbols represent the exact same 4 transistors!
              </p>
            </>
          ),
        },
        {
          id: 'dl02-consensus-worked',
          title: 'Worked Proof: The Consensus Theorem (Eliminating Redundant Terms)',
          subtitle: 'Proving AB + A\'C + BC = AB + A\'C step-by-step using only basic axioms.',
          tag: 'Proof',
          visual: (
            <Derivation
              title="Algebraic Proof of the Consensus Theorem"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Start with the left-hand side',
                  tex: 'F = AB + A\'C + BC',
                  note: 'BC is the "consensus term" bridging A\'s presence in AB and A\'s complement in A\'C.',
                },
                {
                  label: 'Multiply BC by 1 = (A + A\')',
                  tex: 'F = AB + A\'C + (A + A\')BC',
                  note: 'Identity axiom (X·1 = X) and Complement axiom (A + A\' = 1).',
                },
                {
                  label: 'Distribute BC across (A + A\')',
                  tex: 'F = AB + A\'C + ABC + A\'BC',
                  note: 'Now every term containing BC sits inside a larger existing term!',
                },
                {
                  label: 'Factor and absorb (1 + C = 1, 1 + B = 1)',
                  tex: 'F = AB(1 + C) + A\'C(1 + B) = AB + A\'C',
                  note: 'BC is redundant for logical truth — yet in Chapter 3 we will ADD it back to cure Static-1 glitches!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                The consensus theorem is one of the most rewarding tools in digital logic. Whenever you spot one term
                with <code>A</code> and another with <code>A&apos;</code>, multiply their remaining literals together:
                here <code>B · C</code> is the consensus term. It is logically redundant for minimal area, <em>but</em>{' '}
                keep it in your back pocket for Chapter 3 — adding it back eliminates timing hazards!
              </p>
            </>
          ),
        },
        {
          id: 'dl02-bool-check',
          title: 'Quick Check: Applying Duality & De Morgan Correctly',
          subtitle: 'Spot the subtle precedence error many engineers miss.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Which expression is the exact complement F' of F = A·B' + C·(D + E')?"
              options={[
                { id: 'a', label: "(A' + B) · (C' + D'·E)", detail: 'Swap ·↔+, flip every literal, preserve grouping!' },
                { id: 'b', label: "A' + B · C' + D'·E", detail: 'Missing parentheses breaks operator precedence!' },
                { id: 'c', label: "(A + B') · (C + D·E')", detail: 'That is the DUAL, not the complement' },
                { id: 'd', label: "A'·B + C'·(D' + E)", detail: 'Forgot to swap AND with OR' },
              ]}
              correctId="a"
              explanation="De Morgan complements the entire SOP structure by preserving parentheses, swapping every AND↔OR, and inverting every literal: [A·B' + C·(D + E')]' = (A·B')' · [C·(D + E')]' = (A' + B) · (C' + D'·E). Option B forgets parentheses and changes precedence!"
            />
          ),
          notes: (
            <>
              <p>
                Always wrap every product term in parentheses before swapping <code>+</code> and <code>·</code>. That
                single habit eliminates 90% of manual De Morgan mistakes.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'canonical-sop-pos',
      number: '2.1.2',
      title: 'Canonical SOP, POS & Shannon Representations',
      depth: 'mechanism',
      summary:
        'Uniquely representing any n-variable truth table as a Sum of Minterms (Σm) or Product of Maxterms (ΠM), and choosing the cheaper 2-level form.',
      terms: ['minterm', 'maxterm', 'SOP', 'POS', 'canonical form', 'shannon'],
      slides: [
        {
          id: 'dl02-canon-visual',
          title: 'Every Truth Table Has Two Unique Fingerprints: SOP & POS',
          subtitle: 'Reading the 3-variable Majority function M(A,B,C) both vertically and inversely.',
          tag: 'Visual',
          visual: <CanonicalSopPosSvg />,
          notes: (
            <>
              <p>
                Look at the blue rows where <code>F = 1</code>: rows 3, 5, 6, and 7. Each 1-row produces a{' '}
                <strong>minterm</strong> — an AND product that turns ON for <em>only that one row</em>. OR-ing them
                together gives the unique <strong>Canonical Sum-of-Products (SOP)</strong>: <code>Σm(3,5,6,7)</code>.
              </p>
              <p>
                Now look at the purple rows where <code>F = 0</code>: rows 0, 1, 2, and 4. Each 0-row produces a{' '}
                <strong>Maxterm</strong> — an OR sum that turns OFF for <em>only that one row</em>. Notice the inverted
                polarity: in a Maxterm, <code>0</code> means unprimed (<code>A</code>) and <code>1</code> means primed
                (<code>A&apos;</code>)! AND-ing them yields <strong>Canonical Product-of-Sums (POS)</strong>:{' '}
                <code>ΠM(0,1,2,4)</code>.
              </p>
            </>
          ),
        },
        {
          id: 'dl02-canon-worked',
          title: 'Worked Example: Convert Between Σm, ΠM, and Complement F\'',
          subtitle: 'A 3-variable function with only two zeros is much cheaper in POS form.',
          tag: 'Worked Example',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Given: F(A,B,C) = Σm(0, 1, 2, 4, 5, 7)</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.75 }}>
                  <div><strong>Step 1 — List missing indices (out of 0..7):</strong></div>
                  <div className="mono" style={{ color: 'var(--purple)', fontWeight: 700 }}>Missing = {'{3, 6}'}</div>
                  <div style={{ marginTop: '0.35rem' }}><strong>Step 2 — Write Canonical POS immediately:</strong></div>
                  <div className="mono">F = ΠM(3, 6)</div>
                  <div style={{ marginTop: '0.35rem' }}><strong>Step 3 — Expand each Maxterm (0→X, 1→X&apos;):</strong></div>
                  <div className="mono" style={{ fontSize: '0.8rem' }}>
                    M3 (011) = (A + B&apos; + C&apos;)<br />
                    M6 (110) = (A&apos; + B&apos; + C)<br />
                    <strong>F = (A + B&apos; + C&apos;)(A&apos; + B&apos; + C)</strong>
                  </div>
                </div>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Complement Shortcut &amp; Cost Trade-off</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.75 }}>
                  <div><strong>What is F&apos;?</strong> Just take the missing minterms!</div>
                  <div className="mono" style={{ color: 'var(--danger)', fontWeight: 700 }}>
                    F&apos; = Σm(3, 6) = ΠM(0, 1, 2, 4, 5, 7)
                  </div>
                  <div className="lab-banner lab-banner--ok" style={{ marginTop: '0.65rem', fontSize: '0.8rem' }}>
                    <strong>Engineering rule:</strong> Functions with mostly <code>1</code>s (few zeros) yield much
                    smaller <strong>POS</strong> circuits (2 OR + 1 AND here vs. 6 AND + 1 OR in canonical SOP!).
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how effortlessly you jump between <code>Σm</code>, <code>ΠM</code>, and <code>F&apos;</code>: the
                index set <code>{'{0, ..., 2^n - 1}'}</code> simply partitions into 1-rows and 0-rows!
              </p>
              <p>
                Because any two canonical forms that share the same minterm set are logically identical, hardware
                equivalence checkers compare functions by converting both sides to canonical forms (modern tools use
                compact canonical graphs called <strong>ROBDDs</strong> — Reduced Ordered Binary Decision Diagrams).
              </p>
            </>
          ),
        },
        {
          id: 'dl02-canon-formal',
          title: 'Formal Count: How Many Distinct Boolean Functions Exist?',
          subtitle: 'Why brute-force synthesis explodes super-exponentially.',
          tag: 'Formal',
          visual: (
            <div className="panel-box" style={{ minWidth: 0 }}>
              <MathFormula
                display
                tex="|\mathcal{B}_n| = 2^{(2^n)} \qquad (n=2 \Rightarrow 16,\; n=3 \Rightarrow 256,\; n=4 \Rightarrow 65{,}536,\; n=6 \Rightarrow 1.84\times 10^{19})"
              />
              <p style={{ margin: '0.5rem 0 0', fontSize: '0.86rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
                A 6-input lookup table (6-LUT) inside an FPGA has <MathFormula tex="2^6 = 64" /> SRAM bits — letting it
                implement <strong>any</strong> of those 18.4 quintillion 6-variable Boolean functions!
              </p>
            </div>
          ),
          notes: (
            <>
              <p>
                That double-exponential count explains why exact truth-table minimization explodes so rapidly past
                6 variables — and why engineers invented Karnaugh Maps, Quine–McCluskey, Espresso, and modern AIG
                rewriting heuristics (next topic!).
              </p>
            </>
          ),
        },
        {
          id: 'dl02-canon-check',
          title: 'Quick Check: Canonical Maxterm Expansion',
          subtitle: 'Double-check the polarity flip between minterms and maxterms.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="For a 3-variable function F(A,B,C), what is the canonical Maxterm M5?"
              options={[
                { id: 'a', label: "A · B' · C", detail: 'That is minterm m5 (product), not Maxterm M5' },
                { id: 'b', label: "A + B' + C", detail: 'That is M2 (binary 010)' },
                { id: 'c', label: "A' + B' + C", detail: 'That is M6 (binary 110)' },
                { id: 'd', label: "A' + B + C'", detail: '5 = 101₂ → 1 becomes primed, 0 stays unprimed!' },
              ]}
              correctId="d"
              explanation="Binary 5 is 101₂ (A=1, B=0, C=1). A Maxterm must evaluate to 0 ONLY on row 101, so A must be complemented (A'), B uncomplemented (B), and C complemented (C'): A' + B + C'. Plug in (1,0,1): 0 + 0 + 0 = 0!"
            />
          ),
          notes: (
            <>
              <p>
                Quick sanity check you can always do in your head: plug the row&apos;s bits into your Maxterm. It must
                evaluate to <code>0 + 0 + 0 = 0</code>! For a minterm, it must evaluate to <code>1 · 1 · 1 = 1</code>.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
