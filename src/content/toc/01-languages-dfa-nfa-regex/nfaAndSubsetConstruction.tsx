import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, MetricChart } from '@/primitives';
import { NfaSubsetConstructionLab } from './labs/NfaSubsetConstructionLab';

function NfaThirdLastSvg() {
  return (
    <svg
      viewBox="0 0 760 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="4-state NFA recognizing binary strings where the third symbol from the end is 1"
    >
      <defs>
        <marker id="nfaArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
        <marker id="nfaPurple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      <line x1="55" y1="115" x2="108" y2="115" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#nfaArr)" />
      <text x="40" y="119" fontSize="11" fontWeight="600" fill="var(--accent)" textAnchor="middle">
        start
      </text>

      {/* Self loop on q0 */}
      <path d="M 126 86 C 106 32, 174 32, 154 86" fill="none" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#nfaArr)" />
      <text x="140" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        0, 1
      </text>

      {/* Branch arrows */}
      <line x1="170" y1="115" x2="290" y2="115" stroke="var(--purple)" strokeWidth="2.2" markerEnd="url(#nfaPurple)" />
      <text x="230" y="103" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        1 (guess!)
      </text>

      <line x1="350" y1="115" x2="465" y2="115" stroke="var(--text-muted)" strokeWidth="1.9" markerEnd="url(#nfaArr)" />
      <text x="407" y="103" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        0, 1
      </text>

      <line x1="525" y1="115" x2="640" y2="115" stroke="var(--ok)" strokeWidth="1.9" markerEnd="url(#nfaArr)" />
      <text x="582" y="103" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        0, 1
      </text>

      {/* Nodes */}
      {[
        { id: 'q0', x: 140, sub: 'wait', color: 'var(--accent)', bg: 'var(--accent-soft)' },
        { id: 'q1', x: 320, sub: '3rd?', color: 'var(--purple)', bg: 'var(--purple-soft)' },
        { id: 'q2', x: 495, sub: '2nd', color: 'var(--border-strong)', bg: 'var(--bg-elevated)' },
        { id: 'q3', x: 670, sub: 'accept', color: 'var(--ok)', bg: 'var(--ok-soft)', acc: true },
      ].map((n) => (
        <g key={n.id}>
          <circle cx={n.x} cy={115} r={29} fill={n.bg} stroke={n.color} strokeWidth="2.2" />
          {n.acc && <circle cx={n.x} cy={115} r={23} fill="none" stroke="var(--ok)" strokeWidth="1.6" />}
          <text x={n.x} y={113} textAnchor="middle" fontSize="13.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.id}
          </text>
          <text x={n.x} y={128} textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
            {n.sub}
          </text>
        </g>
      ))}

      <text x="380" y="180" textAnchor="middle" fontSize="11.5" fill="var(--text-muted)">
        On reading 1 from q0, the NFA splits into two clones: stay in q0 AND jump to q1. If ANY clone reaches q3 at EOF, accept!
      </text>
    </svg>
  );
}

