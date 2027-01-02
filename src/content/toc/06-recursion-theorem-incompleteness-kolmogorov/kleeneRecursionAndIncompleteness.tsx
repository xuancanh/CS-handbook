import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment, MathFormula } from '@/primitives';

function QuineArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 780 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Two-part Kleene quine machine SELF = A followed by B printing its own description <A><B>"
    >
      <defs>
        <marker id="qArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Outer box SELF */}
      <rect x="24" y="16" width="732" height="218" rx="14" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="2" strokeDasharray="7 4" />
      <text x="44" y="40" fontSize="12.5" fontWeight="700" fill="var(--accent)">
        Machine SELF = A followed by B  (ignores input, prints &lt;A&gt;&lt;B&gt; = &lt;SELF&gt;)
      </text>

      {/* Part A */}
      <rect x="52" y="68" width="212" height="96" rx="10" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="2" />
      <text x="158" y="94" fontSize="12.5" fontWeight="700" fill="var(--teal)" textAnchor="middle">
        Part A = P(&lt;B&gt;)
      </text>
      <text x="158" y="114" fontSize="10.5" fill="var(--text-secondary)" textAnchor="middle">
        Hardcoded printer of string &lt;B&gt;
      </text>
      <text x="158" y="133" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)" textAnchor="middle">
        writes &lt;B&gt; onto tape
      </text>
      <text x="158" y="150" fontSize="9.5" fill="var(--teal)" textAnchor="middle">
        (data-as-code seed)
      </text>

      {/* Arrow A -> B */}
      <line x1="264" y1="116" x2="322" y2="116" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#qArr)" />
      <text x="293" y="106" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)" textAnchor="middle">
        &lt;B&gt;
      </text>

      {/* Part B */}
      <rect x="326" y="68" width="246" height="96" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2" />
      <text x="449" y="94" fontSize="12.5" fontWeight="700" fill="var(--purple)" textAnchor="middle">
        Part B (Fixed Reconstructor)
      </text>
      <text x="449" y="114" fontSize="10.5" fill="var(--text-secondary)" textAnchor="middle">
        1. Reads &lt;B&gt; from tape
      </text>
      <text x="449" y="132" fontSize="10.5" fill="var(--text-secondary)" textAnchor="middle">
        2. Computes q(&lt;B&gt;) = &lt;P(&lt;B&gt;)&gt; = &lt;A&gt;
      </text>
      <text x="449" y="150" fontSize="10.5" fill="var(--text-secondary)" textAnchor="middle">
        3. Outputs &lt;A&gt; concatenated with &lt;B&gt;
      </text>

      {/* Arrow B -> Output */}
      <line x1="572" y1="116" x2="618" y2="116" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#qArr)" />

      {/* Output */}
      <rect x="622" y="84" width="112" height="64" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="678" y="111" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)" textAnchor="middle">
        &lt;A&gt;&lt;B&gt;
      </text>
      <text x="678" y="131" fontSize="10" fill="var(--ok)" textAnchor="middle">
        = &lt;SELF&gt;!
      </text>

      {/* Bottom explanation */}
      <text x="390" y="202" fontSize="11" fill="var(--text-muted)" textAnchor="middle">
        Notice the order:  Define B FIRST (it does not mention A!)  -&gt;  Then compute A = q(&lt;B&gt;)  -&gt;  Zero circularity!
      </text>
    </svg>
  );
}

function GodelHierarchySvg() {
  return (
    <svg
      viewBox="0 0 780 235"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Provable sentences inside a formal system F versus True sentences in arithmetic N showing the unprovable true gap"
    >
      {/* All True sentences */}
      <rect x="28" y="20" width="724" height="196" rx="14" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="50" y="46" fontSize="12.5" fontWeight="700" fill="var(--accent)">
        Th(N, +, x) — All TRUE Sentences of Arithmetic  (NOT even Turing-recognizable!)
      </text>

      {/* Provable sentences */}
      <rect x="60" y="72" width="380" height="122" rx="12" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="250" y="102" fontSize="12.5" fontWeight="700" fill="var(--ok)" textAnchor="middle">
        Provable in Sound System F (e.g. PA, ZFC)
      </text>
      <text x="250" y="126" fontSize="11" fill="var(--text-secondary)" textAnchor="middle">
        Enumerate all finite proofs π_1, π_2, π_3, ...
      </text>
      <text x="250" y="146" fontSize="11" fill="var(--text-secondary)" textAnchor="middle">
        Checking each proof is DECIDABLE!
      </text>
      <text x="250" y="170" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)" textAnchor="middle">
        =&gt; Set of Provable Theorems is RE!
      </text>

      {/* Gap region */}
      <rect x="470" y="72" width="256" height="122" rx="12" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2" strokeDasharray="6 4" />
      <text x="598" y="104" fontSize="12.5" fontWeight="700" fill="var(--danger)" textAnchor="middle">
        TRUE but UNPROVABLE in F!
      </text>
      <text x="598" y="128" fontSize="10.5" fill="var(--text-secondary)" textAnchor="middle">
        If Provable == True, then
      </text>
      <text x="598" y="146" fontSize="10.5" fill="var(--text-secondary)" textAnchor="middle">
        dovetailing proofs &amp; negations
      </text>
      <text x="598" y="164" fontSize="10.5" fontWeight="700" fill="var(--danger)" textAnchor="middle">
        would decide A_TM! (Impossible)
      </text>
    </svg>
  );
}

