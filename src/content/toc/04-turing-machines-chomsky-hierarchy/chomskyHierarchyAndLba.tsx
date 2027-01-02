import type { Topic } from '@/types/content';
import { CheckQuestion, Fragment, MathFormula } from '@/primitives';
import { TuringMachineTapeLab } from './labs/TuringMachineTapeLab';

function ChomskyHierarchySvg() {
  return (
    <svg
      viewBox="0 0 760 280"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Concentric nested diagram of the Full Chomsky Hierarchy: Type 3 Regular inside Type 2 Context-Free inside Type 1 Context-Sensitive inside Type 0 Recursively Enumerable"
    >
      {/* Type 0 */}
      <rect x="20" y="14" width="720" height="252" rx="18" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="2" />
      <text x="380" y="40" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--danger)">
        Type 0 — Recursively Enumerable (Unrestricted Grammar · Turing Machine)
      </text>
      <text x="380" y="58" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Example outside Type 1: Halting language A_TM = {'{ ⟨M, w⟩ | M accepts w }'}
      </text>

      {/* Type 1 */}
      <rect x="65" y="72" width="630" height="178" rx="15" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="2" />
      <text x="380" y="96" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--warn)">
        Type 1 — Context-Sensitive (|α| ≤ |β| · Linear Bounded Automaton)
      </text>
      <text x="380" y="113" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Examples: {'{ aⁿbⁿcⁿ }'}, {'{ ww | w ∈ {0,1}* }'}, prime numbers
      </text>

      {/* Type 2 */}
      <rect x="125" y="128" width="510" height="106" rx="13" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="2" />
      <text x="380" y="151" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--purple)">
        Type 2 — Context-Free (A → β · Pushdown Automaton)
      </text>
      <text x="380" y="167" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Examples: {'{ 0ⁿ1ⁿ }'}, balanced parentheses, {'{ wwᴿ }'}
      </text>

      {/* Type 3 */}
      <rect x="200" y="180" width="360" height="42" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="380" y="200" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        Type 3 — Regular (A → aB | a · DFA / NFA / Regex)
      </text>
      <text x="380" y="214" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        Examples: ends in 01, even 0s, lexer tokens
      </text>
    </svg>
  );
}

