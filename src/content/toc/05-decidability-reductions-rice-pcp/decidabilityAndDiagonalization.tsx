import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, StateTrace } from '@/primitives';

function LanguageHierarchySvg() {
  return (
    <svg
      viewBox="0 0 800 310"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Venn diagram of Regular, Context-Free, Decidable, Turing-Recognizable (RE), co-RE, and All Languages over Sigma*"
    >
      {/* Universe */}
      <rect x="20" y="16" width="760" height="278" rx="14" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="40" y="40" fontSize="12" fontWeight="700" fill="var(--text-muted)">
        All Languages P(Sigma*) — Uncountably Infinite (2^aleph_0)
      </text>

      {/* RE Ellipse */}
      <ellipse cx="325" cy="172" rx="250" ry="104" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="155" y="102" fontSize="12" fontWeight="700" fill="var(--accent)" textAnchor="middle">
        Turing-Recognizable (RE)
      </text>
      <text x="148" y="156" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text-secondary)" textAnchor="middle">
        A_TM, HALT_TM
      </text>
      <text x="148" y="176" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text-secondary)" textAnchor="middle">
        PCP, E_TM^c
      </text>
      <text x="148" y="196" fontSize="10" fill="var(--text-muted)" textAnchor="middle">
        (may loop on NO)
      </text>

      {/* co-RE Ellipse */}
      <ellipse cx="475" cy="172" rx="250" ry="104" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2" fillOpacity="0.55" />
      <text x="635" y="102" fontSize="12" fontWeight="700" fill="var(--purple)" textAnchor="middle">
        co-Turing-Recognizable
      </text>
      <text x="648" y="156" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text-secondary)" textAnchor="middle">
        A_TM^c, HALT_TM^c
      </text>
      <text x="648" y="176" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text-secondary)" textAnchor="middle">
        E_TM, ALL_CFG
      </text>
      <text x="648" y="196" fontSize="10" fill="var(--text-muted)" textAnchor="middle">
        (may loop on YES)
      </text>

      {/* Decidable intersection */}
      <rect x="276" y="114" width="248" height="118" rx="14" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="400" y="138" fontSize="12.5" fontWeight="700" fill="var(--ok)" textAnchor="middle">
        Decidable (R = RE intersect co-RE)
      </text>
      <text x="400" y="160" fontSize="10.5" fill="var(--text-muted)" textAnchor="middle">
        Always halts: YES or NO
      </text>

      {/* CFG inside Decidable */}
      <rect x="296" y="172" width="208" height="48" rx="8" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="400" y="191" fontSize="11" fontWeight="700" fill="var(--teal)" textAnchor="middle">
        Context-Free &amp; Regular
      </text>
      <text x="400" y="209" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)" textAnchor="middle">
        A_DFA, E_DFA, EQ_DFA, A_CFG, E_CFG
      </text>

      {/* Outside both RE and co-RE */}
      <text x="400" y="280" fontSize="11" fontWeight="700" fill="var(--danger)" textAnchor="middle">
        Neither RE nor co-RE:  EQ_TM ,  REGULAR_TM ,  ALL_TM  (countably many, yet strictly harder!)
      </text>
    </svg>
  );
}

