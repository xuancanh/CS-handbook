import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, MetricChart } from '@/primitives';
import { MappingReductionRiceLab } from './labs/MappingReductionRiceLab';

function PcpDominoSvg() {
  const tiles = [
    { idx: 1, top: 'b', bot: 'ca' },
    { idx: 2, top: 'a', bot: 'ab' },
    { idx: 3, top: 'ca', bot: 'a' },
    { idx: 4, top: 'abc', bot: 'c' },
  ];
  const solution = [
    { idx: 2, top: 'a', bot: 'ab', w: 72 },
    { idx: 1, top: 'b', bot: 'ca', w: 72 },
    { idx: 3, top: 'ca', bot: 'a', w: 72 },
    { idx: 2, top: 'a', bot: 'ab', w: 72 },
    { idx: 4, top: 'abc', bot: 'c', w: 86 },
  ];

  let xCursor = 165;
  return (
    <svg
      viewBox="0 0 780 260"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Post Correspondence Problem domino tiles and a valid matching sequence spelling abcaaabc on both top and bottom"
    >
      {/* Tile bank */}
      <text x="30" y="26" fontSize="12" fontWeight="700" fill="var(--text-muted)">
        Available Domino Types (unlimited copies):
      </text>
      {tiles.map((t, i) => {
        const x = 30 + i * 110;
        return (
          <g key={t.idx}>
            <rect x={x} y="40" width="84" height="72" rx="8" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
            <line x1={x} y1="76" x2={x + 84} y2="76" stroke="var(--border-strong)" strokeWidth="1.2" />
            <text x={x + 42} y="63" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)" textAnchor="middle">
              {t.top}
            </text>
            <text x={x + 42} y="99" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)" textAnchor="middle">
              {t.bot}
            </text>
            <text x={x + 42} y="127" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-faint)" textAnchor="middle">
              tile #{t.idx}
            </text>
          </g>
        );
      })}

      {/* Solution sequence */}
      <text x="30" y="158" fontSize="12" fontWeight="700" fill="var(--ok)">
        Valid Match Sequence: [2, 1, 3, 2, 4]
      </text>
      <text x="30" y="190" fontSize="11" fontWeight="700" fill="var(--accent)">
        TOP string:
      </text>
      <text x="30" y="226" fontSize="11" fontWeight="700" fill="var(--purple)">
        BOTTOM string:
      </text>

      {solution.map((s, i) => {
        const x = xCursor;
        xCursor += s.w + 8;
        return (
          <g key={i}>
            <rect x={x} y="168" width={s.w} height="70" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
            <line x1={x} y1="203" x2={x + s.w} y2="203" stroke="var(--ok-border)" strokeWidth="1.2" />
            <text x={x + s.w / 2} y="190" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)" textAnchor="middle">
              {s.top}
            </text>
            <text x={x + s.w / 2} y="225" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)" textAnchor="middle">
              {s.bot}
            </text>
            <text x={x + s.w / 2} y="252" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-faint)" textAnchor="middle">
              #{s.idx}
            </text>
          </g>
        );
      })}

      <text x="645" y="195" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)" textAnchor="middle">
        abcaabc
      </text>
      <text x="645" y="212" fontSize="10" fill="var(--text-muted)" textAnchor="middle">
        equals
      </text>
      <text x="645" y="228" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)" textAnchor="middle">
        abcaabc
      </text>
    </svg>
  );
}