export const nfaAndSubsetConstructionTopic: Topic = {
  id: 'nfa-and-subset-construction',
  number: '1.2',
  title: 'NFAs, ε-Closures & Rabin–Scott Subset Construction',
  summary:
    'Add nondeterministic branching and ε-moves, compute ε-closures cleanly, and prove DFA ≡ NFA via Rabin–Scott 2^Q powerset construction — including the exact 2^k state-explosion lower bound.',
  status: 'ready',
  sections: [
    {
      id: 'nfa-and-epsilon-closure',
      number: '1.3',
      title: 'Nondeterminism & ε-Transitions',
      depth: 'mechanism',
      summary: 'See how allowing multiple next states and free ε-jumps makes machines dramatically easier to design — without gaining extra expressive power.',
      terms: ['NFA', 'ε-transition', 'ε-closure', 'Powerset P(Q)', 'Existential acceptance'],
      slides: [
        {
          id: 'toc-01-nfa-primer',
          title: 'Two Ways to Think About Nondeterminism',
          subtitle: 'Same mathematics, two equally valid mental models: lucky guessing vs. parallel clones.',
          tag: 'Primer',
          fragments: 1,
          takeaway: 'An NFA accepts w iff AT LEAST ONE valid computation path ends in an accepting state.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Model A: Parallel Cloning</div>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    Whenever multiple outgoing arrows share the current input symbol, the machine forks a copy of itself
                    for <em>every</em> branch. Missing arrows simply kill that copy. At the end of input, if{' '}
                    <strong>any surviving copy</strong> sits in F, accept!
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Model B: Clairvoyant Guessing</div>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    Whenever multiple choices exist, imagine an angel whispers which arrow leads to acceptance. A
                    string is in L if there exists a lucky sequence of choices that finishes in F.
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Formal 5-Tuple NFA Differences vs. DFA</div>
                  <MathFormula
                    display
                    tex={'\\delta_{\\text{NFA}} : Q \\times (\\Sigma \\cup \\{\\varepsilon\\}) \\longrightarrow \\mathcal{P}(Q)'}
                  />
                  <div className="kv-list" style={{ marginTop: '0.45rem' }}>
                    <div className="kv-row">
                      <strong className="mono">𝒫(Q)</strong>
                      <span>Powerset of Q — all possible subsets of states, size 2^|Q|.</span>
                    </div>
                    <div className="kv-row">
                      <strong className="mono">∅ (empty set)</strong>
                      <span>Allowed output! Means &quot;no transition&quot; — that branch dies quietly.</span>
                    </div>
                    <div className="kv-row">
                      <strong className="mono">ε-move</strong>
                      <span>A spontaneous state jump that consumes NO input symbol from the tape.</span>
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                The single difference between a DFA and an NFA is the codomain of <span className="mono">δ</span>:
                instead of returning <em>one</em> state <span className="mono">q ∈ Q</span>, an NFA returns a{' '}
                <em>set</em> of states <span className="mono">S ⊆ Q</span> (possibly empty, possibly multiple) and may
                also follow <span className="mono">ε</span>-arrows for free.
              </p>
              <p>
                Notice that every DFA is trivially an NFA whose transition sets all happen to have size 1 and zero{' '}
                <span className="mono">ε</span>-arrows. So NFAs are at least as expressive as DFAs — the shocking
                theorem ahead is that they are <strong>no more expressive</strong>!
              </p>
            </div>
          ),
        },
        {
          id: 'toc-01-nfa-third-last',
          title: 'Classic NFA: "1 at the 3rd Position From the End"',
          subtitle: 'Just 4 states nondeterministically — because q0 can guess when the final 3 symbols start.',
          tag: 'Visual Guide',
          takeaway: 'Designing a DFA for Σ*1(0|1)² requires tracking a 3-bit sliding window (8 states); an NFA just guesses.',
          visual: <NfaThirdLastSvg />,
          notes: (
            <p>
              Look how effortless the NFA is: sit in <span className="mono">q0</span> ignoring prefixes. Whenever a{' '}
              <span className="mono">1</span> appears, <em>guess</em> that it is the 3rd-from-last symbol by cloning a
              thread to <span className="mono">q1</span>. Step through two arbitrary bits (<span className="mono">q1 → q2 → q3</span>).
              If input ends right when a clone lands in <span className="mono">q3</span>, the guess was right! If more
              bits arrive, that clone simply dies (no outgoing arrows from <span className="mono">q3</span>) while
              another clone spawned from <span className="mono">q0</span> takes over.
            </p>
          ),
        },
        {
          id: 'toc-01-epsilon-closure-worked',
          title: 'Worked Example: Computing ε-Closure(S)',
          subtitle: 'The ε-closure collects every state reachable from S using zero or more ε-edges.',
          tag: 'Worked Example',
          takeaway: 'Always apply ε-closure both at the start state and immediately after every symbol transition.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Formal Fixed-Point Definition</div>
                <MathFormula
                  display
                  tex={'E(S) = \\{ q \\in Q \\mid \\exists s \\in S,\\; s \\xrightarrow{\\varepsilon^*} q \\}'}
                />
                <p style={{ margin: '0.35rem 0 0', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  Notice <strong>S ⊆ E(S)</strong> always holds (0 steps of ε reaches every state in S itself).
                </p>
              </div>
              <div className="panel-box">
                <div className="panel-box-title">Hand Calculation on ε-NFA: q0 —(0,1)→ q0, q0 —(ε)→ q1, q1 —(ε)→ q2, q1 —(1)→ q3</div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span className="mono">Start subset D₀</span>
                    <span className="mono">E({'{q0}'}) = {'{q0, q1, q2}'}</span>
                  </div>
                  <div className="kv-row">
                    <span className="mono">Move on &apos;1&apos;</span>
                    <span className="mono">δ(q0,1) ∪ δ(q1,1) ∪ δ(q2,1) = {'{q0} ∪ {q3} ∪ ∅ = {q0, q3}'}</span>
                  </div>
                  <div className="kv-row">
                    <span className="mono">Apply ε-closure</span>
                    <span className="mono">E({'{q0, q3}'}) = {'{q0, q1, q2, q3}'}</span>
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              In code, <span className="mono">E(S)</span> is just a standard DFS or BFS over <span className="mono">ε</span>
              -edges, tracking a <span className="mono">visited</span> set so <span className="mono">ε</span>-cycles
              never cause an infinite loop. Think of every symbol step as a two-beat dance:{' '}
              <strong>consume symbol → take ε-closure</strong>.
            </p>
          ),
        },
        {
          id: 'toc-01-check-nfa-complement',
          title: 'Quick Check: Why Flipping Final States Fails on NFAs',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Consider the 4-state NFA for Σ*1(0|1)² on input w = '1011'. Which states are active at EOF, and what goes wrong if you simply flip F to Q \\ F?"
              options={[
                { id: 'a', label: 'Active set is {q0, q1, q2}; flipping F falsely accepts "1011" even though it does NOT end with 1xx — wait, its 3rd-from-last IS 0, so flipping F agrees.' },
                { id: 'b', label: 'Active set is {q0, q1}; nothing goes wrong because q0 is not in F.' },
                { id: 'c', label: 'Flipping F fails on "111" because active set is {q0, q1, q2, q3}, so BOTH accepting (q3) and non-accepting (q0) clones exist!' },
                { id: 'd', label: 'Flipping F fails because NFAs cannot have self-loops.' },
              ]}
              correctId="c"
              explanation="For w = '111', the NFA finishes in active set {q0, q1, q2, q3}. Because q3 ∈ F, the original NFA accepts '111'. If you flip F to {q0, q1, q2}, then q0 is now accepting, so the flipped NFA STILL accepts '111'!"
            />
          ),
          notes: (
            <p>
              To complement an NFA reliably, first convert it to a deterministic DFA via Rabin–Scott subset construction
              (where every string lands on a single unique subset state), and <em>then</em> flip <span className="mono">F</span>.
            </p>
          ),
        },
      ],
    },
    {
      id: 'rabin-scott-subset-construction',
      number: '1.4',
      title: 'Rabin–Scott 2^Q Subset Construction & Blowup',
      depth: 'internals',
      summary: 'Determinize any NFA by promoting subsets of states to single DFA states, prove correctness by induction, and explore it interactively.',
      terms: ['Subset construction', 'Rabin–Scott theorem', 'State-space blowup', '2^k lower bound'],
      slides: [
        {
          id: 'toc-01-rabin-scott-def',
          title: 'The Rabin–Scott Construction (1959)',
          subtitle: 'Track the entire set of simultaneously active NFA states as ONE state of a new DFA.',
          tag: 'Theorem',
          takeaway: 'Every NFA with n states has an equivalent DFA with at most 2ⁿ states (and in practice, BFS only builds reachable subsets).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Formal Subset DFA D = (Q′, Σ, δ′, q₀′, F′)</div>
                <MathFormula
                  display
                  tex={'\\begin{aligned} Q\' &= \\mathcal{P}(Q) \\quad (|Q\'| \\le 2^{|Q|}) \\\\ q_0\' &= E(\\{q_0\\}) \\\\ \\delta\'(R, a) &= \\bigcup_{r \\in R} E\\big(\\delta(r, a)\\big) \\\\ F\' &= \\{ R \\in Q\' \\mid R \\cap F \\neq \\emptyset \\} \\end{aligned}'}
                />
              </div>
              <Callout kind="production" title="Lazy BFS Determinization">
                Never pre-allocate all <span className="mono">2ⁿ</span> rows up front! Start a queue with{' '}
                <span className="mono">E({'{q0}'})</span> and expand only <em>reachable</em> subsets. For a 100-state
                regex NFA, typically only 15–80 subsets are reachable — though adversarial patterns can trigger full
                exponential blowup (which is why RE2 caches DFA states lazily and falls back to NFA simulation on cache miss!).
              </Callout>
            </div>
          ),
          notes: (
            <p>
              This construction earned Michael Rabin and Dana Scott the <strong>1976 Turing Award</strong>. The idea is
              deceptively clean: simulate all parallel NFA clones in lockstep inside a single integer state ID that names
              their exact subset <span className="mono">R ⊆ Q</span>. A subset accepts iff it contains <em>at least one</em>{' '}
              original accepting state (<span className="mono">R ∩ F ≠ ∅</span>).
            </p>
          ),
        },
        {
          id: 'toc-01-rabin-scott-proof',
          title: 'Correctness Proof & Exact 2ᵏ Blowup Bound',
          subtitle: 'Induction shows D matches N on every string, while Σ*1(0|1)^{k-1} proves 2ᵏ cannot be beaten.',
          tag: 'Proof',
          visual: (
            <Derivation
              title="Why 2ᵏ States Are Sometimes Unavoidable (L_k = Σ*1(0|1)^{k-1})"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'NFA size',
                  tex: '|Q_{\\text{NFA}}(L_k)| = k + 1',
                  note: 'q0 loops on 0,1 and guesses when the k-th-from-last bit is 1, then steps through k-1 arbitrary bits.',
                },
                {
                  label: 'Consider all 2ᵏ binary strings of length k',
                  tex: 'x, y \\in \\{0, 1\\}^k, \\quad x \\neq y',
                  note: 'Pick any two distinct k-bit strings. They must differ at some position j ∈ {1, …, k} from the left.',
                },
                {
                  label: 'Construct a distinguishing suffix z',
                  tex: 'z = 0^{j-1}, \\qquad |xz| \\text{ ends with } x_j 0^{j-1} \\text{ at offset } k',
                  note: 'Appending j-1 zeros shifts position j of both x and y into the exact k-th-from-last slot!',
                },
                {
                  label: 'Pigeonhole conclusion',
                  tex: 'x_j \\neq y_j \\implies \\hat{\\delta}(q_0, x) \\neq \\hat{\\delta}(q_0, y) \\implies |Q_{\\text{DFA}}| \\ge 2^k',
                  note: 'If a DFA merged x and y into one state, it would give the same answer on xz and yz — impossible! So every DFA needs ≥ 2ᵏ states.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Step 3 is one of the slickest pigeonhole arguments in all of CS. By appending exactly{' '}
              <span className="mono">j - 1</span> zeros, the differing bit slides into position <span className="mono">k</span>{' '}
              from the right! That forces any deterministic machine to remember the entire last <span className="mono">k</span>{' '}
              bits verbatim — meaning <span className="mono">2ᵏ</span> distinct states are strictly mandatory.
            </p>
          ),
        },
        {
          id: 'toc-01-blowup-chart',
          title: 'Log-Scale View: NFA States vs. Worst-Case Minimal DFA States',
          subtitle: 'Even a tiny 20-state NFA for L₁₉ explodes past half a million DFA states.',
          tag: 'Cost Model',
          visual: (
            <MetricChart
              title="Minimal DFA State Count for L_k = Σ*1(0|1)^{k-1} (NFA uses only k+1 states)"
              defaultScale="log"
              items={[
                { label: 'k = 3 (4 NFA states)', sublabel: 'Explore in lab next slide', value: 8, displayValue: '8 states', tone: 'ok' },
                { label: 'k = 5 (6 NFA states)', sublabel: 'Still tiny in L1 cache', value: 32, displayValue: '32 states', tone: 'accent' },
                { label: 'k = 10 (11 NFA states)', sublabel: '1 KB+ transition table', value: 1024, displayValue: '1,024 states', tone: 'warn' },
                { label: 'k = 16 (17 NFA states)', sublabel: 'Blows L1 cache budget', value: 65536, displayValue: '65,536 states', tone: 'purple' },
                { label: 'k = 20 (21 NFA states)', sublabel: 'Over 1 million DFA states!', value: 1048576, displayValue: '1,048,576', tone: 'danger' },
              ]}
              footnote="Log₁₀ scale reveals exponential 2ᵏ growth. This is why hybrid regex engines (RE2, Hyperscan, Rust regex) cap DFA caches and fall back to linear-time NFA simulation."
            />
          ),
          notes: (
            <p>
              Toggle between Log₁₀ and Linear scale. On a linear chart, <span className="mono">k = 3, 5, 10</span> vanish
              completely next to <span className="mono">k = 20</span>! In production packet inspection or log search,
              blindly running full eager subset construction on user-supplied patterns can cause an instant out-of-memory
              crash — even when the regex is only 25 characters long.
            </p>
          ),
        },
        {
          id: 'toc-01-subset-lab',
          title: 'Interactive Lab: Rabin–Scott 2^Q Subset Construction',
          subtitle: 'Expand subsets step-by-step and watch the NFA active set match the DFA single state on every bit.',
          tag: 'Lab',
          visual: <NfaSubsetConstructionLab />,
          notes: (
            <div>
              <p>
                Try all three presets!
              </p>
              <ul>
                <li>
                  <strong>Ends with 01:</strong> Only 3 of <span className="mono">2³ = 8</span> possible subsets are
                  reachable (<span className="mono">{'{q0}'}, {'{q0,q1}'}, {'{q0,q2}'}</span>).
                </li>
                <li>
                  <strong>1 at 3rd-from-last:</strong> Click <em>Build All</em> and watch all{' '}
                  <strong>2³ = 8</strong> subsets appear — exact exponential blowup!
                </li>
                <li>
                  <strong>ε-NFA: (0|1)*10:</strong> Step through the binary input starting at step 0 and notice how the
                  active set begins with <span className="mono">{'{q0, q1}'}</span> immediately because of the{' '}
                  <span className="mono">ε</span>-edge.
                </li>
              </ul>
            </div>
          ),
        },
      ],
    },
  ],
};