function CantorDiagonalSvg() {
  const rows = [
    { m: 'M_1', bits: ['0', '1', '0', '1', '0'] },
    { m: 'M_2', bits: ['1', '1', '1', '0', '1'] },
    { m: 'M_3', bits: ['0', '0', '0', '1', '0'] },
    { m: 'M_4', bits: ['1', '0', '1', '1', '0'] },
    { m: 'M_5', bits: ['0', '1', '1', '0', '1'] },
  ];
  const flipped = ['1', '0', '1', '0', '0'];

  return (
    <svg
      viewBox="0 0 760 278"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Cantor diagonalization matrix showing how flipping the diagonal entries creates a language differing from every row"
    >
      {/* Header */}
      <text x="120" y="28" fontSize="12" fontWeight="700" fill="var(--text-muted)" textAnchor="middle">
        Machine / Set
      </text>
      {['w_1', 'w_2', 'w_3', 'w_4', 'w_5', '...'].map((w, j) => (
        <text key={w} x={225 + j * 82} y="28" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)" textAnchor="middle">
          {w}
        </text>
      ))}

      {/* Rows */}
      {rows.map((r, i) => {
        const y = 44 + i * 36;
        return (
          <g key={r.m}>
            <rect x="46" y={y} width="132" height="30" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
            <text x="112" y={y + 19} fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)" textAnchor="middle">
              {r.m}
            </text>
            {r.bits.map((b, j) => {
              const isDiag = i === j;
              return (
                <g key={j}>
                  <rect
                    x={190 + j * 82}
                    y={y}
                    width="70"
                    height="30"
                    rx="5"
                    fill={isDiag ? 'var(--danger-soft)' : 'var(--bg-elevated)'}
                    stroke={isDiag ? 'var(--danger)' : 'var(--border)'}
                    strokeWidth={isDiag ? 2 : 1}
                  />
                  <text
                    x={225 + j * 82}
                    y={y + 19}
                    fontSize="12"
                    fontWeight={isDiag ? 800 : 500}
                    fontFamily="var(--font-mono)"
                    fill={isDiag ? 'var(--danger)' : 'var(--text-secondary)'}
                    textAnchor="middle"
                  >
                    {b}
                  </text>
                </g>
              );
            })}
            <text x={225 + 5 * 82} y={y + 19} fontSize="13" fill="var(--text-faint)" textAnchor="middle">
              ...
            </text>
          </g>
        );
      })}

      {/* Diagonal flipped row D */}
      <line x1="40" y1="229" x2="720" y2="229" stroke="var(--border-strong)" strokeWidth="1.5" strokeDasharray="6 4" />
      <rect x="46" y="238" width="132" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="112" y="258" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)" textAnchor="middle">
        D = flip(diag)
      </text>
      {flipped.map((b, j) => (
        <g key={j}>
          <rect x={190 + j * 82} y="238" width="70" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
          <text x={225 + j * 82} y="258" fontSize="12.5" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--ok)" textAnchor="middle">
            {b}
          </text>
        </g>
      ))}
      <text x="635" y="258" fontSize="10.5" fill="var(--ok)" fontWeight="700" textAnchor="middle">
        Differs from EVERY row!
      </text>
    </svg>
  );
}

function DiagonalMachineSvg() {
  return (
    <svg
      viewBox="0 0 780 230"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Block diagram of diagonal machine D calling hypothetical decider H on <M, <M>> and inverting its answer"
    >
      <defs>
        <marker id="dmArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Outer box D */}
      <rect x="130" y="16" width="520" height="196" rx="14" fill="var(--bg-subtle)" stroke="var(--purple)" strokeWidth="2" strokeDasharray="7 4" />
      <text x="150" y="38" fontSize="12.5" fontWeight="700" fill="var(--purple)">
        Contradiction Machine D (built assuming decider H exists)
      </text>

      {/* Input */}
      <rect x="18" y="88" width="84" height="54" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="60" y="111" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)" textAnchor="middle">
        &lt;M&gt;
      </text>
      <text x="60" y="128" fontSize="9.5" fill="var(--text-muted)" textAnchor="middle">
        input TM
      </text>
      <line x1="102" y1="115" x2="180" y2="115" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#dmArr)" />

      {/* Duplicator */}
      <rect x="184" y="84" width="120" height="62" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="244" y="109" fontSize="11.5" fontWeight="700" fill="var(--accent)" textAnchor="middle">
        Pair Builder
      </text>
      <text x="244" y="128" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)" textAnchor="middle">
        &lt;M, &lt;M&gt;&gt;
      </text>
      <line x1="304" y1="115" x2="346" y2="115" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#dmArr)" />

      {/* Hypothetical decider H */}
      <rect x="350" y="72" width="144" height="86" rx="10" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="2" />
      <text x="422" y="102" fontSize="12" fontWeight="700" fill="var(--teal)" textAnchor="middle">
        Decider H
      </text>
      <text x="422" y="120" fontSize="10" fill="var(--text-secondary)" textAnchor="middle">
        Does M accept &lt;M&gt;?
      </text>
      <text x="422" y="138" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)" textAnchor="middle">
        (always halts)
      </text>

      {/* Invert outputs */}
      <line x1="494" y1="95" x2="546" y2="75" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#dmArr)" />
      <text x="515" y="74" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        accept
      </text>
      <rect x="550" y="54" width="84" height="40" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="592" y="78" fontSize="11.5" fontWeight="700" fill="var(--danger)" textAnchor="middle">
        REJECT
      </text>

      <line x1="494" y1="135" x2="546" y2="155" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#dmArr)" />
      <text x="516" y="162" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        reject
      </text>
      <rect x="550" y="136" width="84" height="40" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="592" y="160" fontSize="11.5" fontWeight="700" fill="var(--ok)" textAnchor="middle">
        ACCEPT
      </text>

      {/* Feed D to itself note */}
      <text x="390" y="196" fontSize="11" fontWeight="700" fill="var(--danger)" textAnchor="middle">
        Feed M = D into D:  D accepts &lt;D&gt;  iff  D rejects &lt;D&gt;  —  CONTRADICTION!
      </text>
    </svg>
  );
}

