import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, StateTrace } from '@/primitives';

function PdaVsDfaSvg() {
  return (
    <svg
      viewBox="0 0 760 210"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Pushdown automaton architecture adding an unbounded LIFO stack to a finite state control"
    >
      {/* Input tape */}
      <text x="190" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text-muted)">
        One-Way Read-Only Input Tape
      </text>
      {['0', '1', '1', '0', '⊔'].map((ch, idx) => (
        <g key={idx}>
          <rect
            x={80 + idx * 44}
            y={46}
            width="42"
            height="36"
            rx="4"
            fill={idx === 2 ? 'var(--accent-soft)' : 'var(--bg-elevated)'}
            stroke={idx === 2 ? 'var(--accent)' : 'var(--border-strong)'}
            strokeWidth={idx === 2 ? 2.2 : 1.4}
          />
          <text x={101 + idx * 44} y={69} textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {ch}
          </text>
        </g>
      ))}
      <line x1="190" y1="84" x2="190" y2="112" stroke="var(--accent)" strokeWidth="2.2" />

      {/* Finite control */}
      <rect x="95" y="114" width="190" height="72" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="190" y="144" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)">
        Finite Control (Q)
      </text>
      <text x="190" y="164" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        δ(q, a, top) → (q′, push)
      </text>

      {/* Connector to stack */}
      <line x1="286" y1="150" x2="430" y2="150" stroke="var(--purple)" strokeWidth="2.4" />
      <text x="358" y="140" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        push / pop top only
      </text>

      {/* Stack */}
      <text x="530" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        Unbounded LIFO Stack (Γ*)
      </text>
      {['', '1', '0', 'Z₀'].map((sym, idx) => (
        <g key={idx}>
          <rect
            x="456"
            y={46 + idx * 36}
            width="148"
            height="34"
            rx="4"
            fill={idx === 1 ? 'var(--purple-soft)' : 'var(--bg-elevated)'}
            stroke={idx === 1 ? 'var(--purple)' : 'var(--border-strong)'}
            strokeWidth={idx === 1 ? 2.2 : 1.4}
          />
          <text x="530" y={68 + idx * 36} textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {sym || '· (free)'}
          </text>
        </g>
      ))}
      <text x="618" y="106" fontSize="10.5" fontWeight="700" fill="var(--purple)">← top</text>
    </svg>
  );
}

