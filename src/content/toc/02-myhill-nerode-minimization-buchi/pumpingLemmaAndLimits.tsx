import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';

function PigeonholeCycleSvg() {
  return (
    <svg
      viewBox="0 0 760 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Pigeonhole cycle diagram illustrating the Pumping Lemma decomposition x y z in a p-state DFA"
    >
      <defs>
        <marker id="plArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
        <marker id="plPurple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
        <marker id="plOk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* x path */}
      <line x1="92" y1="138" x2="292" y2="138" stroke="var(--accent)" strokeWidth="2.8" markerEnd="url(#plArr)" />
      <text x="192" y="126" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        x (prefix)
      </text>

      {/* y loop */}
      <path d="M 326 112 C 260 22, 415 22, 344 112" fill="none" stroke="var(--purple)" strokeWidth="3" markerEnd="url(#plPurple)" />
      <text x="335" y="34" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        y (|y| ≥ 1 — pump i times!)
      </text>
      <text x="335" y="54" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        |xy| ≤ p guaranteed by pigeonhole
      </text>

      {/* z path */}
      <line x1="364" y1="138" x2="626" y2="138" stroke="var(--ok)" strokeWidth="2.8" markerEnd="url(#plOk)" />
      <text x="495" y="126" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        z (suffix to accept)
      </text>

      {/* Nodes */}
      <circle cx="65" cy="138" r="26" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2.2" />
      <text x="65" y="143" textAnchor="middle" fontSize="12.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        q₀
      </text>

      <circle cx="332" cy="138" r="30" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2.5" />
      <text x="332" y="135" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        q_dup
      </text>
      <text x="332" y="150" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        visited 2×
      </text>

      <circle cx="660" cy="138" r="30" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2.2" />
      <circle cx="660" cy="138" r="24" fill="none" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="660" y="143" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        q_acc
      </text>

      <rect x="85" y="182" width="590" height="30" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="380" y="201" textAnchor="middle" fontSize="11.5" fill="var(--text-secondary)">
        First p symbols visit p + 1 states ⇒ some state q_dup repeats ⇒ loop y can repeat i = 0, 1, 2, 3, … times and still land in q_acc!
      </text>
    </svg>
  );
}