export const chomskyHierarchyAndLbaTopic: Topic = {
  id: 'chomsky-hierarchy-and-lba',
  number: '4.3',
  title: 'Linear Bounded Automata & the Full Chomsky Hierarchy',
  summary:
    'Bound a Turing Machine’s tape strictly to input length n to discover LBAs and Context-Sensitive Languages, assemble the full Types 3–2–1–0 Chomsky Hierarchy, and run a live Single-Tape TM + BB(3) lab!',
  status: 'ready',
  sections: [
    {
      id: 'lba-and-context-sensitive',
      number: '4.5',
      title: 'Linear Bounded Automata (LBA) & Context-Sensitive Grammars',
      depth: 'mechanism',
      summary: 'Restrict the TM head between endmarkers ⊢ and ⊣ — and watch undecidable problems suddenly become decidable!',
      terms: ['LBA', 'Linear Bounded Automaton', 'Context-Sensitive Grammar', 'CSL', 'A_LBA decidable'],
      slides: [
        {
          id: 'toc-04-lba-primer',
          title: 'What Happens If a Turing Machine Cannot Leave Its Input Cells?',
          subtitle: 'Give the head two unmovable walls — left endmarker ⊢ and right endmarker ⊣ — enclosing only the n input cells!',
          tag: 'Primer',
          fragments: 1,
          takeaway: 'LBAs correspond to Type 1 Context-Sensitive Grammars (|α| ≤ |β|) and recognize NSPACE(n) — e.g. {aⁿbⁿcⁿ} and {ww}.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Context-Sensitive Grammar Rule (Non-Contracting)</div>
                <MathFormula
                  display
                  tex={'\\alpha \\longrightarrow \\beta \\qquad \\text{with } |\\alpha| \\le |\\beta| \\quad (\\text{or } u A v \\to u w v,\\; w \\neq \\varepsilon)'}
                />
                <p style={{ margin: '0.4rem 0 0', fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                  Unlike CFGs, you can rewrite <span className="mono">A</span> only inside a matching context{' '}
                  <span className="mono">u _ v</span> — and strings can <strong>never shrink</strong> during derivation!
                </p>
              </div>
              <Fragment index={1}>
                <div className="lab-banner lab-banner--ok">
                  <span style={{ fontSize: '0.84rem' }}>
                    <strong>Huge win over full TMs:</strong> A machine with <span className="mono">|Q|</span> states,
                    tape alphabet <span className="mono">|Γ|</span>, and <span className="mono">n</span> cells has{' '}
                    <strong>finitely many possible configurations</strong>: <MathFormula tex={'|Q| \\cdot n \\cdot |\\Gamma|^n'} />!
                    Therefore membership <span className="mono">A_LBA</span> is <strong>DECIDABLE</strong> (just detect repeated configs!).
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Note that the &quot;linear&quot; in <em>Linear Bounded Automaton</em> allows tape length{' '}
              <span className="mono">c · n</span> (any constant multiple of <span className="mono">n</span>) — which
              packs into exact length <span className="mono">n</span> simply by enlarging the tape alphabet to tuples of{' '}
              <span className="mono">c</span> symbols! By contrast, <strong>emptiness</strong> (<span className="mono">E_LBA</span>)
              is still <strong>UNDECIDABLE</strong> (via computation-history reductions!).
            </p>
          ),
        },
        {
          id: 'toc-04-lba-open-problem',
          title: 'Famous Open Problem: Deterministic LBA vs. Nondeterministic LBA!',
          subtitle: 'The "First LBA Problem" (Kuroda, 1964) is still open after 60+ years — it asks whether DSPACE(n) = NSPACE(n)!',
          tag: 'Open Problem',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">First LBA Problem (OPEN!)</div>
                <MathFormula display tex={'\\mathsf{DLBA} \\stackrel{?}{=} \\mathsf{NLBA} \\quad (\\iff \\mathsf{DSPACE}(n) \\stackrel{?}{=} \\mathsf{NSPACE}(n))'} />
                <p style={{ margin: '0.35rem 0 0', fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                  Savitch&apos;s Theorem shows <span className="mono">NSPACE(n) ⊆ DSPACE(n²)</span>, shrinking the gap
                  from exponential to quadratic — yet closing <span className="mono">n² → n</span> remains open!
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                  Second LBA Problem (SOLVED 1987!)
                </div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                  Are CSLs closed under complement? <strong>YES!</strong> Independently proved by{' '}
                  <strong>Immerman &amp; Szelepcsényi</strong> (Gödel Prize 1995) via inductive counting:{' '}
                  <span className="mono">NSPACE(s) = coNSPACE(s)</span> for all <span className="mono">s ≥ log n</span>!
                </p>
              </div>
            </div>
          ),
          notes: (
            <p>
              What a dramatic contrast: deterministic vs. nondeterministic equality is <em>resolved</em> for DFAs
              (equal), PDAs (unequal), and TMs (equal) — and still <strong>open</strong> for LBAs! (We dive deeply into
              Savitch and Immerman–Szelepcsényi in Chapters 6–7.)
            </p>
          ),
        },
        {
          id: 'toc-04-check-lba',
          title: 'Quick Check: Decidability of A_LBA',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Why is the membership problem A_LBA = { ⟨M, w⟩ | LBA M accepts w } decidable, even though A_TM is undecidable?"
              options={[
                { id: 'a', label: 'An LBA cannot overwrite symbols on its tape.' },
                { id: 'b', label: 'On input of length n, an LBA has at most |Q|·n·|Γ|^n distinct configurations — so running that many steps guarantees detecting any infinite loop!' },
                { id: 'c', label: 'LBAs are equivalent to DFAs.' },
                { id: 'd', label: 'LBAs only move their head to the right.' },
              ]}
              correctId="b"
              explanation="Because the tape is bounded to n cells, a deterministic LBA repeating a configuration (state, head index, full tape contents) is trapped in a cycle forever. By pigeonhole, checking up to |Q|·n·|Γ|^n steps always terminates with an exact accept/reject answer!"
            />
          ),
          notes: (
            <p>
              Just remember the sharp nuance: membership <span className="mono">A_LBA</span> is decidable, while{' '}
              <em>emptiness</em> <span className="mono">E_LBA</span> asks whether <em>any</em> string{' '}
              <span className="mono">w</span> of <em>unbounded</em> length is accepted — and that is undecidable!
            </p>
          ),
        },
      ],
    },
    {
      id: 'full-chomsky-hierarchy',
      number: '4.6',
      title: 'Full Chomsky Hierarchy (Types 3, 2, 1, 0) & Synthesis Lab',
      depth: 'internals',
      summary: 'Unify all four chapters in one concentric map, compare grammar rules, closure properties, and parsing complexity, and run the Turing Machine + BB(3) lab.',
      terms: ['Chomsky Hierarchy', 'Type 3 Regular', 'Type 2 Context-Free', 'Type 1 Context-Sensitive', 'Type 0 RE'],
      slides: [
        {
          id: 'toc-04-chomsky-svg',
          title: 'The Complete Chomsky Hierarchy (Strict Inclusions!)',
          subtitle: 'Each outer ring adds memory access power — and strictly enlarges the recognizable languages.',
          tag: 'Synthesis',
          takeaway: 'Regular (Type 3) ⊊ Context-Free (Type 2) ⊊ Context-Sensitive (Type 1) ⊊ Recursively Enumerable (Type 0).',
          visual: <ChomskyHierarchySvg />,
          notes: (
            <p>
              Every inclusion in this diagram is <strong>strict</strong>! Notice where <em>decidable</em> languages sit:
              between Type 1 (CSL) and Type 0 (RE). Most real-world languages sit in Type 3 (tokens), Type 2 (syntax),
              or tiny slices of Type 1 (static type checking / scope rules like &quot;declare before use&quot;!).
            </p>
          ),
        },
        {
          id: 'toc-04-chomsky-matrix',
          title: 'Master Comparison Matrix: Types 3, 2, 1 & 0',
          subtitle: 'Your one-glance reference covering grammars, machines, closure, and decision problems.',
          tag: 'Reference',
          visual: (
            <div style={{ overflowX: 'auto' }}>
              <table className="state-trace-table">
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Language Class</th>
                    <th>Grammar Rule</th>
                    <th>Automaton</th>
                    <th>Membership</th>
                    <th>Emptiness</th>
                    <th>Complement?</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="mono" style={{ fontWeight: 700 }}>3</td>
                    <td>Regular</td>
                    <td className="mono">A → aB | a</td>
                    <td>DFA / NFA</td>
                    <td className="mono" style={{ color: 'var(--ok)' }}>O(n)</td>
                    <td style={{ color: 'var(--ok)' }}>Decidable</td>
                    <td style={{ color: 'var(--ok)' }}>YES</td>
                  </tr>
                  <tr>
                    <td className="mono" style={{ fontWeight: 700 }}>2</td>
                    <td>Context-Free</td>
                    <td className="mono">A → β</td>
                    <td>NPDA</td>
                    <td className="mono" style={{ color: 'var(--accent)' }}>O(n³) CYK</td>
                    <td style={{ color: 'var(--ok)' }}>Decidable</td>
                    <td style={{ color: 'var(--danger)' }}>NO</td>
                  </tr>
                  <tr>
                    <td className="mono" style={{ fontWeight: 700 }}>1</td>
                    <td>Context-Sensitive</td>
                    <td className="mono">α → β (|α|≤|β|)</td>
                    <td>LBA</td>
                    <td className="mono" style={{ color: 'var(--warn)' }}>PSPACE-c</td>
                    <td style={{ color: 'var(--danger)' }}>Undecidable</td>
                    <td style={{ color: 'var(--ok)' }}>YES (I–S)</td>
                  </tr>
                  <tr>
                    <td className="mono" style={{ fontWeight: 700 }}>0</td>
                    <td>RE / Recognizable</td>
                    <td className="mono">α → β (any)</td>
                    <td>Turing Machine</td>
                    <td style={{ color: 'var(--danger)' }}>Undecidable</td>
                    <td style={{ color: 'var(--danger)' }}>Undecidable</td>
                    <td style={{ color: 'var(--danger)' }}>NO</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <p>
              Study the trade-off moving down the rows: <strong>expressive power goes UP, decidability &amp; speed go
              DOWN!</strong> Notice the amazing exception in the rightmost column: closure under complement flips{' '}
              <span className="mono">YES → NO → YES → NO</span> as you climb from Type 3 to Type 0!
            </p>
          ),
        },
        {
          id: 'toc-04-chomsky-check',
          title: 'Quick Check: Placing Languages in the Chomsky Hierarchy',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Which is the LOWEST (weakest) level of the Chomsky Hierarchy that contains the copy language L = { ww | w ∈ {0, 1}* }?"
              options={[
                { id: 'a', label: 'Type 3 (Regular)' },
                { id: 'b', label: 'Type 2 (Context-Free)' },
                { id: 'c', label: 'Type 1 (Context-Sensitive)' },
                { id: 'd', label: 'Outside Type 0 (not even Turing-recognizable)' },
              ]}
              correctId="c"
              explanation="Unlike palindromes {wwᴿ} (which are Type 2 CFLs), the copy language {ww} fails the CFL Pumping Lemma — so it is NOT Type 2! However, an LBA easily checks {ww} using only n cells by guessing the midpoint and cross-matching symbols, placing {ww} strictly in Type 1 (CSL)."
            />
          ),
          notes: (
            <p>
              What a fitting bridge into Chapter 5: remember backreferences <span className="mono">^(.*)\1$</span> in
              Chapter 3? They recognize <span className="mono">{'{ww}'}</span> — placing them in Type 1! Next up in
              Chapters 5–8: Cantor diagonalization, Halting Problem, Rice&apos;s Theorem, Kleene&apos;s Recursion
              Theorem, Gödel Incompleteness, Kolmogorov Complexity, and the full P / NP / PSPACE / BQP landscape!
            </p>
          ),
        },
        {
          id: 'toc-04-tm-lab',
          title: 'Interactive Lab: Single-Tape Turing Machine & Busy Beaver BB(3)',
          subtitle: 'Watch BB(3) write 6 ones and halt in 14 steps — or switch to 0ⁿ1ⁿ Decider and Binary +1 with custom input!',
          tag: 'Lab',
          visual: <TuringMachineTapeLab />,
          notes: (
            <div>
              <p>Try all three machines:</p>
              <ul>
                <li>
                  <strong>Busy Beaver BB(3):</strong> Click <em>Run</em> (or step manually) and watch the head expand
                  across cells <span className="mono">−1…4</span> to leave exactly <strong>6 ones</strong> and hit{' '}
                  <span className="mono">HALT</span> on step <strong>14</strong>!
                </li>
                <li>
                  <strong>0ⁿ1ⁿ Decider:</strong> Try <span className="mono">0011</span> (accept) and{' '}
                  <span className="mono">00111</span> or <span className="mono">0101</span> (reject).
                </li>
                <li>
                  <strong>Binary +1:</strong> Try <span className="mono">1111</span> to see the carry cascade across
                  every cell to produce <span className="mono">10000</span>!
                </li>
              </ul>
            </div>
          ),
        },
      ],
    },
  ],
};