export const decidabilityAndDiagonalizationTopic: Topic = {
  id: 'decidability-and-diagonalization',
  number: '5.1',
  title: 'Decidability, Diagonalization & the Halting Problem',
  summary:
    'Distinguish decidable, Turing-recognizable (RE), and co-RE languages; prove decidability for classical DFA/CFG questions; apply Cantor diagonalization to prove uncountability; and rigorously refute deciders for A_TM and the Halting Problem.',
  status: 'ready',
  sections: [
    {
      id: 'decidable-re-core',
      number: '5.1',
      title: 'Decidable vs. Turing-Recognizable vs. co-RE',
      depth: 'concept',
      summary:
        'A decider always halts with YES or NO, whereas a recognizer may loop forever on NO instances. Combining a recognizer for L with one for its complement yields a decider by running both in parallel.',
      terms: ['Decidable (R)', 'Turing-Recognizable (RE)', 'co-RE', 'Dovetailing', 'A_DFA', 'A_CFG'],
      slides: [
        {
          id: 'ch5-s1-primer',
          title: 'The Fundamental Split: Always Halting vs. Looping Forever',
          subtitle: 'Every computational question asks whether a string belongs to a language L over Sigma*',
          tag: 'Vocabulary Primer',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--ok)' }}>
                    Decidable (R)
                  </div>
                  <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    A Turing Machine <strong>always halts</strong> on every input string w: enters accept if w ∈ L, reject if w ∉ L. Think: guaranteed-terminating algorithm.
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                    Turing-Recognizable (RE)
                  </div>
                  <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    If w ∈ L, the machine <strong>eventually accepts</strong>. If w ∉ L, it may either reject OR <strong>loop forever</strong>. Also called semi-decidable.
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                    co-RE (Complement is RE)
                  </div>
                  <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    If w ∉ L, the machine can <strong>prove NO and halt</strong>. If w ∈ L, it may loop forever searching for a counterexample.
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box" style={{ fontSize: '0.84rem' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Plain-English Analogy: Checking for Bugs
                  </div>
                  <div style={{ color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Testing a program by running inputs is <strong>RE for &ldquo;has a bug&rdquo;</strong>: if a crash exists, you eventually find it and yell YES; if it is bug-free, you run forever without certainty. Proving a program <strong>&ldquo;is bug-free&rdquo;</strong> is therefore <strong>co-RE</strong> (or worse!).
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Encoding Notation <M, w>">
                  Angle brackets <MathFormula tex="\langle M, w \rangle" /> mean a standardized finite string encoding of machine <MathFormula tex="M" /> together with input string <MathFormula tex="w" />. Every decision problem over automata, grammars, or programs becomes a language of encoded instances.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Up to Chapter 4, you asked <em>what kinds of machines recognize a language</em> (DFA, PDA, LBA, Turing Machine). Starting here, we treat the machines themselves as inputs and ask a sharper meta-question: <strong>can a guaranteed-halting algorithm answer every yes/no question about a machine?</strong>
              </p>
              <p>
                Keep the exact asymmetry between <strong>RE</strong> (recursively enumerable) and <strong>co-RE</strong> crisp in your mind. For a language <MathFormula tex="L" />:
              </p>
              <ul>
                <li><strong>Decidable</strong> means no uncertainty ever: wait finitely many steps and you receive a definite YES or NO.</li>
                <li><strong>RE</strong> means YES answers have finite witnesses you can verify/find, while NO answers may silently diverge.</li>
                <li><strong>co-RE</strong> flips the asymmetry: NO answers have finite refutations, while YES answers may diverge.</li>
              </ul>
            </div>
          ),
        },
        {
          id: 'ch5-s1-venn',
          title: 'Mapping the Language Universe: R, RE, co-RE & Beyond',
          subtitle: 'Every decidable problem sits in the intersection of RE and co-RE',
          visual: <LanguageHierarchySvg />,
          notes: (
            <div className="study-notes">
              <p>
                Walk through the diagram from the inside out. Deep in the green center sit classical decidable problems about regular languages (<MathFormula tex="A_{\text{DFA}}, E_{\text{DFA}}, EQ_{\text{DFA}}" />) and context-free languages (<MathFormula tex="A_{\text{CFG}}, E_{\text{CFG}}" />). Notice that <strong>every</strong> decidable language automatically lies inside both <MathFormula tex="\text{RE}" /> and <MathFormula tex="\text{co-RE}" />: if a machine always halts with the right answer, you can flip its accept/reject states to recognize the complement <MathFormula tex="\overline{L}" />.
              </p>
              <p>
                In the blue left crescent live problems where YES is verifiable in finite time, such as the Turing Machine acceptance problem <MathFormula tex="A_{\text{TM}}" />, the Halting Problem <MathFormula tex="\text{HALT}_{\text{TM}}" />, and Post&apos;s Correspondence Problem (<MathFormula tex="\text{PCP}" />). In the purple right crescent sit their complements (<MathFormula tex="\overline{A_{\text{TM}}}, E_{\text{TM}}, \text{ALL}_{\text{CFG}}" />). Finally, outside both ovals sit problems like <MathFormula tex="EQ_{\text{TM}}" /> where <em>neither</em> YES nor NO can be reliably confirmed in finite time!
              </p>
            </div>
          ),
        },
        {
          id: 'ch5-s1-worked',
          title: 'Worked Examples: Deciding DFA & CFG Questions by Hand',
          subtitle: 'Finite state graphs and CNF grammars give exact terminating algorithms',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--teal)' }}>
                  1. A_DFA — Acceptance
                </div>
                <MathFormula tex="A_{\text{DFA}} = \{\langle B, w \rangle : \text{DFA } B \text{ accepts } w\}" display />
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <strong>Algorithm:</strong> Simulate <MathFormula tex="B" /> on <MathFormula tex="w" /> step-by-step. Since <MathFormula tex="|w| = n" /> is finite, simulation terminates in <MathFormula tex="O(n)" /> steps. Accept iff final state is in <MathFormula tex="F" />.
                </div>
              </div>

              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--teal)' }}>
                  2. E_DFA — Emptiness
                </div>
                <MathFormula tex="E_{\text{DFA}} = \{\langle B \rangle : L(B) = \emptyset\}" display />
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <strong>Algorithm:</strong> Run BFS/DFS from start state <MathFormula tex="q_0" /> in <MathFormula tex="O(|Q| + |\delta|)" />. Reject if any accept state in <MathFormula tex="F" /> is reachable; otherwise accept.
                </div>
              </div>

              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                  3. EQ_DFA — Equivalence
                </div>
                <MathFormula tex="EQ_{\text{DFA}} = \{\langle A, B \rangle : L(A) = L(B)\}" display />
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <strong>Symmetric difference trick:</strong> Build product DFA <MathFormula tex="C" /> for <MathFormula tex="(L(A) \cap \overline{L(B)}) \cup (\overline{L(A)} \cap L(B))" />. Then <MathFormula tex="L(A)=L(B) \iff L(C)=\emptyset" />. Run <MathFormula tex="E_{\text{DFA}}" /> on <MathFormula tex="C" />!
                </div>
              </div>

              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                  4. A_CFG — Context-Free Membership
                </div>
                <MathFormula tex="A_{\text{CFG}} = \{\langle G, w \rangle : \text{CFG } G \text{ derives } w\}" display />
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <strong>Why it halts:</strong> Convert <MathFormula tex="G" /> to Chomsky Normal Form (CNF). Any derivation of <MathFormula tex="w" /> with <MathFormula tex="|w| = n > 0" /> takes <strong>exactly</strong> <MathFormula tex="2n - 1" /> steps! Check all <MathFormula tex="(2n-1)" />-step derivations (or use CYK in <MathFormula tex="O(n^3 |G|)" />).
                </div>
              </div>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice the reusable pattern: <strong>reduce a harder decidable problem to an easier one you already proved decidable.</strong> For <MathFormula tex="EQ_{\text{DFA}}" />, instead of checking infinitely many strings, we construct the symmetric difference automaton <MathFormula tex="C" /> and ask our <MathFormula tex="E_{\text{DFA}}" /> decider whether <MathFormula tex="C" /> accepts any string at all.
              </p>
              <p>
                And notice the subtle contrast with CFGs: <MathFormula tex="A_{\text{CFG}}" /> and <MathFormula tex="E_{\text{CFG}}" /> (mark generating variables bottom-up) are decidable, yet <MathFormula tex="EQ_{\text{CFG}}" /> and <MathFormula tex="\text{ALL}_{\text{CFG}}" /> are <strong>undecidable</strong> — we will prove why with PCP at the end of this chapter.
              </p>
            </div>
          ),
        },
        {
          id: 'ch5-s1-dovetail',
          title: 'Theorem: L is Decidable iff L is in RE and co-RE',
          subtitle: 'Parallel simulation (dovetailing) turns two semi-deciders into one total decider',
          visual: (
            <Derivation
              title="Proof by Interleaved Simulation (Dovetailing)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Forward direction (=>)',
                  tex: 'L \\in \\mathsf{R} \\implies L \\in \\mathsf{RE} \\text{ and } \\overline{L} \\in \\mathsf{RE}',
                  note: 'If decider D decides L, then D already recognizes L. Swapping accept/reject states gives a decider (hence recognizer) for the complement L^c.',
                },
                {
                  label: 'Backward assumptions (<=)',
                  tex: 'M_1 \\text{ recognizes } L, \\quad M_2 \\text{ recognizes } \\overline{L}',
                  note: 'On any input w, either w ∈ L (so M_1 halts & accepts in finite steps t_1) or w ∈ L^c (so M_2 halts & accepts in finite steps t_2).',
                },
                {
                  label: 'Why sequential fails',
                  tex: '\\text{Run } M_1(w) \\text{ then } M_2(w) \\implies \\text{HANGS if } w \\notin L!',
                  note: 'If M_1 loops forever on w ∉ L, a sequential wrapper never reaches M_2.',
                },
                {
                  label: 'Interleaved decider M(w)',
                  tex: '\\text{For } i = 1, 2, 3, \\dots : \\text{ simulate step } i \\text{ of } M_1(w) \\text{ and } M_2(w)',
                  note: 'Run both machines in lockstep on separate tapes. Because w ∈ L ∪ L^c, at step min(t_1, t_2) one of them MUST accept. If M_1 accepts, M accepts; if M_2 accepts, M rejects.',
                },
              ]}
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                This theorem is one of the highest-leverage proof tools in all of computability theory. Whenever we later prove that <MathFormula tex="A_{\text{TM}}" /> is Turing-recognizable (RE) yet <strong>undecidable</strong>, this theorem instantly hands us a bonus corollary for free: <strong><MathFormula tex="\overline{A_{\text{TM}}}" /> is not even Turing-recognizable!</strong>
              </p>
              <p>
                Also remember the terminology <em>dovetailing</em>: interleaving infinitely many or multiple potentially non-terminating computations by taking 1 step of each per round so no single infinite loop starves the others.
              </p>
            </div>
          ),
        },
        {
          id: 'ch5-s1-check',
          title: 'Quick Check: Decidable vs. RE vs. co-RE',
          visual: (
            <CheckQuestion
              prompt="Suppose a problem L is known to be co-RE (its complement L^c is Turing-recognizable), and someone also proves that L is undecidable. What can you conclude about L?"
              options={[
                { id: 'a', label: 'L is still Turing-recognizable (RE), just slower than decidable.' },
                { id: 'b', label: 'L cannot be Turing-recognizable (L is NOT in RE).' },
                { id: 'c', label: 'L^c must be decidable.' },
                { id: 'd', label: 'Neither L nor L^c can have a verifier.' },
              ]}
              correctId="b"
              explanation="By Theorem 5.1, L is decidable iff both L ∈ RE and L ∈ co-RE. Since L ∈ co-RE is given, if L were also in RE then L would be decidable — contradicting the premise that L is undecidable. Therefore L ∉ RE."
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Test yourself mentally: whenever you hear &ldquo;undecidable&rdquo; paired with either &ldquo;in RE&rdquo; or &ldquo;in co-RE&rdquo;, the complementary half is immediately ruled out.
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'cantor-diagonalization',
      number: '5.2',
      title: 'Countability & Cantor Diagonalization',
      depth: 'mechanism',
      summary:
        'There are only countably many Turing Machines, yet uncountably many languages over any non-empty alphabet. Cantor diagonalization proves most languages have no program at all.',
      terms: ['Countable Set', 'Bijection', 'Cantor Diagonalization', 'Power Set', 'Uncountable'],
      slides: [
        {
          id: 'ch5-s2-countable',
          title: 'Why Are There More Problems Than Programs?',
          subtitle: 'Every Turing Machine is a finite string, while a language is an arbitrary infinite subset of Sigma*',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                    Set of All Turing Machines: Countable
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Every TM <MathFormula tex="M" /> is described by a finite string <MathFormula tex="\langle M \rangle \in \Sigma^*" />. List all finite strings in <strong>shortlex order</strong>:
                  </div>
                  <div className="mono" style={{ fontSize: '0.79rem', marginTop: '0.45rem', color: 'var(--accent)' }}>
                    ε, 0, 1, 00, 01, 10, 11, 000, 001, ...
                  </div>
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
                    Filter out syntactically invalid strings → you get a complete list <MathFormula tex="M_1, M_2, M_3, \dots" /> indexed by <MathFormula tex="\mathbb{N}" />.
                  </div>
                </div>

                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--danger)' }}>
                    Set of All Languages: Uncountable
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    A language <MathFormula tex="L \subseteq \Sigma^*" /> can be represented by its infinite binary <strong>characteristic sequence</strong>:
                  </div>
                  <div className="mono" style={{ fontSize: '0.79rem', marginTop: '0.45rem', color: 'var(--danger)' }}>
                    χ_L = (1, 0, 1, 1, 0, 0, 1, ...) ∈ {'{0,1}'}^ω
                  </div>
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
                    Bit <MathFormula tex="j" /> is 1 iff the <MathFormula tex="j" />-th string <MathFormula tex="w_j \in L" />. That is as big as the real interval <MathFormula tex="[0, 1]" />!
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box" style={{ fontSize: '0.83rem' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Definition: When Do Two Infinite Sets Have the Same Size?
                  </div>
                  <div style={{ color: 'var(--text-secondary)' }}>
                    Georg Cantor (1873): Two sets <MathFormula tex="A" /> and <MathFormula tex="B" /> have the same cardinality iff there exists a <strong>bijection</strong> <MathFormula tex="f : A \to B" /> (both one-to-one and onto). A set is <em>countable</em> if it is finite or has a bijection with <MathFormula tex="\mathbb{N} = \{1, 2, 3, \dots\}" />.
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Instant Counting Proof That Non-RE Languages Exist">
                  Since there are only <MathFormula tex="\aleph_0" /> (countably many) Turing Machines and <MathFormula tex="2^{\aleph_0} > \aleph_0" /> languages, <strong>almost every language is not even Turing-recognizable</strong> — let alone decidable!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Before proving a <em>specific</em> problem like the Halting Problem is undecidable, Cantor&apos;s cardinality argument gives you the stunning 30,000-foot view: <strong>undecidability is not a weird edge case — computability is the rare exception.</strong>
              </p>
              <p>
                Why is <MathFormula tex="\Sigma^*" /> countable even though it is infinite? Because listing strings by length first (and lexicographically within each length — called <em>shortlex</em> or <em>canonical</em> order) guarantees every finite string appears at a finite index! In contrast, naive lexicographical order (<MathFormula tex="\varepsilon, 0, 00, 000, \dots" />) would never reach the string <MathFormula tex="1" />.
              </p>
            </div>
          ),
        },
        {
          id: 'ch5-s2-diag-visual',
          title: 'Cantor Diagonalization: Constructing the Missing Language D',
          subtitle: 'Flipping every entry along the main diagonal guarantees D disagrees with row i on input w_i',
          visual: <CantorDiagonalSvg />,
          notes: (
            <div className="study-notes">
              <p>
                Suppose a skeptic claims: &ldquo;I have a complete numbered table of <strong>all</strong> languages (or all Turing Machines), <MathFormula tex="M_1, M_2, M_3, \dots" />.&rdquo; Row <MathFormula tex="i" />, column <MathFormula tex="j" /> stores <MathFormula tex="1" /> if <MathFormula tex="w_j \in L(M_i)" />, and <MathFormula tex="0" /> otherwise.
              </p>
              <p>
                Now march down the red diagonal <MathFormula tex="(i, i)" /> and flip every bit to build the green row <MathFormula tex="D" />: put <MathFormula tex="w_i \in D \iff w_i \notin L(M_i)" />. Can <MathFormula tex="D" /> equal row <MathFormula tex="M_{3}" />? No — they disagree at column <MathFormula tex="w_3" />! Can <MathFormula tex="D" /> equal row <MathFormula tex="M_{1000}" />? No — they disagree at column <MathFormula tex="w_{1000}" />! Therefore <MathFormula tex="D" /> is missing from the entire infinite table, proving no complete enumeration of <MathFormula tex="\mathcal{P}(\Sigma^*)" /> exists.
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'atm-and-halting',
      number: '5.3',
      title: 'A_TM and the Halting Problem',
      depth: 'mechanism',
      summary:
        'Using the Universal Turing Machine U and diagonalization, we prove A_TM is undecidable, its complement is not RE, and HALT_TM is undecidable.',
      terms: ['A_TM', 'Universal Turing Machine', 'Halting Problem', 'HALT_TM', 'Diagonalization'],
      slides: [
        {
          id: 'ch5-s3-atm-def',
          title: 'A_TM: The Universal Acceptance Problem',
          subtitle: 'Does a given Turing Machine M accept a given input string w?',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <MathFormula tex="A_{\text{TM}} = \{\langle M, w \rangle : M \text{ is a TM and } M \text{ accepts } w\}" display />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--ok)' }}>
                    Why A_TM IS Turing-Recognizable (RE)
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    The <strong>Universal Turing Machine (U)</strong> takes <MathFormula tex="\langle M, w \rangle" /> and simulates <MathFormula tex="M" /> on <MathFormula tex="w" /> step-by-step:
                    <br />• If <MathFormula tex="M" /> enters <MathFormula tex="q_{\text{accept}}" />, <MathFormula tex="U" /> accepts.
                    <br />• If <MathFormula tex="M" /> enters <MathFormula tex="q_{\text{reject}}" />, <MathFormula tex="U" /> rejects.
                    <br />• If <MathFormula tex="M" /> loops forever, <MathFormula tex="U" /> loops forever (allowed for RE!).
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--danger)' }}>
                    Why U Is Not a Decider
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    For a DFA, there are finitely many states so a loop guarantees repetition. For a TM, the tape can grow <strong>without bound</strong> — so you cannot set a fixed step limit that catches all infinite loops!
                  </div>
                </div>
              </div>
              <Callout kind="production" title="Universal TMs Invented the Stored-Program Computer">
                Alan Turing&apos;s 1936 Universal TM treats code (<MathFormula tex="\langle M \rangle" />) and data (<MathFormula tex="w" />) on the very same tape — the exact conceptual blueprint of the von Neumann CPU, Python interpreter, and JVM.
              </Callout>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice how cleanly <MathFormula tex="A_{\text{TM}}" /> separates two concepts learners often mix up: it is <strong>Turing-recognizable</strong> (the Universal TM <MathFormula tex="U" /> recognizes it easily!), yet as we prove next, it is <strong>not decidable</strong>.
              </p>
            </div>
          ),
        },
        {
          id: 'ch5-s3-diagonal-d',
          title: 'Visual Proof: The Contradiction Machine D',
          subtitle: 'Assume a decider H for A_TM exists, wrap it in D, and run D on its own description <D>',
          visual: <DiagonalMachineSvg />,
          notes: (
            <div className="study-notes">
              <p>
                Here is the most famous 5-line proof in computer science (Turing, 1936). Suppose for contradiction that a decider <MathFormula tex="H" /> decides <MathFormula tex="A_{\text{TM}}" />: it always halts, accepting iff <MathFormula tex="M" /> accepts <MathFormula tex="w" />.
              </p>
              <p>
                Build a new machine <MathFormula tex="D" /> that takes a machine description <MathFormula tex="\langle M \rangle" />, copies it to form <MathFormula tex="\langle M, \langle M \rangle \rangle" />, feeds that pair into <MathFormula tex="H" />, and <strong>outputs the opposite</strong> of <MathFormula tex="H" />. Because <MathFormula tex="H" /> always halts, <MathFormula tex="D" /> is a valid, always-halting Turing Machine — so <MathFormula tex="D" /> has its own finite description <MathFormula tex="\langle D \rangle" />.
              </p>
              <p>
                Now run <MathFormula tex="D" /> on input <MathFormula tex="\langle D \rangle" />:
              </p>
              <ul>
                <li>If <MathFormula tex="D" /> accepts <MathFormula tex="\langle D \rangle" />, then <MathFormula tex="H" /> must have returned <em>reject</em> — meaning <MathFormula tex="D" /> does NOT accept <MathFormula tex="\langle D \rangle" />!</li>
                <li>If <MathFormula tex="D" /> rejects <MathFormula tex="\langle D \rangle" />, then <MathFormula tex="H" /> must have returned <em>accept</em> — meaning <MathFormula tex="D" /> accepts <MathFormula tex="\langle D \rangle" />!</li>
              </ul>
              <p>
                Both cases contradict themselves. Therefore, the assumed decider <MathFormula tex="H" /> <strong>cannot exist</strong>!
              </p>
            </div>
          ),
        },
        {
          id: 'ch5-s3-halt-trace',
          title: 'Step-by-Step: From A_TM to HALT_TM (Proof by Contradiction)',
          subtitle: 'If you could detect infinite loops, you could decide A_TM simply by running M safely',
          visual: (
            <StateTrace
              title="Solving A_TM Using a Hypothetical HALT_TM Decider R"
              columns={['Execution Step', 'State / Action', 'Why It Works']}
              steps={[
                {
                  label: 'Input',
                  summary: 'Decider S receives <M, w> and wants to know if M accepts w.',
                  status: 'normal',
                  state: {
                    input: '<M, w>',
                    oracle_R: 'assumed decider for HALT_TM',
                    goal: 'accept iff M accepts w',
                  },
                },
                {
                  label: 'Call R(<M, w>)',
                  summary: 'Ask R whether M ever halts on input w. R is guaranteed to finish!',
                  status: 'normal',
                  state: {
                    input: '<M, w>',
                    oracle_R: 'running HALT check...',
                    goal: 'avoid infinite loops',
                  },
                },
                {
                  label: 'Branch: R rejects',
                  summary: 'R promises M loops forever on w, so M can NEVER accept w. S safely rejects!',
                  status: 'ok',
                  state: {
                    input: '<M, w>',
                    oracle_R: 'REJECT (M loops)',
                    goal: 'S outputs REJECT & halts',
                  },
                },
                {
                  label: 'Branch: R accepts',
                  summary: 'R promises M halts in finitely many steps! S safely simulates M(w) to completion and echoes its result.',
                  status: 'fault',
                  state: {
                    input: '<M, w>',
                    oracle_R: 'ACCEPT (M halts)',
                    goal: 'S decides A_TM -> CONTRADICTION!',
                  },
                },
              ]}
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                This is your first <strong>Turing reduction proof</strong>: to prove a new problem <MathFormula tex="\text{HALT}_{\text{TM}}" /> is undecidable, pretend a decider <MathFormula tex="R" /> exists for it and use <MathFormula tex="R" /> as a subroutine to decide the already-proven-undecidable <MathFormula tex="A_{\text{TM}}" />. Because <MathFormula tex="A_{\text{TM}}" /> has no decider, neither does <MathFormula tex="\text{HALT}_{\text{TM}}" />!
              </p>
              <p>
                Also capture the instant corollary from Section 5.1: since <MathFormula tex="A_{\text{TM}} \in \text{RE}" /> and <MathFormula tex="A_{\text{TM}} \notin \text{R}" />, its complement <MathFormula tex="\overline{A_{\text{TM}}}" /> is <strong>not even Turing-recognizable (not in RE)</strong>.
              </p>
            </div>
          ),
        },
        {
          id: 'ch5-s3-check',
          title: 'Quick Check: Self-Referential Diagonalization',
          visual: (
            <CheckQuestion
              prompt="In the diagonalization proof that A_TM is undecidable, why must we assume H is a decider (always halts) rather than merely a recognizer (in RE)?"
              options={[
                { id: 'a', label: 'Because a recognizer cannot read descriptions of other Turing Machines.' },
                { id: 'b', label: 'Because universal simulation requires a decidable alphabet.' },
                { id: 'c', label: 'Because recognizers cannot flip YES to NO on finite strings.' },
                { id: 'd', label: 'Because if H only recognized A_TM, D could loop forever on <D> when H loops — producing no contradiction!' },
              ]}
              correctId="d"
              explanation="If H merely recognizes A_TM, then on input <D, <D>>, H is allowed to loop forever when D does not accept <D>. Then D also loops forever (so D fails to accept <D>), which is completely consistent — zero contradiction! Indeed, the Universal TM U IS a recognizer for A_TM."
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Catching that subtle requirement — <em>H must always halt</em> — is the #1 insight check on computability exams and systems-verification interviews.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