export const pdasAndCflLimitsTopic: Topic = {
  id: 'pdas-and-cfl-limits',
  number: '3.2',
  title: 'PDAs, DCFL ⊊ CFL, Pumping, Ogden & Parikh',
  summary:
    'Equip finite automata with a LIFO stack, separate deterministic from nondeterministic PDAs strictly, prove non-CFL results with Pumping & Ogden’s Lemmas, and explore Parikh’s Theorem & undecidable ambiguity.',
  status: 'ready',
  sections: [
    {
      id: 'dpda-vs-npda',
      number: '3.3',
      title: 'Deterministic vs. Nondeterministic Pushdown Automata',
      depth: 'mechanism',
      summary: 'A stack gives unbounded LIFO memory — and here, unlike DFAs/NFAs, nondeterminism strictly boosts power!',
      terms: ['PDA', 'DPDA', 'NPDA', 'DCFL ⊊ CFL', 'Even palindrome ww^R'],
      slides: [
        {
          id: 'toc-03-pda-diagram',
          title: 'Adding One Unbounded Stack to a Finite Automaton',
          subtitle: 'You can only read and modify the TOP symbol — never index into the middle.',
          tag: 'Visual Guide',
          takeaway: 'Nondeterministic PDAs recognize the EXACT class of Context-Free Languages (NPDA ≡ CFG).',
          visual: <PdaVsDfaSvg />,
          notes: (
            <p>
              Think of a PDA as a DFA wearing a backpack that only opens at the top. Each transition inspects three
              things: <strong>(current state, next input symbol or ε, top stack symbol)</strong>, then updates the state
              and replaces the top stack symbol with zero, one, or more symbols.
            </p>
          ),
        },
        {
          id: 'toc-03-dcfl-strict-cfl',
          title: 'Why DCFL ⊊ CFL Is Strict (Unlike DFA ≡ NFA!)',
          subtitle: 'A deterministic PDA can recognize w c w^R — but NOT even palindromes w w^R without a midpoint marker!',
          tag: 'Separation',
          fragments: 1,
          takeaway: 'Nondeterminism lets an NPDA GUESS the exact midpoint of ww^R; no DPDA can find it without lookahead.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    DCFL (DPDA — Deterministic)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    <span className="mono">{'{ wcwᴿ | w ∈ {0,1}* }'}</span> and <span className="mono">{'{ 0ⁿ1ⁿ }'}</span>.
                    The marker <span className="mono">c</span> (or first <span className="mono">1</span>) tells the
                    machine unambiguously when to switch from pushing to popping. Closed under complement!
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    CFL \\ DCFL (Needs Nondeterminism)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    <span className="mono">{'{ wwᴿ | w ∈ {0,1}* }'}</span> (even palindromes) and{' '}
                    <span className="mono">{'{ aⁱbʲcᵏ | i=j ∨ j=k }'}</span>. Without a center marker, the NPDA forks a
                    branch at every character guessing &quot;is THIS the midpoint?&quot;
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="invariant" title="Important Closure Difference">
                  <strong>DCFLs</strong> are closed under complement (swap accept/reject cleanly, care for ε-loops) but{' '}
                  <em>not</em> union or intersection! <strong>CFLs</strong> are closed under union, concatenation, and
                  Kleene star, but <em>not</em> intersection or complement! (Wait: CFL ∩ Regular <strong>IS</strong> CFL!)
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Every programming language grammar designed for fast O(n) parsing (LR(k) / LALR(1)) sits strictly inside{' '}
              <strong>DCFL</strong>! Notice also the famous asymmetry: <span className="mono">L(CFL) ∩ L(REG)</span> is
              always context-free (via product of PDA × DFA) — which is hugely useful in pumping proofs.
            </p>
          ),
        },
        {
          id: 'toc-03-npda-trace',
          title: 'Trace: Lucky Branch of NPDA Recognizing "0110"',
          subtitle: 'Watch the winning nondeterministic clone guess the midpoint right between the two 1s.',
          tag: 'Trace',
          visual: (
            <StateTrace
              title='Winning NPDA computation path on even palindrome "0110"'
              columns={['Component', 'Value', 'Change']}
              steps={[
                { label: 'Start', summary: 'State q_push with stack bottom marker Z₀.', state: { 'State': 'q_push', 'Read': '—', 'Remaining': '0110', 'Stack (top right)': 'Z₀' } },
                { label: 'Push 0', summary: 'Read 0, push 0 onto stack.', state: { 'State': 'q_push', 'Read': '0', 'Remaining': '110', 'Stack (top right)': 'Z₀ 0' } },
                { label: 'Push 1', summary: 'Read 1, push 1 onto stack.', state: { 'State': 'q_push', 'Read': '1', 'Remaining': '10', 'Stack (top right)': 'Z₀ 0 1' } },
                { label: 'ε-guess mid', summary: 'Lucky ε-jump to q_pop! (Other clones keep pushing and later die.)', state: { 'State': 'q_pop', 'Read': 'ε', 'Remaining': '10', 'Stack (top right)': 'Z₀ 0 1' } },
                { label: 'Pop 1', summary: 'Read 1 matches stack top 1 → pop!', state: { 'State': 'q_pop', 'Read': '1', 'Remaining': '0', 'Stack (top right)': 'Z₀ 0' } },
                { label: 'Pop 0 & Accept', summary: 'Read 0 matches top 0 → pop; only Z₀ remains at EOF → ACCEPT!', status: 'ok', state: { 'State': 'q_acc', 'Read': '0', 'Remaining': 'ε (EOF)', 'Stack (top right)': 'Z₀' } },
              ]}
            />
          ),
          notes: (
            <p>
              Step 4 is the magic moment. The NPDA also spawned losing clones that guessed midpoint after step 1 or
              step 2, or never guessed at all — all of those die cleanly. Because at least one branch reaches{' '}
              <span className="mono">q_acc</span>, the string is accepted.
            </p>
          ),
        },
        {
          id: 'toc-03-check-pda',
          title: 'Quick Check: Closure of CFLs Under Intersection',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Let L₁ = { aⁿbⁿcᵐ | n, m ≥ 0 } and L₂ = { aᵐbⁿcⁿ | n, m ≥ 0 }. What does L₁ ∩ L₂ prove?"
              options={[
                { id: 'a', label: 'Every CFL is also deterministic context-free.' },
                { id: 'b', label: 'CFLs are NOT closed under intersection (since L₁, L₂ are CFLs, yet L₁ ∩ L₂ = {aⁿbⁿcⁿ} is NOT a CFL).' },
                { id: 'c', label: 'Regular languages are not closed under intersection.' },
                { id: 'd', label: 'CFLs are closed under complement by De Morgan’s Law.' },
              ]}
              correctId="b"
              explanation="A single stack can match a's with b's (L₁) OR b's with c's (L₂), but NOT both simultaneously. Their intersection {aⁿbⁿcⁿ} is famously non-CFL, proving CFLs are NOT closed under intersection — and by De Morgan's Law (since CFLs are closed under union), NOT closed under complement either!"
            />
          ),
          notes: (
            <p>
              Notice how De Morgan&apos;s Law instantly connects intersection and complement: if CFLs were closed under
              complement, then <span className="mono">L₁ ∩ L₂ = (L₁ᶜ ∪ L₂ᶜ)ᶜ</span> would force closure under intersection — contradiction!
            </p>
          ),
        },
      ],
    },
    {
      id: 'cfl-pumping-ogden-parikh',
      number: '3.4',
      title: 'CFL Pumping Lemma, Ogden’s Lemma, Parikh’s Theorem & Ambiguity',
      depth: 'internals',
      summary: 'Pump two substrings simultaneously (v, y), upgrade to Ogden’s distinguished positions, and meet Parikh’s commutative image & undecidable ambiguity.',
      terms: ['CFL Pumping Lemma', 'Ogden’s Lemma', 'Parikh’s Theorem', 'Semilinear set', 'Inherent ambiguity'],
      slides: [
        {
          id: 'toc-03-cfl-pumping',
          title: 'CFL Pumping Lemma: Repeated Nonterminal in a Tall CNF Tree',
          subtitle: 'If a string is long enough, a root-to-leaf path repeats some variable A — pumping BOTH v and y together!',
          tag: 'Theorem',
          visual: (
            <Derivation
              title="CFL Pumping Lemma (s = uvxyz) Applied to {aⁿbⁿcⁿ}"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Statement (3 conditions)',
                  tex: 's = uvxyz \\in L,\\; |vy| \\ge 1,\\; |vxy| \\le p,\\; \\forall i \\ge 0: uv^i x y^i z \\in L',
                  note: 'In a CNF tree of height > |V|, some variable A repeats on a path. Inner A yields x; outer A wraps x in v and y!',
                },
                {
                  label: 'Pick witness s = aᵖbᵖcᵖ',
                  tex: 's = a^p b^p c^p \\in L = \\{a^n b^n c^n\\}',
                  note: 'With |vxy| ≤ p, the window vxy has length at most p, so it CANNOT touch both the a-block and the c-block!',
                },
                {
                  label: 'Pump with i = 2',
                  tex: 'uv^2 x y^2 z \\text{ increases at most 2 of } (\\#a, \\#b, \\#c)',
                  note: 'Since |vy| ≥ 1, at least one letter increases, while at least one letter stays pinned at p!',
                },
                {
                  label: 'Contradiction',
                  tex: '\\#a = \\#b = \\#c \\text{ is violated} \\implies \\{a^n b^n c^n\\} \\notin \\mathsf{CFL}',
                  note: 'One stack simply cannot compare three independent counts simultaneously!',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Compare Regular vs. CFL Pumping: in regular DFAs, one state repeats along a line (<span className="mono">xyⁱz</span>).
              In CNF parse trees, one variable repeats along a tree branch — creating two flanking subtrees{' '}
              <span className="mono">v</span> (left) and <span className="mono">y</span> (right) that grow in lockstep (
              <span className="mono">uvⁱxyⁱz</span>).
            </p>
          ),
        },
        {
          id: 'toc-03-ogden-parikh',
          title: 'Stronger Tools: Ogden’s Lemma (1968) & Parikh’s Theorem (1966)',
          subtitle: 'Two powerhouse theorems when the basic CFL Pumping Lemma isn’t sharp enough.',
          tag: 'Deep Theory',
          fragments: 1,
          takeaway: 'Every unary CFL (|Σ| = 1) is automatically REGULAR — a jaw-dropping corollary of Parikh’s Theorem!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Ogden’s Lemma (Distinguished Positions)</div>
                  <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    Mark at least <span className="mono">p</span> positions in <span className="mono">s ∈ L</span> as{' '}
                    <strong>distinguished</strong>. Then <span className="mono">s = uvxyz</span> satisfies:
                  </p>
                  <ul style={{ margin: '0.4rem 0 0', paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li><span className="mono">vy</span> contains ≥ 1 distinguished position</li>
                    <li><span className="mono">vxy</span> contains ≤ p distinguished positions</li>
                    <li><span className="mono">∀i ≥ 0, uvⁱxyⁱz ∈ L</span></li>
                  </ul>
                  <p style={{ margin: '0.4rem 0 0', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Proves <span className="mono">{'{aⁱbʲcᵏ | i≠j ∨ j≠k}'}</span> is NOT a CFL (and even inherently ambiguous!).
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Parikh’s Theorem (Letter-Count Vectors)</div>
                  <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    Define the <strong>Parikh vector</strong> <span className="mono">Ψ(w) = (#a₁, …, #a_k)</span>{' '}
                    ignoring character order. For <em>every</em> CFL <span className="mono">L</span>, its Parikh image{' '}
                    <span className="mono">Ψ(L)</span> is <strong>semilinear</strong> — meaning there exists a{' '}
                    <em>regular</em> language <span className="mono">R</span> with <span className="mono">Ψ(L) = Ψ(R)</span>!
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="research" title="Instant Corollary of Parikh's Theorem">
                  Over a single-letter alphabet <span className="mono">Σ = {'{a}'}</span>, order doesn&apos;t exist — so{' '}
                  <span className="mono">L = Ψ⁻¹(Ψ(L))</span>! Therefore <strong>every unary CFL is regular</strong>!
                  Thus <span className="mono">{'{ a^{n²} }'}</span> and <span className="mono">{'{ a^p | p prime }'}</span>{' '}
                  are not even context-free!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Parikh&apos;s Theorem is genuinely mind-bending: if you only care about <em>how many</em> of each letter
              appear (forgetting order), context-free grammars add <strong>zero power</strong> over regular expressions!
              That also powers static verification of Petri nets and concurrent message-count protocols.
            </p>
          ),
        },
        {
          id: 'toc-03-inherent-ambiguity',
          title: 'Inherent Ambiguity & Undecidable CFG Problems',
          subtitle: 'Some languages cannot be given an unambiguous grammar — and we cannot even write an algorithm to check!',
          tag: 'Limits',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Inherently Ambiguous CFL</div>
                <MathFormula display tex={'L = \\{a^i b^j c^k \\mid i = j \\text{ or } j = k\\}'} />
                <p style={{ margin: '0.35rem 0 0', fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                  Any grammar must generate <span className="mono">i = j</span> strings and <span className="mono">j = k</span>{' '}
                  strings; by Ogden&apos;s Lemma, infinitely many overlap strings <span className="mono">aⁿbⁿcⁿ</span>{' '}
                  receive <strong>≥ 2 parse trees</strong> in <em>every</em> CFG for L!
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                  Undecidable CFG Questions (Preview Ch. 5!)
                </div>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                  <li>Is CFG G <strong>ambiguous</strong>? → <strong>UNDECIDABLE</strong></li>
                  <li>Is <span className="mono">L(G₁) = L(G₂)</span>? → <strong>UNDECIDABLE</strong></li>
                  <li>Is <span className="mono">L(G₁) ∩ L(G₂) = ∅</span>? → <strong>UNDECIDABLE</strong></li>
                  <li>Is <span className="mono">L(G) = Σ*</span>? → <strong>UNDECIDABLE</strong></li>
                </ul>
                <p style={{ margin: '0.4rem 0 0', fontSize: '0.78rem', color: 'var(--ok)' }}>
                  (Decidable: membership <span className="mono">w ∈ L(G)</span> via CYK, emptiness <span className="mono">L(G) = ∅</span>, finiteness!)
                </p>
              </div>
            </div>
          ),
          notes: (
            <p>
              In Chapter 5 we will prove these undecidability results cleanly by reducing from the{' '}
              <strong>Post Correspondence Problem (PCP)</strong>! Contrast this sharply with Chapter 1: for regular
              DFAs, emptiness, equivalence, containment, and intersection emptiness are ALL decidable in polynomial time.
            </p>
          ),
        },
        {
          id: 'toc-03-check-parikh',
          title: 'Quick Check: Applying Parikh’s Theorem',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Which language over Σ = {a} is context-free?"
              options={[
                { id: 'a', label: '{ a^(n²) | n ≥ 0 } (perfect square lengths)' },
                { id: 'b', label: '{ a^(2^n) | n ≥ 0 } (power-of-two lengths)' },
                { id: 'c', label: '{ a^p | p is prime }' },
                { id: 'd', label: '{ a^(3n+2) | n ≥ 0 } (arithmetic progression)' },
              ]}
              correctId="d"
              explanation="By Parikh's Theorem, every unary CFL is regular — so its length set must be eventually periodic (a finite union of arithmetic progressions). Only {a^(3n+2)} is eventually periodic (regular regex aa(aaa)*)!"
            />
          ),
          notes: (
            <p>
              Whenever a single-alphabet language grows nonlinearly (squares, primes, factorials, powers of 2), it fails
              both regularity AND context-freeness simultaneously.
            </p>
          ),
        },
      ],
    },
  ],
};
