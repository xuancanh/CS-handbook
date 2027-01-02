import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula, StateTrace } from '@/primitives';

function AlphabetHierarchySvg() {
  return (
    <svg
      viewBox="0 0 780 230"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Hierarchy from alphabet Sigma to finite strings Sigma-star and formal language L subset of Sigma-star"
    >
      {/* Alphabet box */}
      <rect x="20" y="34" width="165" height="146" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.8" />
      <text x="102" y="64" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)">
        Alphabet Σ
      </text>
      <text x="102" y="88" textAnchor="middle" fontSize="11.5" fill="var(--text-secondary)">
        Finite nonempty set
      </text>
      <text x="102" y="108" textAnchor="middle" fontSize="11.5" fill="var(--text-secondary)">
        of symbols
      </text>
      <rect x="44" y="124" width="116" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="102" y="147" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        {'{ 0, 1 }'}
      </text>

      {/* Arrow 1 */}
      <line x1="188" y1="107" x2="225" y2="107" stroke="var(--text-muted)" strokeWidth="2" />
      <polygon points="225,102 235,107 225,112" fill="var(--text-muted)" />

      {/* Sigma* box */}
      <rect x="240" y="20" width="250" height="174" rx="10" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.8" />
      <text x="365" y="50" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--purple)">
        All Finite Strings Σ*
      </text>
      <text x="365" y="72" textAnchor="middle" fontSize="11" fill="var(--text-secondary)">
        Countably infinite Kleene closure
      </text>
      <text x="365" y="100" textAnchor="middle" fontSize="12" fontFamily="var(--font-mono)" fill="var(--text)">
        ε, 0, 1, 00, 01, 10, 11,
      </text>
      <text x="365" y="122" textAnchor="middle" fontSize="12" fontFamily="var(--font-mono)" fill="var(--text)">
        000, 001, 010, 011, …
      </text>
      <rect x="275" y="140" width="180" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="365" y="163" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--purple)">
        |ε| = 0 (empty string)
      </text>

      {/* Arrow 2 */}
      <line x1="493" y1="107" x2="530" y2="107" stroke="var(--text-muted)" strokeWidth="2" />
      <polygon points="530,102 540,107 530,112" fill="var(--text-muted)" />

      {/* Language box */}
      <rect x="545" y="34" width="215" height="146" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.8" />
      <text x="652" y="64" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ok)">
        Language L ⊆ Σ*
      </text>
      <text x="652" y="88" textAnchor="middle" fontSize="11.5" fill="var(--text-secondary)">
        Any subset of strings
      </text>
      <text x="652" y="112" textAnchor="middle" fontSize="11" fill="var(--text-muted)">
        Example: ends with 01
      </text>
      <rect x="570" y="124" width="165" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="652" y="147" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        {'{01, 001, 101, …}'}
      </text>

      <text x="390" y="216" textAnchor="middle" fontSize="11" fill="var(--text-faint)">
        A recognizer machine answers one crisp yes/no question: &quot;Is input string w in language L?&quot;
      </text>
    </svg>
  );
}