export const pumpingLemmaAndLimitsTopic: Topic = {
  id: 'pumping-lemma-and-limits',
  number: '2.1',
  title: 'Regular Pumping Lemma & Its Adversarial Game',
  summary:
    'Discover why finite memory cannot count arbitrarily high, master the quantifier order of the Pumping Lemma as an adversarial game, and see a concrete non-regular language that still satisfies pumping!',
  status: 'ready',
  sections: [
    {
      id: 'pumping-lemma-intuition',
      number: '2.1',
      title: 'Pigeonhole Intuition & the Formal Pumping Lemma',
      depth: 'concept',
      summary: 'Turn a finite-state cycle into a sharp proof tool for showing languages like {0ⁿ1ⁿ} are NOT regular.',
      terms: ['Pigeonhole principle', 'Pumping length p', 'Pumping Lemma', 'Quantifier alternation', 'Non-regular language'],
      slides: [
        {
          id: 'toc-02-cant-count',
          title: 'Why Finite Memory Cannot Match Balanced 0ⁿ1ⁿ',
          subtitle: 'If a machine has only p states, it literally cannot tell 0^{p+1} apart from some shorter 0^{k}.',
          tag: 'Primer',
          fragments: 1,
          takeaway: 'Every regular language has a finite pumping length p where long strings must loop around a state cycle.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Regular: Finite Memory Works</div>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    <strong className="mono">{'{ w | w has equal # of "01" and "10" }'}</strong> looks like counting,
                    yet it is <em>regular</em>! Because <span className="mono">01</span> and{' '}
                    <span className="mono">10</span> alternate strictly, equality just means the first bit equals the
                    last bit — 3 states suffice!
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Non-Regular: Unbounded Counting</div>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    <strong className="mono">L = {'{ 0ⁿ1ⁿ | n ≥ 0 }'}</strong> requires remembering the exact value of{' '}
                    <span className="mono">n</span> before seeing the first <span className="mono">1</span>. No fixed
                    table of <span className="mono">p</span> states can remember infinitely many counts!
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Formal Statement (Pay Close Attention to Every Quantifier!)</div>
                  <MathFormula
                    display
                    tex={'\\forall L \\text{ regular},\\; \\exists p \\ge 1,\\; \\forall s \\in L \\text{ with } |s| \\ge p,\\; \\exists x, y, z \\text{ s.t. } s = xyz \\text{ and:}'}
                  />
                  <div className="lab-grid-3" style={{ marginTop: '0.45rem' }}>
                    <div className="lab-banner" style={{ justifyContent: 'center' }}>
                      <strong className="mono">(1) |y| ≥ 1</strong>
                    </div>
                    <div className="lab-banner" style={{ justifyContent: 'center' }}>
                      <strong className="mono">(2) |xy| ≤ p</strong>
                    </div>
                    <div className="lab-banner" style={{ justifyContent: 'center' }}>
                      <strong className="mono">(3) ∀i ≥ 0, xyⁱz ∈ L</strong>
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Think of the Pumping Lemma as a <strong>4-turn adversarial game</strong>:
              </p>
              <ol>
                <li><strong>Adversary</strong> claims L is regular and picks a pumping length <span className="mono">p ≥ 1</span>.</li>
                <li><strong>You</strong> pick a clever witness string <span className="mono">s ∈ L</span> with <span className="mono">|s| ≥ p</span>.</li>
                <li><strong>Adversary</strong> splits your string into <span className="mono">s = xyz</span> obeying <span className="mono">|y| ≥ 1</span> and <span className="mono">|xy| ≤ p</span>.</li>
                <li><strong>You</strong> pick any integer <span className="mono">i ≥ 0</span> (usually <span className="mono">i = 0</span> or <span className="mono">i = 2</span>) to break <span className="mono">xyⁱz ∉ L</span>!</li>
              </ol>
              <p>If you win for <em>every</em> legal choice the adversary can make, L is provably <strong>not regular</strong>.</p>
            </div>
          ),
        },
        {
          id: 'toc-02-pigeonhole-svg',
          title: 'Visualizing the Pigeonhole Loop Inside Any p-State DFA',
          subtitle: 'Reading p characters touches p + 1 states — so at least one state MUST repeat.',
          tag: 'Visual Guide',
          takeaway: 'Because the repeat occurs inside the first p characters, |xy| ≤ p is always forced.',
          visual: <PigeonholeCycleSvg />,
          notes: (
            <p>
              Trace the path of a string of length <span className="mono">≥ p</span> through a DFA with{' '}
              <span className="mono">p</span> states. Starting at <span className="mono">q₀</span> and reading the
              first <span className="mono">p</span> symbols visits <span className="mono">p + 1</span> state slots. By
              the Pigeonhole Principle, some state <span className="mono">q_dup</span> appears at least twice! The
              substring <span className="mono">y</span> between the first and second visits forms a cycle. Skipping the
              cycle (<span className="mono">i = 0</span>) or looping around it extra times (<span className="mono">i = 2, 3, …</span>)
              still lands on <span className="mono">q_dup</span> and follows <span className="mono">z</span> to accept.
            </p>
          ),
        },
        {
          id: 'toc-02-anbn-proof',
          title: 'Worked Proof: L = {0ⁿ1ⁿ | n ≥ 0} Is Not Regular',
          subtitle: 'Execute every turn of the adversarial game cleanly with zero hand-waving.',
          tag: 'Worked Proof',
          visual: (
            <Derivation
              title="Contradiction Proof via Pumping Lemma"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Turn 1 — Assume L is regular',
                  tex: '\\exists p \\ge 1 \\text{ (adversary picks pumping length } p\\text{)}',
                  note: 'Suppose for contradiction some p-state DFA recognizes L = {0ⁿ1ⁿ}.',
                },
                {
                  label: 'Turn 2 — Pick witness string s',
                  tex: 's = 0^p 1^p \\in L, \\qquad |s| = 2p \\ge p',
                  note: 'Crucial trick: putting p zeros up front forces |xy| ≤ p to stay entirely inside the 0s!',
                },
                {
                  label: 'Turn 3 — Adversary splits s = xyz',
                  tex: '|xy| \\le p \\implies y = 0^k \\quad \\text{with } 1 \\le k \\le p',
                  note: 'Regardless of where the adversary places x and y, y cannot reach the 1s — it consists purely of k ≥ 1 zeros.',
                },
                {
                  label: 'Turn 4 — Pump with i = 2 (contradiction!)',
                  tex: 'xy^2z = 0^{p+k} 1^p \\notin L \\quad (\\text{since } p+k > p)',
                  note: 'The lemma guarantees xy²z ∈ L, yet it has strictly more 0s than 1s! Contradiction ⇒ L is NOT regular.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Notice how <span className="mono">i = 0</span> works just as well here:{' '}
              <span className="mono">xz = 0^{'p-k'} 1^p ∉ L</span>. A common student mistake is choosing{' '}
              <span className="mono">s = (01)^p</span> instead of <span className="mono">0^p 1^p</span> — don&apos;t do
              that! On <span className="mono">(01)^p</span>, the adversary could set <span className="mono">y = 01</span>{' '}
              and pump forever without breaking the count of 0s vs. 1s. Always pick a string that pins{' '}
              <span className="mono">y</span> cleanly!
            </p>
          ),
        },
        {
          id: 'toc-02-check-pl-mistake',
          title: 'Quick Check: Spotting an Illegal Pumping Proof',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="A student wants to prove L = {0ⁿ1ⁿ} is not regular. They write: 'Pick p = 4, s = 00001111, split x=00, y=00, z=1111, pump i=2 to get 0000001111 ∉ L.' Why is this proof INVALID?"
              options={[
                { id: 'a', label: 'Because they forgot to check i = 0 in addition to i = 2.' },
                { id: 'b', label: 'Because they fixed a specific p = 4 AND chose the split (x,y,z) themselves — both choices belong to the adversary!' },
                { id: 'c', label: 'Because 00001111 does not have length ≥ p.' },
                { id: 'd', label: 'Because the Pumping Lemma only applies to strings over {a, b}.' },
              ]}
              correctId="b"
              explanation="The Pumping Lemma says ∃p ∀s ∃(xyz). To refute it (∀p ∃s ∀(xyz)), your proof must work for an ARBITRARY unknown p chosen by the adversary, and handle EVERY valid split s = xyz satisfying |y| ≥ 1 and |xy| ≤ p."
            />
          ),
          notes: (
            <p>
              Negating quantifiers flips every <span className="mono">∃</span> to <span className="mono">∀</span> and
              every <span className="mono">∀</span> to <span className="mono">∃</span>. That is the single #1 reason
              students lose points on Pumping Lemma proofs in exams and interviews.
            </p>
          ),
        },
      ],
    },
    {
      id: 'converse-fails-traps',
      number: '2.2',
      title: 'Why the Pumping Lemma Converse Fails',
      depth: 'mechanism',
      summary: 'The Pumping Lemma is necessary, NOT sufficient — inspect an explicit non-regular language that can be pumped!',
      terms: ['Necessary vs sufficient', 'Converse failure', 'Pumpable non-regular language', 'Closure reduction'],
      slides: [
        {
          id: 'toc-02-converse-counterexample',
          title: 'A Non-Regular Language That Satisfies the Pumping Lemma!',
          subtitle: 'You can NEVER use the Pumping Lemma to prove a language IS regular.',
          tag: 'Counterexample',
          takeaway: 'Regular ⇒ Pumpable (TRUE).  Pumpable ⇒ Regular (FALSE!).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Classic Counterexample (Over Σ = {'{a, b, c}'})</div>
                <MathFormula
                  display
                  tex={'L = \\{\\, a^i b^j c^k \\mid i, j, k \\ge 0,\\; \\text{and } (i = 0 \\text{ or } j = k) \\,\\}'}
                />
                <p style={{ margin: '0.4rem 0 0', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  In plain English: zero or more <span className="mono">a</span>s, then{' '}
                  <span className="mono">b</span>s, then <span className="mono">c</span>s. If there are{' '}
                  <em>no</em> <span className="mono">a</span>s, the counts of <span className="mono">b</span> and{' '}
                  <span className="mono">c</span> can be anything. If there is <em>at least one</em>{' '}
                  <span className="mono">a</span>, then <span className="mono">#b</span> must equal{' '}
                  <span className="mono">#c</span>!
                </p>
              </div>
              <Callout kind="invariant" title="Verify Pumping Length p = 2 Works for EVERY String s ∈ L!">
                Take any <span className="mono">s = aⁱbʲcᵏ ∈ L</span> with <span className="mono">|s| ≥ 2</span>:
                <ul style={{ margin: '0.3rem 0 0', paddingLeft: '1.15rem' }}>
                  <li>
                    <strong>Case i ≥ 1:</strong> Set <span className="mono">x = ε, y = a, z = a^{'{i-1}'}bʲcᵏ</span>.
                    For <span className="mono">t = 0</span>, <span className="mono">i = 0</span> drops the{' '}
                    <span className="mono">a</span>s — still in L! For <span className="mono">t ≥ 1</span>,{' '}
                    <span className="mono">j = k</span> still holds — in L!
                  </li>
                  <li>
                    <strong>Case i = 0:</strong> Then <span className="mono">s = bʲcᵏ</span>. Simply pump the first
                    character (<span className="mono">y = b</span> or <span className="mono">y = c</span>) — since{' '}
                    <span className="mono">i</span> stays 0, ANY counts of <span className="mono">b, c</span> stay in L!
                  </li>
                </ul>
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Stop and stare at how astonishing that language is! Every single string of length ≥ 2 can be pumped with{' '}
              <span className="mono">|y| = 1</span> and <span className="mono">|xy| = 1 ≤ 2</span>. So{' '}
              <span className="mono">L</span> passes the Pumping Lemma with flying colors! Yet{' '}
              <span className="mono">L</span> is obviously <strong>not regular</strong> — intersect it with the regular
              language <span className="mono">a b* c*</span> and you immediately isolate{' '}
              <span className="mono">{'{abⁿcⁿ}'}</span>!
            </p>
          ),
        },
        {
          id: 'toc-02-closure-reduction-trick',
          title: 'Proving L Non-Regular Using Closure Properties',
          subtitle: 'Often much faster than applying the Pumping Lemma directly to a messy language.',
          tag: 'Proof Technique',
          visual: (
            <Derivation
              title="Proving L = {aⁱbʲcᵏ | i = 0 or j = k} Is NOT Regular"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Suppose for contradiction L is regular',
                  tex: 'L \\in \\mathsf{REG}',
                  note: 'Remember regular languages are closed under intersection with ANY regular language.',
                },
                {
                  label: 'Intersect with a simple regular filter R',
                  tex: 'R = L(ab^*c^*) \\in \\mathsf{REG}',
                  note: 'R cleanly selects strings starting with exactly one "a".',
                },
                {
                  label: 'Compute the intersection',
                  tex: 'L \\cap R = \\{\\, ab^n c^n \\mid n \\ge 0 \\,\\}',
                  note: 'Because i = 1 ≠ 0, the condition forces j = k = n!',
                },
                {
                  label: 'Contradiction via Pumping Lemma',
                  tex: '\\text{Pick } s = ab^p c^p \\implies y \\text{ lies inside } ab^{p-1} \\implies \\text{broken!}',
                  note: 'Removing or duplicating y either alters #a (leaving ab*c*) or alters #b ≠ #c. Hence L ∉ REG!',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Keep this shortcut in your toolkit: if a language looks like an ugly union of cases, intersect it with a
              clean regular regex (like <span className="mono">ab*c*</span>) or take its complement first to strip away
              the noise until a clean core like <span className="mono">0ⁿ1ⁿ</span> pops out.
            </p>
          ),
        },
        {
          id: 'toc-02-need-exact-iff',
          title: 'The Missing Piece: We Need an Exact "If and Only If"',
          subtitle: 'Pumping Lemma is a one-way test; Myhill–Nerode (next section!) is an exact characterization.',
          tag: 'Bridge',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box">
                <div className="panel-box-title">Pumping Lemma (One-Way)</div>
                <MathFormula display tex={'L \\text{ regular} \\implies L \\text{ satisfies PL}'} />
                <p style={{ margin: '0.35rem 0 0', fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  Great for <em>disproving</em> regularity quickly. Cannot prove regularity and cannot tell you the
                  minimum DFA state count.
                </p>
              </div>
              <div className="panel-box" style={{ borderColor: 'var(--ok-border)', background: 'var(--ok-soft)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                  Myhill–Nerode Theorem (Exact IFF!)
                </div>
                <MathFormula display tex={'L \\text{ regular} \\iff \\text{index}(\\equiv_L) < \\infty'} />
                <p style={{ margin: '0.35rem 0 0', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  Simultaneously proves regularity, disproves regularity (even for pumpable non-regular languages!), AND
                  computes the <strong>exact unique minimal DFA size</strong>.
                </p>
              </div>
            </div>
          ),
          notes: (
            <p>
              In practice, senior theorists reach for <strong>Myhill–Nerode</strong> first whenever the Pumping Lemma
              feels slippery. It replaces quantifier gymnastics with one clean question:{' '}
              <em>&quot;How many distinct equivalence classes of prefixes does L induce?&quot;</em>
            </p>
          ),
        },
        {
          id: 'toc-02-check-pumpable',
          title: 'Quick Check: Pumpable Yet Non-Regular',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You prove that a language L satisfies the Regular Pumping Lemma with pumping length p = 5. What can you rigorously conclude?"
              options={[
                { id: 'a', label: 'L is regular and has a minimal DFA with at most 5 states.' },
                { id: 'b', label: 'L is regular, though its minimal DFA might have more than 5 states.' },
                { id: 'c', label: 'Nothing definitive about regularity — L could be either regular or non-regular.' },
                { id: 'd', label: 'L must be context-free.' },
              ]}
              correctId="c"
              explanation="The Pumping Lemma is strictly a one-way implication (regular ⇒ pumpable). Non-regular languages like {aⁱbʲcᵏ | i=0 or j=k} satisfy the Pumping Lemma (in fact, even some non-CFLs do!)."
            />
          ),
          notes: (
            <p>
              Also note the subtle distinction on finite languages: every finite language is trivially regular (set{' '}
              <span className="mono">p = max|w| + 1</span> so the universal quantifier over{' '}
              <span className="mono">|s| ≥ p</span> is vacuously true!).
            </p>
          ),
        },
      ],
    },
  ],
};