export const reductionsRicePcpTopic: Topic = {
  id: 'reductions-rice-pcp',
  number: '5.2',
  title: "Mapping Reductions, Rice's Theorem, PCP & Production Verifiers",
  summary:
    'Master many-one mapping reductions (<=_m), Rice’s Theorem and its syntactic escape hatches, Post’s Correspondence Problem (PCP) and undecidable CFG properties, and how Linux eBPF verifiers and static analyzers navigate undecidability in production.',
  status: 'ready',
  sections: [
    {
      id: 'mapping-reductions',
      number: '5.4',
      title: 'Mapping Reductions (<=_m) & the Undecidability Zoo',
      depth: 'mechanism',
      summary:
        'A computable function f reduces A to B (A <=_m B) when w ∈ A iff f(w) ∈ B. This preserves decidability, recognizability, and lets us classify languages outside both RE and co-RE.',
      terms: ['Mapping Reduction', 'Many-One Reduction', 'E_TM', 'REGULAR_TM', 'EQ_TM'],
      slides: [
        {
          id: 'ch5-s4-def',
          title: 'Formalizing Mapping Reducibility (A <=_m B)',
          subtitle: 'One total computable translator f converts every YES/NO instance of A into a matching YES/NO instance of B',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <MathFormula tex="A \le_m B \iff \exists \text{ computable (always-halting) } f : \Sigma^* \to \Sigma^* \text{ such that } \forall w,\; w \in A \iff f(w) \in B" display />
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '0.35rem' }}>
                  Notice the two strict rules: <strong>(1)</strong> <MathFormula tex="f" /> must always halt on every input <MathFormula tex="w" />, and <strong>(2)</strong> <MathFormula tex="f" /> must map YES→YES and NO→NO (no flipping answers allowed!).
                </div>
              </div>

              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--ok)' }}>
                      Transferring Easiness Backward
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      • If <MathFormula tex="A \le_m B" /> and <MathFormula tex="B" /> is <strong>decidable</strong> ⇒ <MathFormula tex="A" /> is decidable.<br />
                      • If <MathFormula tex="A \le_m B" /> and <MathFormula tex="B" /> is <strong>RE</strong> ⇒ <MathFormula tex="A" /> is RE.<br />
                      • Also automatically <MathFormula tex="\overline{A} \le_m \overline{B}" /> via the exact same <MathFormula tex="f" />!
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--danger)' }}>
                      Transferring Hardness Forward
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      • If <MathFormula tex="A \le_m B" /> and <MathFormula tex="A" /> is <strong>undecidable</strong> ⇒ <MathFormula tex="B" /> is undecidable.<br />
                      • If <MathFormula tex="A \le_m B" /> and <MathFormula tex="A \notin \text{RE}" /> ⇒ <MathFormula tex="B \notin \text{RE}" />.<br />
                      • Mnemonic: <em>reduce FROM known hard TO new target</em>.
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="pitfall" title="Most Common Reduction Bug: Wrong Direction">
                  Showing <MathFormula tex="B \le_m A_{\text{TM}}" /> only proves <MathFormula tex="B" /> is <em>at most as hard as</em> <MathFormula tex="A_{\text{TM}}" /> (so <MathFormula tex="B" /> is RE — it could even be trivial!). Always start from the <strong>known undecidable</strong> problem on the LEFT of <MathFormula tex="\le_m" />.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice why mapping reducibility (<MathFormula tex="\le_m" />) is even sharper than general Turing reducibility (<MathFormula tex="\le_T" />, where you can call a subroutine multiple times and negate its answer): because <MathFormula tex="f" /> cannot flip YES and NO, it preserves <strong>RE vs. co-RE</strong>!
              </p>
              <p>
                For example, <MathFormula tex="\overline{A_{\text{TM}}} \le_m E_{\text{TM}}" /> proves in one shot that <MathFormula tex="E_{\text{TM}}" /> is not even RE (it lives in co-RE), and reducing both <MathFormula tex="A_{\text{TM}} \le_m EQ_{\text{TM}}" /> and <MathFormula tex="\overline{A_{\text{TM}}} \le_m EQ_{\text{TM}}" /> proves <MathFormula tex="EQ_{\text{TM}}" /> is <strong>neither RE nor co-RE</strong>!
              </p>
            </div>
          ),
        },
        {
          id: 'ch5-s4-lab',
          title: 'Interactive Lab: Mapping Reductions & Rice’s Theorem Classifier',
          subtitle: 'Test YES, reject, and looping instances through computable translators — then classify candidate properties',
          visual: <MappingReductionRiceLab />,
          notes: (
            <div className="study-notes">
              <p>
                Spend a minute in both tabs. In <strong>Mapping Reductions</strong>, click through <em>accepts</em>, <em>rejects</em>, and <em>loops</em> on each reduction — notice that the translator <MathFormula tex="f" /> NEVER runs <MathFormula tex="M(w)" /> itself! It merely <em>writes down the source code</em> of a wrapper machine <MathFormula tex="M'" />, so <MathFormula tex="f" /> always finishes instantly in polynomial time.
              </p>
              <p>
                Then switch to <strong>Rice&apos;s Theorem Classifier</strong> to practice spotting the difference between semantic language properties (undecidable) and syntactic/step-bounded/trivial properties (decidable).
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'rices-theorem',
      number: '5.5',
      title: "Rice's Theorem & Its Exact Boundaries",
      depth: 'mechanism',
      summary:
        'Every non-trivial semantic property of Turing Machine languages is undecidable — proven once and for all by a single template reduction from A_TM.',
      terms: ["Rice's Theorem", 'Semantic Property', 'Syntactic Property', 'Non-trivial Property'],
      slides: [
        {
          id: 'ch5-s5-statement',
          title: "Rice's Theorem (1953): One Theorem Destroys a Thousand Problems",
          subtitle: 'You cannot algorithmically test any non-trivial question about what a general program computes',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--purple-border)', background: 'var(--purple-soft)' }}>
                <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                  Theorem (Rice, 1953)
                </div>
                <div style={{ fontSize: '0.88rem', color: 'var(--text)', lineHeight: 1.55 }}>
                  Let <MathFormula tex="P" /> be a language of TM encodings <MathFormula tex="\langle M \rangle" /> such that:
                  <br /><strong>1. Semantic (language property):</strong> Whenever <MathFormula tex="L(M_1) = L(M_2)" />, we have <MathFormula tex="\langle M_1 \rangle \in P \iff \langle M_2 \rangle \in P" />.
                  <br /><strong>2. Non-trivial:</strong> There exists at least one TM <MathFormula tex="M_{\text{yes}}" /> with <MathFormula tex="\langle M_{\text{yes}} \rangle \in P" /> and at least one TM <MathFormula tex="M_{\text{no}}" /> with <MathFormula tex="\langle M_{\text{no}} \rangle \notin P" />.
                  <br />Then <strong><MathFormula tex="P" /> is undecidable.</strong>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--danger)' }}>
                    Caught by Rice (Undecidable)
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    • Is <MathFormula tex="L(M) = \emptyset" />?<br />
                    • Is <MathFormula tex="L(M)" /> regular / context-free / finite?<br />
                    • Does <MathFormula tex="M" /> accept the string <MathFormula tex="\texttt{&quot;secret&quot;}" />?<br />
                    • Does <MathFormula tex="M" /> accept every string (<MathFormula tex="\text{ALL}_{\text{TM}}" />)?
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--ok)' }}>
                    Escapes Rice (Often Decidable!)
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    • Does <MathFormula tex="M" /> have ≤ 50 states? (<em>syntactic</em>)<br />
                    • Does <MathFormula tex="M" /> ever visit state <MathFormula tex="q_7" />? (<em>Wait: still undecidable via direct reduction from A_TM!</em>)<br />
                    • Does <MathFormula tex="M" /> halt on <MathFormula tex="w" /> in ≤ 10⁶ steps? (<em>decidable</em>)<br />
                    • Is <MathFormula tex="L(M) \subseteq \Sigma^*" />? (<em>trivial — always YES</em>)
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Memorize the sharp caveat in the green box: <strong>Rice&apos;s Theorem only works in one direction!</strong> If a property fails the semantic or non-trivial hypothesis, Rice&apos;s Theorem simply stays silent — it does <em>not</em> automatically mean the property is decidable. For instance, &ldquo;does <MathFormula tex="M" /> ever execute line 42?&rdquo; is syntactic (dead code!), yet it is still undecidable by reducing <MathFormula tex="A_{\text{TM}}" /> directly.
              </p>
            </div>
          ),
        },
        {
          id: 'ch5-s5-proof',
          title: "Complete Proof of Rice's Theorem via A_TM <=_m P",
          subtitle: 'Without loss of generality assume the empty-language TM T_empty is NOT in P',
          visual: (
            <Derivation
              title="Template Reduction Proving Every Non-Trivial Semantic Property Undecidable"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Pick T_empty outside P',
                  tex: 'L(T_{\\emptyset}) = \\emptyset, \\quad \\text{WLOG } \\langle T_{\\emptyset} \\rangle \\notin P',
                  note: 'If <T_empty> IS in P, apply the exact same proof to P^c (since deciding P^c would decide P). Because P is non-trivial, pick some TM T_1 with <T_1> ∈ P.',
                },
                {
                  label: 'Define computable translator f(<M, w>) = <M_w>',
                  tex: 'M_w(x): \\text{ simulate } M(w); \\text{ if it accepts, run } T_1(x) \\text{ and return its answer}',
                  note: 'Constructing the code of M_w is purely syntactic and always halts. Notice M_w ignores x while checking M(w).',
                },
                {
                  label: 'Case 1: <M, w> ∈ A_TM (M accepts w)',
                  tex: 'L(M_w) = L(T_1) \\implies \\langle M_w \\rangle \\in P',
                  note: 'Since M accepts w, every input x reaches T_1(x). By semantic property (1), L(M_w) = L(T_1) guarantees <M_w> ∈ P!',
                },
                {
                  label: 'Case 2: <M, w> ∉ A_TM (M rejects or loops on w)',
                  tex: 'L(M_w) = \\emptyset = L(T_{\\emptyset}) \\implies \\langle M_w \\rangle \\notin P',
                  note: 'T_1(x) is never reached for any x, so M_w accepts nothing. By semantic property (1), <M_w> ∉ P! Thus A_TM <=_m P, so P is undecidable.',
                },
              ]}
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Pause and admire how clean that four-step proof is. You do not need any knowledge about what <MathFormula tex="P" /> actually checks — only that <MathFormula tex="T_1" /> passes <MathFormula tex="P" /> and <MathFormula tex="T_\emptyset" /> fails <MathFormula tex="P" />. Notice also why the proof requires <MathFormula tex="P" /> to be <em>semantic</em>: <MathFormula tex="M_w" /> does not have the same syntax or state count as <MathFormula tex="T_1" />, yet it has the exact same language <MathFormula tex="L(M_w) = L(T_1)" />!
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'pcp-and-cfg-undecidability',
      number: '5.6',
      title: "Post's Correspondence Problem (PCP) & CFG Undecidability",
      depth: 'internals',
      summary:
        'PCP strips away Turing Machines entirely to leave a pure domino-matching puzzle — yet encoding accepting computation histories proves PCP, CFG ambiguity, and ALL_CFG are all undecidable.',
      terms: ['PCP', 'MPCP', 'Computation History', 'Ambiguous CFG', 'ALL_CFG'],
      slides: [
        {
          id: 'ch5-s6-domino',
          title: "Post's Correspondence Problem (PCP): A Domino Puzzle",
          subtitle: 'Can you line up copies of top/bottom string tiles so both concatenated rows spell the exact same string?',
          visual: <PcpDominoSvg />,
          notes: (
            <div className="study-notes">
              <p>
                Emil Post (1946) stripped undecidability down to a stunningly simple string puzzle. Given a finite set of domino types <MathFormula tex="\left[\frac{t_1}{b_1}\right], \dots, \left[\frac{t_k}{b_k}\right]" />, can you pick a non-empty sequence of indices <MathFormula tex="i_1, i_2, \dots, i_m" /> (repeats allowed) such that:
              </p>
              <p style={{ textAlign: 'center' }}>
                <MathFormula tex="t_{i_1} t_{i_2} \cdots t_{i_m} = b_{i_1} b_{i_2} \cdots b_{i_m}" />
              </p>
              <p>
                Look at the tiny example above: starting with tile #2 gives top <MathFormula tex="\texttt{a}" /> and bottom <MathFormula tex="\texttt{ab}" /> (bottom is ahead by <MathFormula tex="\texttt{b}" />). Appending tile #1 tries to catch up, and after sequence <MathFormula tex="[2,1,3,2,4]" /> both rows spell <MathFormula tex="\texttt{abcaabc}" />! (In general, the shortest match for a tiny instance of 5 dominoes can exceed millions of tiles — the lengths grow uncomputably fast, like Busy Beaver!)
              </p>
            </div>
          ),
        },
        {
          id: 'ch5-s6-history',
          title: 'How PCP Encodes a Turing Machine & Breaks CFGs',
          subtitle: 'Accepting computation histories bridge TMs -> MPCP -> PCP -> CFG ambiguity & ALL_CFG',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                    Step 1: A_TM &lt;=_m MPCP
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    In <strong>Modified PCP (MPCP)</strong>, tile #1 must come first: <MathFormula tex="\left[\frac{\#}{\# q_0 w \#}\right]" />. The bottom row always stays <strong>one configuration ahead</strong>, forcing transition tiles to copy <MathFormula tex="C_1 \vdash C_2 \vdash \dots \vdash C_{\text{acc}}" /> until an accept-cleanup tile lets top catch up!
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                    Step 2: MPCP &lt;=_m PCP
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Insert a star separator <MathFormula tex="*" /> after every top character and before every bottom character. Only tile #1&apos;s modified form (with a leading <MathFormula tex="*" /> on top) can start a valid alignment!
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--danger)' }}>
                    Step 3: PCP &lt;=_m CFG Ambiguity
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Build <MathFormula tex="G" /> with <MathFormula tex="S \to T \mid B" />, where <MathFormula tex="T" /> emits <MathFormula tex="t_{i_1}\dots t_{i_m} \langle i_m\rangle \dots \langle i_1\rangle" /> and <MathFormula tex="B" /> emits <MathFormula tex="b_{i_1}\dots b_{i_m} \langle i_m\rangle \dots \langle i_1\rangle" />. A string has <strong>two parse trees iff PCP has a match!</strong>
                  </div>
                </div>
              </div>
              <Callout kind="invariant" title="Domino Chain of Undecidable Grammar Questions">
                From PCP and computation histories (<MathFormula tex="\overline{\text{ValComp}}" /> is a CFG!) follow the undecidability of <strong>CFG Ambiguity</strong>, <strong><MathFormula tex="\text{ALL}_{\text{CFG}}" /></strong> (<MathFormula tex="L(G)=\Sigma^*" />), <strong><MathFormula tex="EQ_{\text{CFG}}" /></strong>, and whether <MathFormula tex="L(G_1) \cap L(G_2) = \emptyset" />. Yet <MathFormula tex="\text{PCP}" /> itself is in <strong>RE</strong> (just dovetail tile sequences of length 1, 2, 3, …!).
              </Callout>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Wait — why is checking a <em>1-step TM transition</em> possible with dominoes? Because a TM only edits the tape right around its read/write head! Every cell far from the head is copied unchanged by trivial <MathFormula tex="\left[\frac{a}{a}\right]" /> tiles, while the 2-cell window around state <MathFormula tex="q" /> uses a transition tile mirroring <MathFormula tex="\delta(q, a)" />.
              </p>
              <p>
                And notice the CFG surprise: parser generators like Yacc/Bison warn about shift/reduce conflicts because <strong>deciding whether an arbitrary CFG is ambiguous is literally impossible</strong> (it solves PCP!).
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'ebpf-and-static-analysis',
      number: '5.7',
      title: 'Production Reality: eBPF Verifier, Static Analyzers & Soundness',
      depth: 'sota',
      summary:
        'Real systems cannot violate Rice’s Theorem — so Linux eBPF, Rust, TypeScript, and modern SAST engines deliberately sacrifice completeness, restrict the language, or bound loops to regain decidability.',
      terms: ['eBPF Verifier', 'Soundness vs Completeness', 'Abstract Interpretation', 'DAG', 'False Positives'],
      slides: [
        {
          id: 'ch5-s7-escape',
          title: 'How Production Systems Legally Side-Step Rice’s Theorem',
          subtitle: 'Every compiler, type checker, and kernel verifier picks one of three escape hatches',
          visual: (
            <MetricChart
              title="Practical Verification Trade-offs (Conceptual Expressiveness vs. Decidability)"
              defaultScale="linear"
              allowScaleToggle={false}
              items={[
                { label: 'Regular / DFA (RE2, lexers)', sublabel: '100% decidable, O(n) worst case, zero loops', value: 100, displayValue: 'Exact & Fast', tone: 'ok' },
                { label: 'Linux eBPF Verifier', sublabel: 'Bounded loops & 1M insn limit (sound, rejects some safe code)', value: 84, displayValue: 'Bounded Decidable', tone: 'teal' },
                { label: 'Rust Borrow Checker / Type Systems', sublabel: 'Over-approximation (sound, conservative false positives)', value: 78, displayValue: 'Sound + Incomplete', tone: 'accent' },
                { label: 'Fuzzing / Dynamic Sanitizers', sublabel: 'Finds bugs in RE; cannot prove absence of bugs', value: 52, displayValue: 'RE (Bugs Only)', tone: 'warn' },
                { label: 'Arbitrary C/TM Equivalence', sublabel: 'Neither RE nor co-RE — fundamentally impossible', value: 8, displayValue: 'Undecidable', tone: 'danger' },
              ]}
              footnote="Every real verifier must give up at least one of: (1) Turing-completeness, (2) Soundness (zero false negatives), or (3) Completeness (zero false positives)."
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Staff engineers quote Rice&apos;s Theorem not to give up, but to pinpoint <strong>which trade-off</strong> a verification tool made:
              </p>
              <ul>
                <li><strong>Restrict the model:</strong> Linux&apos;s <strong>eBPF verifier</strong> enforces a strict 1-million verified instruction limit (<code>BPF_COMPLEXITY_LIMIT_INSNS</code>), bounded loops (<code>bpf_loop</code> / iterators in Linux 6.x), and exact abstract value tracking (<code>tnum</code>) so verification <em>always terminates</em> before loading bytecode into Ring 0.</li>
                <li><strong>Sacrifice completeness (false positives):</strong> Rust&apos;s borrow checker and abstract interpretation tools (Astrée, Polyspace) are <em>sound</em> (if they say safe, it is safe) but reject some genuinely safe programs to stay decidable.</li>
                <li><strong>Sacrifice soundness (false negatives):</strong> Linters and fuzzers accept the risk of missing deep bugs to stay fast and developer-friendly.</li>
              </ul>
            </div>
          ),
        },
        {
          id: 'ch5-s7-sota',
          title: '2024–2026 Frontier & Staff Security Triage',
          subtitle: 'Certified eBPF range analysis, proof-carrying code, and LLM + SMT hybrid verification',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                    Linux eBPF Verification (2024–2026)
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Bugs in eBPF&apos;s <strong>abstract domain math</strong> (<code>tnum</code> + signed/unsigned 32/64-bit interval refinement) repeatedly caused privilege escalations — proving that even after capping instructions, the <em>verifier itself</em> needs formal mechanization (Agni/Lean/Coq-checked bounds).
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                    Proof-Carrying &amp; SMT-Backed CI
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Instead of forcing the verifier to <em>discover</em> a halting proof (hard!), modern pipelines separate <strong>untrusted synthesis</strong> (human / LLM suggests loop invariants) from a <strong>decidable checker</strong> (Z3/CVC5/Lean verifies the proof certificate in milliseconds).
                  </div>
                </div>
              </div>
              <Callout kind="research" title="Sibling Boundary">
                For concrete temporal logic model checking, TLA+, and Iris Concurrent Separation Logic, see the <strong>Formal Methods (<code>formal</code>)</strong> book. Here in <code>toc</code>, we establish the exact undecidability ceiling every verifier must respect.
              </Callout>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice the huge conceptual payoff: <strong>finding</strong> a proof can be undecidable, while <strong>checking</strong> a candidate proof certificate is decidable (and often polynomial!). That exact gap drives both proof-carrying code in systems security and interactive/PCP proof systems in Chapter 8.
              </p>
            </div>
          ),
        },
        {
          id: 'ch5-s7-check',
          title: 'Final Check: Rice’s Theorem in CI Tooling',
          visual: (
            <CheckQuestion
              prompt="A vendor pitches a CI tool claiming: 'For ANY arbitrary C program and ANY input, our analyzer ALWAYS halts, has ZERO false positives, and ZERO false negatives in detecting whether the program can ever output the string root.' Why is this claim impossible?"
              options={[
                { id: 'a', label: 'Because C programs cannot be parsed by deterministic finite automata.' },
                { id: 'b', label: 'Because modern CPUs lack hardware memory protection for static analysis.' },
                { id: 'c', label: 'Because zero false positives + zero false negatives + always halting is a decider for a non-trivial semantic property — impossible by Rice’s Theorem.' },
                { id: 'd', label: 'Because output strings depend on cryptographic hash collisions.' },
              ]}
              correctId="c"
              explanation="The property 'program P outputs root on some input' is semantic (depends only on I/O behavior) and non-trivial (some programs do, some don't). Always halting with zero false positives and zero false negatives literally defines a decider, directly violating Rice's Theorem."
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Whenever a tool promises exact, sound, complete, terminating analysis over a Turing-complete language, ask immediately: <em>which of the four promises did they quietly drop?</em>
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