function EndsWith01DfaSvg() {
  return (
    <svg
      viewBox="0 0 760 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Deterministic finite automaton with 3 states recognizing binary strings ending with 01"
    >
      <defs>
        <marker id="dfaArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
        <marker id="dfaAccArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Start arrow */}
      <text x="58" y="106" fontSize="11.5" fontWeight="600" fill="var(--accent)" textAnchor="middle">
        start
      </text>
      <line x1="80" y1="112" x2="132" y2="112" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#dfaAccArr)" />

      {/* Self loop q0 on 1 */}
      <path d="M 155 82 C 135 28, 205 28, 185 82" fill="none" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#dfaArr)" />
      <text x="170" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        1
      </text>

      {/* q0 -> q1 on 0 */}
      <line x1="204" y1="112" x2="334" y2="112" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#dfaAccArr)" />
      <text x="269" y="102" textAnchor="middle" fontSize="12.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        0
      </text>

      {/* Self loop q1 on 0 */}
      <path d="M 355 82 C 335 28, 405 28, 385 82" fill="none" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#dfaArr)" />
      <text x="370" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        0
      </text>

      {/* q1 -> q2 on 1 */}
      <line x1="404" y1="112" x2="534" y2="112" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#dfaArr)" />
      <text x="469" y="102" textAnchor="middle" fontSize="12.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        1
      </text>

      {/* q2 -> q1 on 0 */}
      <path d="M 552 140 Q 470 190 388 140" fill="none" stroke="var(--purple)" strokeWidth="1.8" markerEnd="url(#dfaArr)" />
      <text x="470" y="182" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        0
      </text>

      {/* q2 -> q0 on 1 */}
      <path d="M 564 146 Q 370 228 176 146" fill="none" stroke="var(--text-muted)" strokeWidth="1.7" markerEnd="url(#dfaArr)" />
      <text x="370" y="210" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        1
      </text>

      {/* Nodes */}
      <circle cx="170" cy="112" r="32" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2.2" />
      <text x="170" y="110" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        q0
      </text>
      <text x="170" y="126" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        other
      </text>

      <circle cx="370" cy="112" r="32" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="2.2" />
      <text x="370" y="110" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        q1
      </text>
      <text x="370" y="126" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        saw …0
      </text>

      <circle cx="570" cy="112" r="32" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2.2" />
      <circle cx="570" cy="112" r="26" fill="none" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="570" y="110" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        q2
      </text>
      <text x="570" y="126" textAnchor="middle" fontSize="9.5" fill="var(--ok)">
        saw …01
      </text>
    </svg>
  );
}

