import type { Topic } from '@/types/content';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment, MathFormula } from '@/primitives';
import { HopcroftDfaMinimizeLab } from './labs/HopcroftDfaMinimizeLab';

const HOPCROFT_PYTHON = `def hopcroft_minimize(states, alphabet, trans, accept):
    F = frozenset(accept)
    NF = frozenset(s for s in states if s not in F)
    P = {b for b in (F, NF) if b}          # initial partition
    W = {F if len(F) <= len(NF) else NF}   # smaller half only!

    while W:
        A = W.pop()
        for c in alphabet:
            # X = states whose c-transition lands inside splitter A
            X = {s for s in states if trans[s][c] in A}
            for Y in list(P):
                inter = Y & X
                diff = Y - X
                if inter and diff:         # real split!
                    P.remove(Y)
                    P.update((inter, diff))
                    if Y in W:
                        W.remove(Y)
                        W.update((inter, diff))
                    else:
                        # KEY O(n log n) invariant: push SMALLER half
                        W.add(inter if len(inter) <= len(diff) else diff)
    return P`;

export const myhillNerodeAndHopcroftTopic: Topic = {
  id: 'myhill-nerode-and-hopcroft',
  number: '2.2',
  title: 'Myhill–Nerode Equivalence & Hopcroft O(n log n) Minimization',
  summary:
    'Master the exact necessary-and-sufficient Myhill–Nerode characterization, prove uniqueness of the minimal canonical DFA, and run Hopcroft’s smaller-half partition refinement interactively.',
  status: 'ready',
  sections: [
    {
      id: 'myhill-nerode-theorem',
      number: '2.3',
      title: 'Myhill–Nerode Equivalence Relation (Exact IFF)',
      depth: 'mechanism',
      summary: 'Partition all prefixes Σ* by whether any future suffix z can tell them apart.',
      terms: ['Myhill–Nerode relation ≡_L', 'Distinguishing extension z', 'Equivalence class', 'Index of ≡_L'],
      slides: [
        {
          id: 'toc-02-mn-def',
          title: 'Two Prefixes Are Equivalent If No Future Suffix Can Tell Them Apart',
          subtitle: 'Define the indistinguishability relation ≡_L directly on Σ* — without mentioning any machine!',
          tag: 'Definition',
          fragments: 1,
          takeaway: 'Every equivalence class of ≡_L corresponds to EXACTLY ONE state of the unique minimal DFA for L.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Indistinguishability Relation ≡_L</div>
                <MathFormula
                  display
                  tex={'x \\equiv_L y \\iff \\forall z \\in \\Sigma^*:\\; (xz \\in L \\iff yz \\in L)'}
                />
                <div className="kv-list" style={{ marginTop: '0.45rem' }}>
                  <div className="kv-row">
                    <strong className="mono">z ∈ Σ*</strong>
                    <span>A <em>distinguishing extension</em>: if xz ∈ L and yz ∉ L (or vice versa), z separates x and y!</span>
                  </div>
                  <div className="kv-row">
                    <strong className="mono">[x]_L</strong>
                    <span>Equivalence class of all prefixes indistinguishable from x.</span>
                  </div>
                  <div className="kv-row">
                    <strong className="mono">index(≡_L)</strong>
                    <span>Total number of distinct equivalence classes (finite or infinite).</span>
                  </div>
                </div>
              </div>
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)', background: 'var(--accent-soft)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Myhill–Nerode Theorem (1957 / 1958)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text)' }}>
                    A language <strong>L</strong> is regular <strong>if and only if</strong>{' '}
                    <span className="mono">≡_L</span> has a <strong>finite number of equivalence classes</strong>.
                    Moreover, the number of classes equals the <strong>exact number of states</strong> in the unique
                    minimal complete DFA for L!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Why is Myhill–Nerode so deeply intuitive? Imagine reading a prefix <span className="mono">x</span> and
                then handing control to someone else who will append an arbitrary suffix <span className="mono">z</span>.
                If <span className="mono">x ≡_L y</span>, then <em>no matter what suffix z arrives in the future</em>,
                the yes/no verdict is identical. Therefore, your machine can safely <strong>merge x and y into the same
                state</strong> — zero future information is lost!
              </p>
              <p>
                Conversely, if some suffix <span className="mono">z</span> makes <span className="mono">xz ∈ L</span>{' '}
                while <span className="mono">yz ∉ L</span>, any correct DFA <em>must</em> put <span className="mono">x</span>{' '}
                and <span className="mono">y</span> in different states (otherwise running <span className="mono">z</span>{' '}
                from their shared state would return the same answer for both).
              </p>
            </div>
          ),
        },
        {
          id: 'toc-02-mn-worked-classes',
          title: 'Worked Example: Equivalence Classes of "Ends With 01"',
          subtitle: 'Watch our 3-state DFA from Chapter 1 emerge automatically — and prove 2 states is impossible!',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <table className="state-trace-table">
                <thead>
                  <tr>
                    <th>Representative Prefix</th>
                    <th>Equivalence Class [x]_L</th>
                    <th>Suffix z = ε</th>
                    <th>Suffix z = 1</th>
                    <th>Minimal DFA State</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="mono" style={{ fontWeight: 700 }}>ε</td>
                    <td className="mono">ε, 1, 11, 011, … (other)</td>
                    <td style={{ color: 'var(--danger)' }}>REJECT</td>
                    <td style={{ color: 'var(--danger)' }}>REJECT</td>
                    <td className="mono" style={{ fontWeight: 700 }}>q0</td>
                  </tr>
                  <tr>
                    <td className="mono" style={{ fontWeight: 700 }}>0</td>
                    <td className="mono">0, 00, 10, 010, … (ends in 0)</td>
                    <td style={{ color: 'var(--danger)' }}>REJECT</td>
                    <td style={{ color: 'var(--ok)', fontWeight: 700 }}>ACCEPT</td>
                    <td className="mono" style={{ fontWeight: 700 }}>q1</td>
                  </tr>
                  <tr>
                    <td className="mono" style={{ fontWeight: 700 }}>01</td>
                    <td className="mono">01, 001, 101, … (ends in 01)</td>
                    <td style={{ color: 'var(--ok)', fontWeight: 700 }}>ACCEPT</td>
                    <td style={{ color: 'var(--danger)' }}>REJECT</td>
                    <td className="mono" style={{ fontWeight: 700 }}>q2 ★</td>
                  </tr>
                </tbody>
              </table>
              <div className="lab-banner lab-banner--ok">
                <span style={{ fontSize: '0.84rem' }}>
                  <strong>Pairwise witnesses:</strong> <span className="mono">z = 1</span> separates <span className="mono">ε</span> vs.{' '}
                  <span className="mono">0</span>; <span className="mono">z = ε</span> separates <span className="mono">01</span>{' '}
                  from both <span className="mono">ε</span> and <span className="mono">0</span>. Every other string falls into one of these 3 classes ⇒ minimal DFA has <strong>exactly 3 states</strong>!
                </span>
              </div>
            </div>
          ),
          notes: (
            <p>
              Even better: the minimal DFA transition rule is simply{' '}
              <span className="mono">δ([x]_L, a) = [xa]_L</span>! Let&apos;s check:{' '}
              <span className="mono">[01]_L</span> on <span className="mono">0</span> is{' '}
              <span className="mono">[010]_L = [0]_L = q1</span>. You don&apos;t have to guess arrows anymore — the
              relation defines them uniquely!
            </p>
          ),
        },
        {
          id: 'toc-02-mn-infinite-proof',
          title: 'Two-Line Non-Regularity Proof Using Myhill–Nerode',
          subtitle: 'Exhibit an infinite pairwise-distinguishable set S — no pumping, no casework, works even on pumpable non-regular languages!',
          tag: 'Proof',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">L = {'{0ⁿ1ⁿ | n ≥ 0}'}</div>
                <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  Consider the infinite set <span className="mono">S = {'{ 0ⁱ | i ≥ 0 }'}</span>. For any{' '}
                  <span className="mono">i ≠ j</span>, pick suffix <span className="mono">z = 1ⁱ</span>:
                </p>
                <MathFormula display tex={'0^i 1^i \\in L, \\qquad 0^j 1^i \\notin L \\implies 0^i \\not\\equiv_L 0^j'} />
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--ok)', fontWeight: 600 }}>
                  Infinitely many classes ⇒ NOT regular!
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Pumpable Trap: {'{aⁱbʲcᵏ | i=0 ∨ j=k}'}</div>
                <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  Consider <span className="mono">S = {'{ a bⁱ | i ≥ 0 }'}</span>. For any{' '}
                  <span className="mono">i ≠ j</span>, pick suffix <span className="mono">z = cⁱ</span>:
                </p>
                <MathFormula display tex={'a b^i c^i \\in L, \\qquad a b^j c^i \\notin L \\implies ab^i \\not\\equiv_L ab^j'} />
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--ok)', fontWeight: 600 }}>
                  Crushed in 2 lines — Pumping Lemma couldn&apos;t touch it!
                </p>
              </div>
            </div>
          ),
          notes: (
            <p>
              This is why experienced computer scientists love Myhill–Nerode. Notice how effortless both proofs are: pick
              an infinite family of prefixes, pick a one-symbol-family suffix <span className="mono">z</span> that
              accepts one and rejects the other, done!
            </p>
          ),
        },
        {
          id: 'toc-02-check-mn-index',
          title: 'Quick Check: Counting Equivalence Classes',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="How many equivalence classes does ≡_L have for L = { w ∈ {0, 1}* | w has a length divisible by 3 }?"
              options={[
                { id: 'a', label: '1 class' },
                { id: 'b', label: '2 classes (divisible vs. not divisible)' },
                { id: 'c', label: '3 classes (length mod 3 ∈ {0, 1, 2})' },
                { id: 'd', label: '6 classes (need both length mod 3 and last bit)' },
              ]}
              correctId="c"
              explanation="Only |w| mod 3 matters: ε, 0, and 00 are pairwise distinguished by suffixes z = ε (accepts ε, rejects 0, 00) and z = 0 (accepts 00, rejects 0). Any two strings with the same length mod 3 behave identically on all suffixes, giving exactly 3 classes."
            />
          ),
          notes: (
            <p>
              Notice you can also prove <em>exactness</em> of a minimal DFA size: if you show k pairwise-distinguishable
              strings AND build a k-state DFA, then k is provably optimal!
            </p>
          ),
        },
      ],
    },
    {
      id: 'hopcroft-minimization',
      number: '2.4',
      title: 'Canonical Minimal DFA & Hopcroft O(n log n) Refinement',
      depth: 'internals',
      summary: 'Minimize any complete DFA in O(|Σ|·n log n) using Hopcroft’s smaller-half worklist invariant — and step through it live.',
      terms: ['Canonical DFA', 'Isomorphism', 'Partition refinement', 'Hopcroft algorithm', 'Smaller-half trick'],
      slides: [
        {
          id: 'toc-02-uniqueness-theorem',
          title: 'Uniqueness Up to Isomorphism (One Canonical Machine)',
          subtitle: 'Drop unreachable states, merge ≡_L-equivalent states, and every minimal DFA for L is identical except for state names.',
          tag: 'Theorem',
          takeaway: 'Before minimizing, ALWAYS remove unreachable states via BFS from q₀.',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Naive O(n²) Table-Filling (Moore / Myhill)</div>
                <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  Mark every pair <span className="mono">(p, q)</span> with <span className="mono">p ∈ F, q ∉ F</span>.
                  Repeatedly mark <span className="mono">(p, q)</span> if some symbol <span className="mono">a</span>{' '}
                  maps them to an already-marked pair. Merge unmarked pairs. Simple, great for small hand problems,{' '}
                  <span className="mono">O(|Σ|·n²)</span> worst-case.
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                  Hopcroft (1971): O(|Σ| · n log n)
                </div>
                <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  Start with partition <span className="mono">P = {'{F, Q \\ F}'}</span> and worklist{' '}
                  <span className="mono">W</span> holding the <em>smaller</em> block. Whenever a splitter{' '}
                  <span className="mono">(A, c)</span> splits block <span className="mono">Y</span> into{' '}
                  <span className="mono">Y₁, Y₂</span>, push only the <strong>smaller half</strong> into{' '}
                  <span className="mono">W</span>!
                </p>
              </div>
            </div>
          ),
          notes: (
            <p>
              Canonical uniqueness also gives us a fast regex equivalence test when DFAs stay compact: convert both to
              minimal canonical DFAs and check graph isomorphism! And notice the prerequisite: Hopcroft assumes all states
              are <strong>reachable from q₀</strong> — run a quick BFS first so dead disconnected islands don&apos;t
              inflate your canonical machine.
            </p>
          ),
        },
        {
          id: 'toc-02-hopcroft-logn-proof',
          title: 'Why Pushing Only the Smaller Half Yields O(n log n)',
          subtitle: 'Every single state can appear inside a popped splitter at most log₂ n times.',
          tag: 'Amortized Bound',
          visual: (
            <Derivation
              title="Hopcroft's O(|Σ| · n log n) Potential Argument"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Correctness of keeping only the smaller half',
                  tex: '\\text{If } Y = Y_1 \\sqcup Y_2 \\text{ was NOT in } W, \\text{ checking } Y_1 \\text{ equals checking } Y \\setminus Y_1',
                  note: 'Because every transition previously agreed on whether it enters Y, knowing which states enter Y₁ automatically identifies which enter Y₂!',
                },
                {
                  label: 'Halving invariant on each state q',
                  tex: 'q \\in B_{\\text{new}} \\implies |B_{\\text{new}}| \\le \\frac{1}{2} |B_{\\text{prev}}|',
                  note: 'Whenever q enters W as part of the smaller half of a split (and was not already in W), its block size drops by at least a factor of 2.',
                },
                {
                  label: 'Bound per state across the entire run',
                  tex: '\\#\\text{times } q \\text{ is popped in a splitter } A \\le \\log_2 n',
                  note: 'A set of size ≤ n can be halved at most log₂ n times before hitting size 1!',
                },
                {
                  label: 'Total work across all states & symbols',
                  tex: '\\sum_{A \\text{ popped}} \\sum_{c \\in \\Sigma} |\\delta^{-1}(A, c)| \\le |\\Sigma| \\cdot n \\log_2 n',
                  note: 'Using inverse adjacency lists δ⁻¹(q, c), each preimage element is touched only when its destination state q sits in a popped splitter A!',
                },
              ]}
            />
          ),
          notes: (
            <p>
              That is the exact same smaller-half insight behind <strong>union-by-size</strong> and{' '}
              <strong>heavy-light decomposition</strong>. Watch step 4 carefully: achieving true{' '}
              <span className="mono">O(|Σ|·n log n)</span> requires maintaining <em>inverse transition lists</em> so
              you only scan states that actually transition into <span className="mono">A</span>, instead of looping over
              all <span className="mono">Q</span>!
            </p>
          ),
        },
        {
          id: 'toc-02-hopcroft-code',
          title: 'Hopcroft Partition Refinement in 22 Lines of Python',
          subtitle: 'Clear reference logic showing the exact worklist invariant.',
          tag: 'Code',
          visual: (
            <CodeWalkthrough
              title="Hopcroft DFA Minimization (Conceptual Reference)"
              filename="hopcroft.py"
              language="python"
              code={HOPCROFT_PYTHON}
              steps={[
                {
                  title: 'Initialize P₀ = {F, Q \\ F} and smaller half in W',
                  lines: [2, 3, 4, 5],
                  tag: 'INIT',
                  explanation:
                    'Accepting and rejecting states are immediately distinguishable via ε. Only the smaller block needs to go into worklist W to trigger all future splits.',
                },
                {
                  title: 'Pop splitter A and compute preimage X',
                  lines: [7, 8, 9, 10, 11],
                  tag: 'PREIMAGE',
                  explanation:
                    'In a fast implementation, X is built via precomputed inverse edges inv[q][c] in O(|X|) time, not scanning all states.',
                },
                {
                  title: 'Split any block Y crossing the boundary of X',
                  lines: [12, 13, 14, 15, 16, 17],
                  tag: 'REFINE',
                  explanation:
                    'States in Y ∩ X reach A on symbol c; states in Y \\ X do not. Therefore c followed by A’s suffix witness separates them!',
                },
                {
                  title: 'Maintain the smaller-half worklist invariant',
                  lines: [18, 19, 20, 21, 22, 23],
                  tag: 'O(n log n)',
                  explanation:
                    'If Y was already waiting in W, replace it with BOTH halves (its information wasn’t processed yet). Otherwise push ONLY the smaller half.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Every industrial lexer generator (<span className="mono">re2c</span>, <span className="mono">flex</span>,{' '}
              <span className="mono">Ragel</span>) and automaton library (<span className="mono">Spot</span>,{' '}
              <span className="mono">libfa</span>, <span className="mono">Automata.jl</span>) implements a refined
              version of these 22 lines using Valmari&apos;s partition-refinement array structure for cache locality.
            </p>
          ),
        },
        {
          id: 'toc-02-hopcroft-lab',
          title: 'Interactive Lab: Hopcroft Partition Refinement & Myhill–Nerode Matrix',
          subtitle: 'Step through splits, watch the preimage X carve blocks in half, and compare against exact Myhill–Nerode witnesses.',
          tag: 'Lab',
          visual: <HopcroftDfaMinimizeLab />,
          notes: (
            <p>
              Switch between all three DFAs and step through the splits one by one. Compare the final merged classes in
              the bottom table against the green <span className="mono">≡</span> entries in the Myhill–Nerode witness
              matrix on the right — they match <em>exactly</em>!
            </p>
          ),
        },
      ],
    },
  ],
};