export const kleeneRecursionAndIncompletenessTopic: Topic = {
  id: 'kleene-recursion-and-incompleteness',
  number: '6.1',
  title: "Kleene's Recursion Theorem & Gödel's Incompleteness",
  summary:
    'Understand how programs legally obtain their own source code via Kleene’s Fixed-Point / Recursion Theorem, build quines and 3-line undecidability proofs, and prove Gödel’s First Incompleteness Theorem directly from computability.',
  status: 'ready',
  sections: [
    {
      id: 'kleene-recursion-theorem',
      number: '6.1',
      title: "Self-Reference & Kleene's Recursion Theorem",
      depth: 'concept',
      summary:
        'A Turing Machine can compute its own description <M> without circularity by splitting into a data-printing part A and a reconstructing part B — unlocking quines and fixed-point theorems.',
      terms: ['Quine', 'Recursion Theorem', 'Fixed-Point Theorem', 's-m-n Theorem', 'q(w)'],
      slides: [
        {
          id: 'ch6-s1-primer',
          title: 'Can a Program Print Its Own Source Code Without Reading Disk?',
          subtitle: 'The naive attempt causes infinite regress — Kleene showed the clean two-module escape',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--danger)' }}>
                    Naive Attempt (Infinite Regress)
                  </div>
                  <div className="mono" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.35rem' }}>
                    print(&quot;print(\&quot;print(...\&quot;)&quot;)
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
                    Every string quote is strictly shorter than the code containing it — so naive nesting never finishes!
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--ok)' }}>
                    Kleene&apos;s Key Insight: The Function q(w)
                  </div>
                  <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Given <em>any</em> string <MathFormula tex="w" />, define <MathFormula tex="q(w) = \langle P_w \rangle" /> to be the description of a trivial TM that ignores its input, writes <MathFormula tex="w" /> onto the tape, and halts. Clearly <MathFormula tex="q" /> is <strong>computable</strong>!
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box" style={{ fontSize: '0.84rem' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    What Is a Quine?
                  </div>
                  <div style={{ color: 'var(--text-secondary)' }}>
                    A <strong>quine</strong> is a non-empty program that takes no input and produces an exact copy of its own source code as output (named after logician Willard Van Orman Quine). In biology, DNA + ribosomes implement the exact same self-reproducing architecture!
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Statement of Kleene's Recursion Theorem (1938)">
                  Let <MathFormula tex="T" /> be any computable Turing Machine taking two inputs <MathFormula tex="\langle M, w \rangle" />. Then there exists a Turing Machine <MathFormula tex="R" /> that on input <MathFormula tex="w" /> behaves identically to <MathFormula tex="T(\langle R \rangle, w)" />! In short: <em>any pseudocode may freely use the phrase &ldquo;obtain my own description &lt;R&gt;.&rdquo;</em>
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Many students first treat self-reference as magic or a hack. Kleene&apos;s Recursion Theorem reveals it as a rock-solid mathematical fact: <strong>every Turing-complete language lets a program construct its own source text cleanly in memory.</strong>
              </p>
              <p>
                Read the two halves of the next diagram carefully — it removes 100% of the mystery in 15 seconds.
              </p>
            </div>
          ),
        },
        {
          id: 'ch6-s1-quine-svg',
          title: 'Two-Part Architecture: SELF = A Followed by B',
          subtitle: 'Define B first using only the computable function q — then freeze A = q(<B>)',
          visual: <QuineArchitectureSvg />,
          notes: (
            <div className="study-notes">
              <p>
                Follow the arrows from right to left when <em>designing</em> the machine, and from left to right when <em>running</em> it:
              </p>
              <ol>
                <li><strong>Design Part B first:</strong> B expects some machine description <MathFormula tex="\langle M \rangle" /> on its tape. It computes <MathFormula tex="q(\langle M \rangle) = \langle P_{\langle M \rangle} \rangle" /> and prints the combined machine description <MathFormula tex="\langle P_{\langle M \rangle} M \rangle" />. Notice B does <em>not</em> mention A!</li>
                <li><strong>Now define Part A:</strong> Since <MathFormula tex="\langle B \rangle" /> is now a concrete finished string, define <MathFormula tex="A = P_{\langle B \rangle}" /> (the dumb machine that prints <MathFormula tex="\langle B \rangle" />).</li>
                <li><strong>Glue them together as SELF = AB:</strong> When run, A prints <MathFormula tex="\langle B \rangle" /> and hands off to B. B computes <MathFormula tex="q(\langle B \rangle) = \langle A \rangle" />, combines it with <MathFormula tex="\langle B \rangle" />, and outputs <MathFormula tex="\langle A \rangle \langle B \rangle = \langle \text{SELF} \rangle" />!</li>
              </ol>
              <p>
                To prove the <em>full Recursion Theorem</em> for any machine <MathFormula tex="T(\langle R \rangle, w)" />, simply add a <strong>Part T</strong> at the end: A saves <MathFormula tex="w" /> and prints <MathFormula tex="\langle BT \rangle" />; B computes <MathFormula tex="\langle A \rangle = q(\langle BT \rangle)" /> and builds <MathFormula tex="\langle ABT \rangle = \langle R \rangle" />; then T executes on <MathFormula tex="(\langle R \rangle, w)" />!
              </p>
            </div>
          ),
        },
        {
          id: 'ch6-s1-code',
          title: 'Worked Example: A 2-Line Python Quine Under the Microscope',
          subtitle: 'Watch Part A (string data) and Part B (format printer) mirror the formal TM proof',
          visual: (
            <CodeWalkthrough
              title="Python Quine Mapped Directly to Kleene's SELF = AB"
              filename="quine.py"
              language="python"
              code={`template = 'template = %r\\nprint(template %% template)'
print(template % template)`}
              steps={[
                {
                  title: 'Part A: Data-as-Code seed',
                  lines: [1],
                  tag: 'PART A',
                  explanation:
                    'Assigns a literal string holding the ENTIRE program template, with %r acting as the placeholder for its own quoted representation and %% escaping a literal %.',
                },
                {
                  title: 'Part B: Self-reconstructing printer',
                  lines: [2],
                  tag: 'PART B',
                  explanation:
                    'Applies % formatting to substitute template into %r (adding quotes and escaping \\n -> \\\\n — exactly the role of Kleene’s computable function q!) and prints both line 1 and line 2 verbatim.',
                },
              ]}
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Compare the Python code line-by-line with the SVG on the previous slide: <code>%r</code> plays the exact role of <MathFormula tex="q" /> — it takes raw text and wraps it into a valid Python expression that evaluates back to that raw text.
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'recursion-proofs-and-fixed-points',
      number: '6.2',
      title: 'Short Undecidability Proofs & the Fixed-Point Form',
      depth: 'mechanism',
      summary:
        'With Kleene’s Recursion Theorem, proving A_TM and MIN_TM undecidable takes just four lines — and the Fixed-Point form shows every computable code transformation preserves some machine’s behavior.',
      terms: ['MIN_TM', 'Fixed-Point Theorem', 'Self-Reference', 'Code Transformation'],
      slides: [
        {
          id: 'ch6-s2-short-proofs',
          title: 'Two Stunning 4-Line Undecidability Proofs',
          subtitle: 'Once a TM can inspect its own encoding <M>, contradictions become almost effortless',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
              <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                  1. A_TM Undecidable (4 Lines!)
                </div>
                <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Assume decider <MathFormula tex="H" /> decides <MathFormula tex="A_{\text{TM}}" />. Build TM <MathFormula tex="B" /> on input <MathFormula tex="w" />:
                  <br />1. Obtain own description <MathFormula tex="\langle B \rangle" /> (Recursion Thm).
                  <br />2. Run <MathFormula tex="H(\langle B, w \rangle)" />.
                  <br />3. If <MathFormula tex="H" /> accepts, <strong>reject</strong>; else <strong>accept</strong>!
                  <br /><em>B does the exact opposite of what H predicts for B!</em>
                </div>
              </div>

              <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                  2. MIN_TM Is Not Even RE!
                </div>
                <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  <MathFormula tex="\text{MIN}_{\text{TM}} = \{\langle M \rangle : \text{no shorter TM has } L(M')=L(M)\}" />.
                  <br />Suppose enumerator <MathFormula tex="E" /> lists <MathFormula tex="\text{MIN}_{\text{TM}}" />. Build <MathFormula tex="C" /> on input <MathFormula tex="w" />:
                  <br />1. Obtain own description <MathFormula tex="\langle C \rangle" />.
                  <br />2. Wait until <MathFormula tex="E" /> outputs a TM <MathFormula tex="\langle D \rangle" /> with <strong><MathFormula tex="|\langle D \rangle| > |\langle C \rangle|" /></strong>.
                  <br />3. Simulate <MathFormula tex="D(w)" />!
                  <br /><em>Then L(C) = L(D), yet C is shorter than D — contradicting D ∈ MIN_TM!</em>
                </div>
              </div>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Pause and savor the <MathFormula tex="\text{MIN}_{\text{TM}}" /> proof — it shows something even stronger than undecidability: <strong>no algorithm can even list all minimal programs</strong> (i.e., <MathFormula tex="\text{MIN}_{\text{TM}} \notin \text{RE}" />). That immediately foreshadows the uncomputability of Kolmogorov complexity <MathFormula tex="K(x)" /> later in this chapter!
              </p>
              <p>
                Also note <strong>Rogers&apos; Fixed-Point Theorem</strong> (equivalent to Kleene&apos;s Recursion Theorem): for any total computable function <MathFormula tex="t : \Sigma^* \to \Sigma^*" /> transforming TM code, there exists a TM <MathFormula tex="F" /> such that <MathFormula tex="L(F) = L(t(\langle F \rangle))" /> — no obfuscator or compiler pass can change the behavior of <em>every</em> program!
              </p>
            </div>
          ),
        },
        {
          id: 'ch6-s2-check',
          title: 'Quick Check: Kleene’s Fixed-Point Theorem',
          visual: (
            <CheckQuestion
              prompt="In the 4-line proof that MIN_TM is not Turing-recognizable (RE), why is enumerator E guaranteed to eventually output some TM D strictly longer than C?"
              options={[
                { id: 'a', label: 'Because E must print the entire alphabet before halting.' },
                { id: 'b', label: 'Because infinitely many distinct languages exist, so MIN_TM is infinite — while only finitely many descriptions have length <= |<C>|.' },
                { id: 'c', label: 'Because C is padded to length 0 by the Recursion Theorem.' },
                { id: 'd', label: 'Because every Turing Machine is strictly longer than a DFA.' },
              ]}
              correctId="b"
              explanation="Every Turing-recognizable language has at least one shortest TM description in MIN_TM. Since there are infinitely many distinct RE languages and only finitely many strings of length <= |<C>|, MIN_TM must be infinite and therefore MUST contain descriptions strictly longer than |<C>|."
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice how cleanly the Recursion Theorem combines with a simple pigeonhole fact (&ldquo;finitely many short strings vs. infinitely many minimal machines&rdquo;).
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'godel-incompleteness',
      number: '6.3',
      title: "Gödel's First Incompleteness Theorem via Computability",
      depth: 'internals',
      summary:
        'Using the undecidability of A_TM (or Halting), we give a crystal-clear proof that any consistent, sound, effectively axiomatizable system containing basic arithmetic must leave true statements unprovable.',
      terms: ["Gödel's First Incompleteness Theorem", 'Soundness', 'Completeness', 'Peano Arithmetic', 'Th(N, +, x)'],
      slides: [
        {
          id: 'ch6-s3-gap',
          title: 'True vs. Provable: The Unbridgeable Gap in Arithmetic',
          subtitle: 'Checking a proof is decidable — so all provable theorems form an RE set, while all truths do not',
          visual: <GodelHierarchySvg />,
          notes: (
            <div className="study-notes">
              <p>
                Kurt Gödel&apos;s 1931 theorem shocked mathematics by shattering David Hilbert&apos;s dream of a single complete, decidable axiom system for all truth. Viewing it through computability theory makes the proof shockingly short and intuitive!
              </p>
              <p>
                A formal proof system <MathFormula tex="F" /> (like Peano Arithmetic or ZFC set theory) has a <strong>decidable proof checker</strong>: given a sentence <MathFormula tex="\varphi" /> and a finite proof string <MathFormula tex="\pi" />, a computer can verify line-by-line whether <MathFormula tex="\pi" /> follows the rules of <MathFormula tex="F" />. Because we can enumerate all candidate proofs <MathFormula tex="\pi_1, \pi_2, \dots" />, the set of theorems provable in <MathFormula tex="F" /> is automatically <strong>RE</strong>.
              </p>
            </div>
          ),
        },
        {
          id: 'ch6-s3-proof',
          title: 'Proof of Gödel’s First Incompleteness Theorem via HALT_TM',
          subtitle: 'Assume F is sound, effective, and complete — then F decides whether any Turing Machine halts!',
          visual: (
            <Derivation
              title="Computability Proof of Incompleteness"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Encode halting as an arithmetic sentence',
                  tex: '\\forall \\langle M, w \\rangle,\\; \\exists \\text{ sentence } \\varphi_{M,w} \\text{ in } (\\mathbb{N}, +, \\times):\\; \\mathbb{N} \\models \\varphi_{M,w} \\iff M \\text{ halts on } w',
                  note: 'Using Gödel numbering (or Matiyasevich’s Diophantine polynomials), "there exists a finite halting computation history t for M on w" is expressible purely with +, ×, =, and quantifiers!',
                },
                {
                  label: 'Assume F is sound and complete',
                  tex: '\\forall \\varphi:\\quad (F \\vdash \\varphi \\iff \\mathbb{N} \\models \\varphi)',
                  note: 'Soundness means F never proves a false statement. Completeness means for every true sentence φ, F proves φ (and for every false φ, F proves ¬φ).',
                },
                {
                  label: 'Build a decider for HALT_TM',
                  tex: '\\text{Enumerate all proofs } \\pi_1, \\pi_2, \\dots \\text{ until } (F \\vdash \\varphi_{M,w}) \\text{ or } (F \\vdash \\neg \\varphi_{M,w})',
                  note: 'By completeness, one of the two proofs MUST appear in finite time! If F proves φ_{M,w}, accept (M halts); if F proves ¬φ_{M,w}, reject (M loops).',
                },
                {
                  label: 'Contradiction!',
                  tex: '\\text{HALT}_{\\text{TM}} \\text{ is undecidable} \\implies F \\text{ cannot be both sound and complete!}',
                  note: 'Furthermore, Rosser’s trick weakens soundness to mere consistency (no contradictions), and Gödel’s Second Theorem proves consistent F cannot even prove its own consistency Con(F)!',
                },
              ]}
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                What a payoff from Chapters 4 and 5! Instead of wrestling with pages of syntactic arithmetization lemmas, our knowledge of <strong>undecidability of HALT_TM</strong> delivers Gödel&apos;s First Incompleteness Theorem in four transparent lines.
              </p>
              <p>
                Even better, it explains a subtle real-world distinction: <strong>Presburger arithmetic</strong> <MathFormula tex="(\mathbb{N}, +)" /> (addition only, <em>no multiplication</em>) IS complete and decidable (Cooper/Fischer–Rabin)! The moment you add multiplication <MathFormula tex="\times" />, you can encode Turing Machine tape histories and hit Gödel&apos;s wall instantly.
              </p>
            </div>
          ),
        },
        {
          id: 'ch6-s3-check',
          title: 'Quick Check: Scope of Gödel’s Incompleteness Theorem',
          visual: (
            <CheckQuestion
              prompt="Which assumption of Gödel’s First Incompleteness Theorem fails for Presburger arithmetic (natural numbers with + and =, but NO multiplication ×)?"
              options={[
                { id: 'a', label: 'Proof checking is undecidable in Presburger arithmetic.' },
                { id: 'b', label: 'Presburger arithmetic is inconsistent (proves 0 = 1).' },
                { id: 'c', label: 'Presburger arithmetic is complete and decidable — it is NOT expressive enough to encode arbitrary Turing Machine computations!' },
                { id: 'd', label: 'Presburger arithmetic has uncountably many axioms.' },
              ]}
              correctId="c"
              explanation="Presburger arithmetic (addition without multiplication) is sound, complete, and decidable (used daily inside compilers for array-bounds checks and polyhedral loop optimization!). Incompleteness only strikes systems rich enough to encode computable arithmetic (+ and ×)."
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                That is why SMT solvers like Z3 love <em>linear integer arithmetic</em> (Presburger): it sits right on the safe side of Gödel&apos;s boundary!
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