export const alphabetsAndDfaTopic: Topic = {
  id: 'alphabets-and-dfa',
  number: '1.1',
  title: 'Alphabets, Languages & Deterministic Finite Automata',
  summary:
    'Formalize alphabets Σ, strings Σ*, and languages L ⊆ Σ*, then build and trace exact 5-tuple Deterministic Finite Automata (DFAs) that recognize patterns in strict O(1) memory.',
  status: 'ready',
  sections: [
    {
      id: 'alphabets-strings-languages',
      number: '1.1',
      title: 'Alphabets, Strings, Languages & Finite Memory',
      depth: 'concept',
      summary: 'Ground every symbol, string operation, and decision problem from first principles before writing a single state machine.',
      terms: ['Alphabet', 'String', 'Empty string ε', 'Kleene star Σ*', 'Formal language', 'Decision problem'],
      slides: [
        {
          id: 'toc-01-motivating-problem',
          title: 'Why Model Computation as Language Membership?',
          subtitle: 'Every compiler lexer, firewall rule, and protocol parser asks one yes/no question about a string of bytes.',
          tag: 'Primer',
          fragments: 2,
          takeaway: 'Any yes/no computational problem can be rewritten as: given string w, is w ∈ L?',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-3">
                <div className="panel-box">
                  <div className="panel-box-title">Network Packet Filter</div>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    Read a stream of bits arriving at 100 Gbps. Accept only frames whose header ends with marker{' '}
                    <code className="mono">01</code> — with fixed on-chip registers and zero heap allocation.
                  </p>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">Compiler Lexer</div>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    Scan source characters one by one to classify valid identifiers like{' '}
                    <code className="mono">count_2</code> and reject malformed tokens like{' '}
                    <code className="mono">2count</code>.
                  </p>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">Protocol Validator</div>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    Ensure a TCP or TLS handshake observes the legal message sequence before forwarding payload bytes.
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Vocabulary Primer (Defined Directly On-Canvas)</div>
                  <div className="kv-list">
                    <div className="kv-row">
                      <strong className="mono">Σ (Sigma)</strong>
                      <span>Alphabet — a finite, nonempty set of atomic symbols (e.g., Σ = {'{0, 1}'} or ASCII bytes).</span>
                    </div>
                    <div className="kv-row">
                      <strong className="mono">w ∈ Σ*</strong>
                      <span>String — a finite sequence of symbols from Σ. Length |w| counts how many symbols appear.</span>
                    </div>
                    <div className="kv-row">
                      <strong className="mono">ε (epsilon)</strong>
                      <span>The unique empty string of length 0 (note: ε ≠ ∅, the empty set with zero strings!).</span>
                    </div>
                    <div className="kv-row">
                      <strong className="mono">L ⊆ Σ*</strong>
                      <span>Formal language — any set (finite or infinite) of strings over Σ representing valid &quot;YES&quot; inputs.</span>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Decision Problems Are Language Membership">
                  In Theory of Computation, we study <em>what problems different amounts of memory can solve</em>. The
                  weakest useful machine has only a <strong>finite, fixed number of states</strong> — it cannot store an
                  unbounded list or counter.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Welcome to <strong>Theory of Computation</strong>. Before we draw a single automaton, notice why
                theorists care so deeply about strings and sets. A firewall deciding whether to drop a packet, a lexer
                recognizing an integer literal, and a verifier checking if a program halts all share the same mathematical
                shape: a machine reads an input string <span className="mono">w</span> and outputs{' '}
                <strong>ACCEPT</strong> or <strong>REJECT</strong>.
              </p>
              <p>
                Watch out for one classic beginner trap right away: <strong>ε</strong> (the empty string) vs.{' '}
                <strong>∅</strong> (the empty language). The set <span className="mono">{'{ε}'}</span> contains{' '}
                <em>one</em> string of length 0, whereas <span className="mono">∅</span> contains <em>zero</em> strings.
              </p>
            </div>
          ),
        },
        {
          id: 'toc-01-alphabet-diagram',
          title: 'From Alphabet Σ to Formal Language L',
          subtitle: 'Visualize the three layers: atomic symbols, all finite strings, and the target subset we want to recognize.',
          tag: 'Visual Guide',
          takeaway: 'Σ is finite, Σ* is countably infinite, and languages L can be finite, infinite, or even uncomputable.',
          visual: <AlphabetHierarchySvg />,
          notes: (
            <div>
              <p>
                Walk left to right across the diagram:
              </p>
              <ol>
                <li>
                  Start with the finite alphabet <strong>Σ = {'{0, 1}'}</strong>. Every input symbol must come from Σ.
                </li>
                <li>
                  Apply the <strong>Kleene star</strong> (<span className="mono">Σ*</span>) to collect every finite
                  string you can concatenate using symbols from Σ, starting with the length-0 string{' '}
                  <span className="mono">ε</span>. Even though every string in <span className="mono">Σ*</span> has
                  finite length, <span className="mono">Σ*</span> itself is infinitely large.
                </li>
                <li>
                  Carve out a subset <strong>L ⊆ Σ*</strong>. Here <span className="mono">L</span> is all binary strings
                  ending in <span className="mono">01</span>. A string like <span className="mono">1001</span> belongs
                  to <span className="mono">L</span>; <span className="mono">1010</span> does not.
                </li>
              </ol>
              <p>
                Notice also how concatenation works: for strings <span className="mono">u = 01</span> and{' '}
                <span className="mono">v = 10</span>, <span className="mono">uv = 0110</span>, and{' '}
                <span className="mono">uε = εu = u</span>. Concatenation is associative but <em>not</em> commutative
                (<span className="mono">uv ≠ vu</span>).
              </p>
            </div>
          ),
        },
        {
          id: 'toc-01-hand-worked-strings',
          title: 'Worked Example: Operations on Σ = {0, 1}',
          subtitle: 'Compute lengths, powers Σᵏ, concatenation, and reversal by hand.',
          tag: 'Worked Example',
          takeaway: 'Each symbol in Σ* has finite length; Σ⁺ = Σ* \\ {ε} excludes only the empty string.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Fixed-Length Slices Σᵏ</div>
                  <MathFormula
                    display
                    tex={'\\begin{aligned} \\Sigma^0 &= \\{\\varepsilon\\} & (|\\Sigma^0| = 1) \\\\ \\Sigma^1 &= \\{0, 1\\} & (|\\Sigma^1| = 2) \\\\ \\Sigma^2 &= \\{00, 01, 10, 11\\} & (|\\Sigma^2| = 4) \\\\ \\Sigma^* &= \\bigcup_{k=0}^{\\infty} \\Sigma^k, \\quad \\Sigma^+ = \\bigcup_{k=1}^{\\infty} \\Sigma^k \\end{aligned}'}
                  />
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">String Concatenation & Language Product</div>
                  <MathFormula
                    display
                    tex={'\\begin{aligned} w &= 0101 \\implies |w| = 4, \\; w^R = 1010 \\\\ A &= \\{0, 01\\}, \\; B = \\{1, \\varepsilon\\} \\\\ A \\circ B &= \\{xy \\mid x \\in A, y \\in B\\} \\\\ &= \\{01, 0, 011\\} \\quad (|\\text{dedup}| = 3) \\end{aligned}'}
                  />
                </div>
              </div>
              <div className="lab-banner">
                <span style={{ fontSize: '0.84rem' }}>
                  <strong>Check cardinality:</strong> Notice <span className="mono">01</span> appears twice in{' '}
                  <span className="mono">A ∘ B</span> (as <span className="mono">0 + 1</span> and as{' '}
                  <span className="mono">01 + ε</span>). Because languages are <em>sets</em>, duplicates collapse, so{' '}
                  <span className="mono">|A ∘ B| = 3</span>, not 4.
                </span>
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                Walk through the two boxes line by line:
              </p>
              <ul>
                <li>
                  For any finite alphabet of size <span className="mono">|Σ|</span>, there are exactly{' '}
                  <span className="mono">|Σ|ᵏ</span> strings of length <span className="mono">k</span>. With binary bits,{' '}
                  <span className="mono">|Σ²| = 2² = 4</span>.
                </li>
                <li>
                  The superscript <span className="mono">R</span> means <strong>reversal</strong> (reading the string
                  backward): <span className="mono">(0101)^R = 1010</span>. Notice that{' '}
                  <span className="mono">(xy)^R = y^R x^R</span> — just like unwrapping nested function calls or socks
                  and shoes!
                </li>
                <li>
                  <strong>Language concatenation</strong> <span className="mono">A ∘ B</span> takes every pair{' '}
                  <span className="mono">x ∈ A</span> and <span className="mono">y ∈ B</span> and glues them together.
                  Always deduplicate the resulting set.
                </li>
              </ul>
            </div>
          ),
        },
        {
          id: 'toc-01-check-empty-string',
          title: 'Quick Check: Empty String vs. Empty Language',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Which statement about the languages L₁ = ∅ and L₂ = {ε} over Σ = {0, 1} is true?"
              options={[
                { id: 'a', label: 'L₁ and L₂ are equal because both have length zero.' },
                { id: 'b', label: 'L₁ ∘ Σ* = Σ*, while L₂ ∘ Σ* = ∅.' },
                { id: 'c', label: '|L₁| = 0 and |L₂| = 1; also L₁* = {ε} and L₂* = {ε}.' },
                { id: 'd', label: 'L₁* = ∅ because you cannot concatenate zero strings.' },
              ]}
              correctId="c"
              explanation="L₁ = ∅ contains 0 strings, while L₂ = {ε} contains 1 string (the empty string ε). Under Kleene star, any language raised to the 0th power gives {ε}, so ∅* = {ε} and {ε}* = {ε}. Also ∅ ∘ L = ∅ (annihilator), whereas {ε} ∘ L = L (identity)."
            />
          ),
          notes: (
            <p>
              Think of <span className="mono">∅</span> as numeric zero (multiplicative annihilator) and{' '}
              <span className="mono">{'{ε}'}</span> as numeric one (multiplicative identity). Even{' '}
              <span className="mono">0⁰ = 1</span> parallels <span className="mono">∅* = {'{ε}'}</span>!
            </p>
          ),
        },
      ],
    },
    {
      id: 'formal-dfa-and-trace',
      number: '1.2',
      title: 'Formal 5-Tuple DFA & Tracing Binary Strings',
      depth: 'mechanism',
      summary: 'Define the deterministic finite automaton formally, understand its transition invariant, and trace binary inputs step-by-step.',
      terms: ['DFA', '5-tuple (Q, Σ, δ, q₀, F)', 'Transition function δ', 'Extended δ̂', 'Regular language'],
      slides: [
        {
          id: 'toc-01-dfa-5tuple',
          title: 'The 5-Tuple Definition of a DFA',
          subtitle: 'Every deterministic finite automaton is completely specified by five mathematical objects.',
          tag: 'Definition',
          fragments: 1,
          takeaway: 'In a DFA, every (state, symbol) pair has EXACTLY ONE outgoing transition — no guessing, no ε-jumps.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box">
                <MathFormula display tex={'M = (Q,\\; \\Sigma,\\; \\delta,\\; q_0,\\; F)'} />
                <div className="kv-list" style={{ marginTop: '0.5rem' }}>
                  <div className="kv-row">
                    <strong className="mono">Q</strong>
                    <span>Finite set of states (your machine&apos;s entire memory!).</span>
                  </div>
                  <div className="kv-row">
                    <strong className="mono">Σ</strong>
                    <span>Finite input alphabet (e.g., {'{0, 1}'}).</span>
                  </div>
                  <div className="kv-row">
                    <strong className="mono">δ : Q × Σ → Q</strong>
                    <span>
                      <strong>Total</strong> transition function: given current state and 1 input symbol, outputs exactly 1 next state.
                    </span>
                  </div>
                  <div className="kv-row">
                    <strong className="mono">q₀ ∈ Q</strong>
                    <span>Unique start state where reading begins before the first symbol.</span>
                  </div>
                  <div className="kv-row">
                    <strong className="mono">F ⊆ Q</strong>
                    <span>Set of accepting (final) states — drawn with double circles.</span>
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">How Acceptance Is Defined (Extended Transition δ̂)</div>
                  <MathFormula
                    display
                    tex={'\\hat{\\delta}(q, \\varepsilon) = q, \\qquad \\hat{\\delta}(q, wa) = \\delta\\big(\\hat{\\delta}(q, w),\\; a\\big)'}
                  />
                  <p style={{ margin: '0.4rem 0 0', fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                    <strong>Language recognized by M:</strong>{' '}
                    <MathFormula tex={'L(M) = \\{ w \\in \\Sigma^* \\mid \\hat{\\delta}(q_0, w) \\in F \\}'} />. A language is{' '}
                    <strong>regular</strong> if <em>some</em> DFA recognizes it.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Read <span className="mono">δ : Q × Σ → Q</span> carefully. Because it is a <em>total function</em>, a
                true DFA must specify a destination for <strong>every</strong> state on <strong>every</strong> symbol in{' '}
                <span className="mono">Σ</span>. In diagrams we sometimes omit a &quot;trap/dead&quot; state for brevity,
                but mathematically it is always there.
              </p>
              <p>
                The extended transition function <span className="mono">δ̂</span> simply runs <span className="mono">δ</span>{' '}
                left-to-right across the characters of <span className="mono">w</span>. A string of length{' '}
                <span className="mono">n</span> always takes <strong>exactly n transitions</strong> — guaranteed O(n)
                time and O(1) extra memory (just one integer register holding the current state!).
              </p>
            </div>
          ),
        },
        {
          id: 'toc-01-dfa-ends01-diagram',
          title: 'Designing a DFA by Naming What Each State Remembers',
          subtitle: 'Recognize L = { w ∈ {0, 1}* | w ends with "01" } using only 3 states.',
          tag: 'Visual Guide',
          takeaway: 'Every DFA state is a crisp summary of the input suffix seen so far — nothing more.',
          visual: <EndsWith01DfaSvg />,
          notes: (
            <div>
              <p>
                How do you design a DFA from scratch? Ask: <em>&quot;What is the minimum summary of the prefix I have read
                so far that determines whether future characters can make me accept?&quot;</em>
              </p>
              <ul>
                <li>
                  <strong>q0 (other):</strong> We have not just seen a <span className="mono">0</span>, and we did not
                  just finish <span className="mono">01</span>. (Includes start state <span className="mono">ε</span>.)
                </li>
                <li>
                  <strong>q1 (saw …0):</strong> The most recent symbol was <span className="mono">0</span>. Seeing a{' '}
                  <span className="mono">1</span> next completes <span className="mono">01</span> → go to{' '}
                  <strong>q2</strong>! Seeing another <span className="mono">0</span> keeps our trailing{' '}
                  <span className="mono">0</span> fresh → self-loop on <strong>q1</strong>.
                </li>
                <li>
                  <strong>q2 (saw …01, accepting):</strong> We win if the string stops right here! If another{' '}
                  <span className="mono">0</span> arrives, the suffix is now <span className="mono">…010</span>, so we
                  drop back to <strong>q1</strong> (NOT q0, because that <span className="mono">0</span> might start a new{' '}
                  <span className="mono">01</span>!). If a <span className="mono">1</span> arrives, the suffix is{' '}
                  <span className="mono">…011</span> → reset to <strong>q0</strong>.
                </li>
              </ul>
            </div>
          ),
        },
        {
          id: 'toc-01-dfa-statetrace',
          title: 'Hand-Trace: Running Our DFA on w = "100101"',
          subtitle: 'Step through every state transition and verify the suffix invariant holds at every character.',
          tag: 'Trace',
          takeaway: 'Notice how reading "0" at q2 transitions to q1 so overlapping matches like "0101" are never missed.',
          visual: (
            <StateTrace
              title='Trace of M_ends01 on input w = "100101"'
              columns={['Register / Property', 'Current Value', 'Change']}
              steps={[
                {
                  label: 'Start',
                  summary: 'Before reading any bits, start at q0. Suffix seen so far is ε.',
                  status: 'normal',
                  state: { 'Remaining input': '100101', 'Symbol read': '—', 'Current state': 'q0', 'Accepting?': 'NO' },
                },
                {
                  label: 'Read 1',
                  summary: 'δ(q0, 1) = q0. Still waiting for a 0.',
                  status: 'normal',
                  state: { 'Remaining input': '00101', 'Symbol read': '1', 'Current state': 'q0', 'Accepting?': 'NO' },
                },
                {
                  label: 'Read 0',
                  summary: 'δ(q0, 0) = q1. Saw trailing 0!',
                  status: 'normal',
                  state: { 'Remaining input': '0101', 'Symbol read': '0', 'Current state': 'q1', 'Accepting?': 'NO' },
                },
                {
                  label: 'Read 0',
                  summary: 'δ(q1, 0) = q1. Self-loop keeps trailing 0 invariant alive.',
                  status: 'normal',
                  state: { 'Remaining input': '101', 'Symbol read': '0', 'Current state': 'q1', 'Accepting?': 'NO' },
                },
                {
                  label: 'Read 1',
                  summary: 'δ(q1, 1) = q2. Prefix "1001" ends in 01 (accepting if input stopped here).',
                  status: 'ok',
                  state: { 'Remaining input': '01', 'Symbol read': '1', 'Current state': 'q2', 'Accepting?': 'YES' },
                },
                {
                  label: 'Read 0',
                  summary: 'δ(q2, 0) = q1. Crucial! Drops to q1 because this 0 starts a fresh candidate.',
                  status: 'normal',
                  state: { 'Remaining input': '1', 'Symbol read': '0', 'Current state': 'q1', 'Accepting?': 'NO' },
                },
                {
                  label: 'Read 1 (End)',
                  summary: 'δ(q1, 1) = q2. Input exhausted in accepting state q2 → ACCEPT!',
                  status: 'ok',
                  state: { 'Remaining input': 'ε (EOF)', 'Symbol read': '1', 'Current state': 'q2', 'Accepting?': 'YES ★' },
                },
              ]}
            />
          ),
          notes: (
            <p>
              Click through steps 4, 5, and 6. Many students accidentally draw the <span className="mono">0</span> arrow
              out of <span className="mono">q2</span> going back to <span className="mono">q0</span>, which would reject{' '}
              <span className="mono">0101</span>! Because DFAs track the <em>exact prefix equivalence</em>, state{' '}
              <span className="mono">q2</span> on <span className="mono">0</span> must return to{' '}
              <span className="mono">q1</span>. (In Chapter 2, Myhill–Nerode makes this design recipe completely automatic.)
            </p>
          ),
        },
        {
          id: 'toc-01-check-dfa-complement',
          title: 'Quick Check: Complementing a DFA',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You have a complete DFA M = (Q, Σ, δ, q₀, F) recognizing L. How do you construct a DFA recognizing the complement L̄ = Σ* \\ L?"
              options={[
                { id: 'a', label: 'Reverse every transition arrow and swap q₀ with F.' },
                { id: 'b', label: 'Keep Q, Σ, δ, q₀ unchanged and replace F with Q \\ F.' },
                { id: 'c', label: 'Add a new start state with ε-transitions to every non-accepting state.' },
                { id: 'd', label: 'It cannot be done without adding nondeterminism.' },
              ]}
              correctId="b"
              explanation="Because a DFA's transition function δ is total and deterministic, every string w ∈ Σ* lands on exactly one state q. Flipping the accepting set from F to Q \\ F swaps every accept into a reject and vice versa! (Warning: this trick FAILS on NFAs!)"
            />
          ),
          notes: (
            <p>
              Remember that critical caveat for Section 1.3: flipping final states works for <strong>DFAs</strong>{' '}
              only because every input follows a <em>single unique path</em>. On an NFA, a string can simultaneously
              end in both an accepting state and a rejecting state — flipping <span className="mono">F</span> breaks the
              language!
            </p>
          ),
        },
      ],
    },
  ],
};
