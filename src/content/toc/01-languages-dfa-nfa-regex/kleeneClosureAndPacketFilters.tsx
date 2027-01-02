import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, MathFormula } from '@/primitives';

function ThompsonGadgetsSvg() {
  return (
    <svg
      viewBox="0 0 780 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Thompson construction NFA gadgets for concatenation, union, and Kleene star"
    >
      <defs>
        <marker id="thArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      {/* Concatenation */}
      <rect x="14" y="16" width="234" height="178" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="131" y="40" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent)">
        Concatenation: R₁ R₂
      </text>
      <circle cx="48" cy="108" r="14" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <rect x="66" y="88" width="44" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="88" y="112" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">R₁</text>
      <line x1="112" y1="108" x2="146" y2="108" stroke="var(--purple)" strokeWidth="1.8" strokeDasharray="4 2" markerEnd="url(#thArr)" />
      <text x="129" y="100" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">ε</text>
      <rect x="150" y="88" width="44" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="172" y="112" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">R₂</text>
      <circle cx="214" cy="108" r="14" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <circle cx="214" cy="108" r="10" fill="none" stroke="var(--ok)" strokeWidth="1.3" />
      <text x="131" y="170" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        1 accept → 1 start via ε
      </text>

      {/* Union */}
      <rect x="272" y="16" width="236" height="178" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="390" y="40" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--purple)">
        Union: R₁ | R₂
      </text>
      <circle cx="308" cy="108" r="13" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <rect x="360" y="58" width="60" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="390" y="81" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">R₁</text>
      <rect x="360" y="122" width="60" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="390" y="145" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">R₂</text>
      <circle cx="472" cy="108" r="13" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <circle cx="472" cy="108" r="9" fill="none" stroke="var(--ok)" strokeWidth="1.3" />
      <line x1="320" y1="100" x2="356" y2="76" stroke="var(--purple)" strokeWidth="1.6" strokeDasharray="4 2" markerEnd="url(#thArr)" />
      <line x1="320" y1="116" x2="356" y2="140" stroke="var(--purple)" strokeWidth="1.6" strokeDasharray="4 2" markerEnd="url(#thArr)" />
      <line x1="422" y1="76" x2="458" y2="100" stroke="var(--purple)" strokeWidth="1.6" strokeDasharray="4 2" markerEnd="url(#thArr)" />
      <line x1="422" y1="140" x2="458" y2="116" stroke="var(--purple)" strokeWidth="1.6" strokeDasharray="4 2" markerEnd="url(#thArr)" />
      <text x="334" y="81" fontSize="10.5" fill="var(--purple)">ε</text>
      <text x="334" y="142" fontSize="10.5" fill="var(--purple)">ε</text>
      <text x="390" y="178" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Adds 2 states, 4 ε-edges
      </text>

      {/* Kleene Star */}
      <rect x="532" y="16" width="234" height="178" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="649" y="40" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--teal)">
        Kleene Star: R*
      </text>
      <circle cx="566" cy="108" r="13" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <rect x="617" y="88" width="64" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--teal-border)" />
      <text x="649" y="112" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">R</text>
      <circle cx="732" cy="108" r="13" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <circle cx="732" cy="108" r="9" fill="none" stroke="var(--ok)" strokeWidth="1.3" />
      <line x1="580" y1="108" x2="613" y2="108" stroke="var(--purple)" strokeWidth="1.6" strokeDasharray="4 2" markerEnd="url(#thArr)" />
      <line x1="682" y1="108" x2="716" y2="108" stroke="var(--purple)" strokeWidth="1.6" strokeDasharray="4 2" markerEnd="url(#thArr)" />
      {/* Loop back */}
      <path d="M 672 86 Q 649 52 626 86" fill="none" stroke="var(--teal)" strokeWidth="1.6" strokeDasharray="4 2" markerEnd="url(#thArr)" />
      <text x="649" y="61" textAnchor="middle" fontSize="10.5" fill="var(--teal)">ε (repeat)</text>
      {/* Bypass */}
      <path d="M 572 122 Q 649 162 726 122" fill="none" stroke="var(--purple)" strokeWidth="1.6" strokeDasharray="4 2" markerEnd="url(#thArr)" />
      <text x="649" y="158" textAnchor="middle" fontSize="10.5" fill="var(--purple)">ε (skip = 0×)</text>
      <text x="649" y="178" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Linear total: ≤ 2·|R| states
      </text>
    </svg>
  );
}

const PACKET_FILTER_CODE = `// Table-driven DFA scanner (O(1) memory, zero backtracking)
const uint8_t TRANS[3][2] = {
    /* state 0 (other)   */ { 1, 0 }, // on 0 -> 1, on 1 -> 0
    /* state 1 (saw ..0) */ { 1, 2 }, // on 0 -> 1, on 1 -> 2
    /* state 2 (..01 OK) */ { 1, 0 }, // on 0 -> 1, on 1 -> 0
};

bool matches_ends_01(const uint8_t *bits, size_t n) {
    uint8_t state = 0;
    for (size_t i = 0; i < n; i++) {
        uint8_t sym = bits[i] & 1;   // alphabet {0, 1}
        state = TRANS[state][sym];   // single table lookup
    }
    return state == 2;               // F = {2}
}`;

export const kleeneClosureAndPacketFiltersTopic: Topic = {
  id: 'kleene-closure-and-packet-filters',
  number: '1.3',
  title: 'Kleene Equivalence, Closure Properties & Production DFAs',
  summary:
    'Close the triangle DFA ≡ NFA ≡ Regex via Thompson construction and GNFA state elimination, master regular closure properties, and inspect a real table-driven C packet filter.',
  status: 'ready',
  sections: [
    {
      id: 'kleene-equivalence-regex',
      number: '1.5',
      title: 'Regular Expressions, Thompson Construction & Kleene’s Theorem',
      depth: 'mechanism',
      summary: 'Prove that regular expressions describe the exact same class of languages as DFAs and NFAs.',
      terms: ['Regular expression', 'Thompson construction', 'GNFA', 'State elimination', "Kleene's theorem"],
      slides: [
        {
          id: 'toc-01-regex-def',
          title: 'Formal Regular Expressions (Only 6 Inductive Rules)',
          subtitle: 'Every pure regex — without backreferences — builds languages from atoms and three operators.',
          tag: 'Primer',
          takeaway: 'Pure regexes are strictly equivalent to DFAs; PCRE backreferences like \\1 break regularity (Chapter 3!).',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">Inductive Definition Over Alphabet Σ</div>
              <div className="kv-list">
                <div className="kv-row">
                  <strong className="mono">a ∈ Σ</strong>
                  <span>Base atom: denotes singleton language {'{a}'}.</span>
                </div>
                <div className="kv-row">
                  <strong className="mono">ε</strong>
                  <span>Base atom: denotes {'{ε}'} (length-0 string).</span>
                </div>
                <div className="kv-row">
                  <strong className="mono">∅</strong>
                  <span>Base atom: denotes empty language {'{}'} (0 strings).</span>
                </div>
                <div className="kv-row">
                  <strong className="mono">R₁ ∪ R₂ (or R₁|R₂)</strong>
                  <span>Union: strings in L(R₁) OR L(R₂).</span>
                </div>
                <div className="kv-row">
                  <strong className="mono">R₁ ∘ R₂ (or R₁R₂)</strong>
                  <span>Concatenation: string x from R₁ followed by y from R₂.</span>
                </div>
                <div className="kv-row">
                  <strong className="mono">R*</strong>
                  <span>Kleene star: zero or more concatenated copies of R. Precedence: * &gt; concat &gt; |.</span>
                </div>
              </div>
              <div style={{ marginTop: '0.65rem', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                Shorthands like <span className="mono">R+</span> (= <span className="mono">RR*</span>),{' '}
                <span className="mono">R?</span> (= <span className="mono">R | ε</span>), and{' '}
                <span className="mono">[a-z]</span> (= <span className="mono">a|b|…|z</span>) are pure syntactic sugar.
              </div>
            </div>
          ),
          notes: (
            <p>
              Real-world regex libraries add features like lookaheads and backreferences (<span className="mono">(\w+)\1</span>).
              Keep the boundary crystal clear: <strong>formal regular expressions</strong> use only union, concatenation,
              and Kleene star, so they compile into fast finite automata. Backreferences push you out of regular
              languages entirely — even beyond context-free grammars! We will inspect those traps in Chapter 3.
            </p>
          ),
        },
        {
          id: 'toc-01-thompson-svg',
          title: 'Thompson Construction: Regex → Linear-Size ε-NFA',
          subtitle: 'Every operator composes two single-start, single-accept boxes with a constant number of ε-edges.',
          tag: 'Visual Guide',
          takeaway: 'Thompson builds an NFA with O(|R|) states and ≤ 2 outgoing edges per state — enabling guaranteed O(n·|R|) matching.',
          visual: <ThompsonGadgetsSvg />,
          notes: (
            <p>
              Ken Thompson patented this algorithm in 1968 for <span className="mono">grep</span> /{' '}
              <span className="mono">ed</span>. Notice the structural invariant: every sub-machine has{' '}
              <strong>exactly one start state and one accept state</strong>, and every edge is either a single character
              or <span className="mono">ε</span>. Because each AST node adds at most 2 states and 4 edges, the resulting
              NFA size is strictly linear in regex length <span className="mono">|R|</span>.
            </p>
          ),
        },
        {
          id: 'toc-01-gnfa-elimination',
          title: 'Closing the Triangle: DFA → Regex via GNFA State Elimination',
          subtitle: 'Rip out intermediate states one by one, merging bypassed paths with the Kleene formula.',
          tag: 'Worked Example',
          fragments: 1,
          takeaway: 'The elimination rule R_new = R₄ ∪ (R₁ · R₂* · R₃) preserves every path through rip state q_rip.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">State-Ripping Update Rule (Removing State q_rip)</div>
                <MathFormula
                  display
                  tex={'R\'(q_i, q_j) = R(q_i, q_j) \\;\\cup\\; \\Big( R(q_i, q_{\\text{rip}}) \\cdot R(q_{\\text{rip}}, q_{\\text{rip}})^* \\cdot R(q_{\\text{rip}}, q_j) \\Big)'}
                />
                <p style={{ margin: '0.4rem 0 0', fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                  Add a fresh start <span className="mono">q_s</span> (ε to old start) and fresh accept{' '}
                  <span className="mono">q_a</span> (ε from every old accept). Rip every original state until only{' '}
                  <span className="mono">q_s → q_a</span> remains.
                </p>
              </div>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Worked Example: Converting 2-State &quot;Even 0s&quot; DFA to Regex</div>
                  <div className="kv-list">
                    <div className="kv-row">
                      <span>States</span>
                      <span className="mono">q0 (even, start &amp; accept), q1 (odd). 1 loops, 0 swaps.</span>
                    </div>
                    <div className="kv-row">
                      <span>Rip q1 first</span>
                      <span className="mono">q0 self-loop becomes 1 | 0 1* 0</span>
                    </div>
                    <div className="kv-row">
                      <span>Rip q0 next</span>
                      <span className="mono">q_s → q_a edge = (1 | 0 1* 0)*</span>
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Together, the three conversions form the golden triangle of regular languages:{' '}
              <strong>Regex → ε-NFA</strong> (Thompson), <strong>ε-NFA → DFA</strong> (Rabin–Scott), and{' '}
              <strong>DFA → Regex</strong> (GNFA elimination). That proves all three formalisms recognize the{' '}
              <em>exact same set</em> of regular languages.
            </p>
          ),
        },
        {
          id: 'toc-01-check-kleene',
          title: 'Quick Check: Equivalent Regex for Even Number of 0s',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Which regular expression accepts the exact same language as the 2-state DFA for 'even number of 0s' over Σ = {0, 1}?"
              options={[
                { id: 'a', label: '(1* 0 1* 0)* 1*' },
                { id: 'b', label: '(00 | 1)*' },
                { id: 'c', label: '1* (00)* 1*' },
                { id: 'd', label: '(0 | 11)*' },
              ]}
              correctId="a"
              explanation="Every pair of 0s may have arbitrary 1s before, between, and after them: (1*01*0)*1*. Option (b) rejects '010' (even zeros!), option (c) rejects '0101010', and option (d) rejects '1'."
            />
          ),
          notes: (
            <p>
              Notice <span className="mono">(1 | 01*0)*</span> from our GNFA derivation and{' '}
              <span className="mono">(1*01*0)*1*</span> are mathematically identical languages — a single regular
              language has infinitely many regex spellings, even though it has only one <em>unique minimal DFA</em>{' '}
              (Chapter 2!).
            </p>
          ),
        },
      ],
    },
    {
      id: 'closure-and-production-dfas',
      number: '1.6',
      title: 'Closure Properties, Lexers & Packet-Filter DFAs',
      depth: 'internals',
      summary: 'Combine regular languages via product construction, inspect a table-driven C DFA, and see where compilers and networking diverge.',
      terms: ['Product construction', 'Closure properties', 'Table-driven DFA', 'Longest-match lexing', 'eBPF / Hyperscan'],
      slides: [
        {
          id: 'toc-01-closure-table',
          title: 'Closure Properties of Regular Languages',
          subtitle: 'If L₁ and L₂ are regular, combining them with Boolean or string operators stays regular.',
          tag: 'Reference',
          takeaway: 'Product construction runs two DFAs in parallel on Q₁ × Q₂ in O(|Q₁|·|Q₂|) states.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <table className="state-trace-table">
                <thead>
                  <tr>
                    <th>Operation</th>
                    <th>Construction</th>
                    <th>State Complexity</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="mono">L₁ ∪ L₂ (Union)</td>
                    <td>Product DFA Q₁ × Q₂, accept if q₁ ∈ F₁ <strong>OR</strong> q₂ ∈ F₂</td>
                    <td className="mono">≤ n₁ · n₂ (tight)</td>
                  </tr>
                  <tr>
                    <td className="mono">L₁ ∩ L₂ (Intersection)</td>
                    <td>Product DFA Q₁ × Q₂, accept if q₁ ∈ F₁ <strong>AND</strong> q₂ ∈ F₂</td>
                    <td className="mono">≤ n₁ · n₂ (tight)</td>
                  </tr>
                  <tr>
                    <td className="mono">L̄ = Σ* \\ L (Complement)</td>
                    <td>Complete DFA: flip F → Q \\ F</td>
                    <td className="mono">n (no blowup)</td>
                  </tr>
                  <tr>
                    <td className="mono">L₁ ∘ L₂ (Concatenation)</td>
                    <td>ε-edges from F₁ to q₀₂, then determinize</td>
                    <td className="mono">≤ n₁·2^{'n₂'} − 2^{'n₂-1'}</td>
                  </tr>
                  <tr>
                    <td className="mono">L* (Kleene Star)</td>
                    <td>New start/accept + ε-loop from F to q₀</td>
                    <td className="mono">≤ (3/4)·2ⁿ</td>
                  </tr>
                  <tr>
                    <td className="mono">Lᴿ (Reversal)</td>
                    <td>Reverse all edges, swap start &amp; accept, determinize</td>
                    <td className="mono">≤ 2ⁿ (tight)</td>
                  </tr>
                </tbody>
              </table>
              <Callout kind="pitfall" title="Subtlety: Closure Only Holds for Finite Unions!">
                Regular languages are closed under <em>finite</em> union and intersection — NOT infinite union! Every
                single singleton <span className="mono">{'{0ⁿ1ⁿ}'}</span> is regular, yet their infinite union{' '}
                <span className="mono">⋃ₙ {'{0ⁿ1ⁿ}'}</span> is famously <strong>not regular</strong>.
              </Callout>
            </div>
          ),
          notes: (
            <p>
              <strong>Product construction</strong> is pure engineering gold. Suppose a firewall policy demands:
              &quot;header matches rule A <em>AND NOT</em> rule B&quot;. Build the DFA for A, the DFA for B, run the
              product state <span className="mono">(q_A, q_B)</span>, and accept iff{' '}
              <span className="mono">q_A ∈ F_A ∧ q_B ∉ F_B</span>. You can even check whether two regexes can{' '}
              <em>ever</em> collide by testing if <span className="mono">L(A) ∩ L(B) = ∅</span> via BFS reachability!
            </p>
          ),
        },
        {
          id: 'toc-01-code-walkthrough',
          title: 'Inside a Production Table-Driven DFA Packet Filter',
          subtitle: 'One array lookup per byte — zero heap allocation, zero recursion, zero worst-case slowdown.',
          tag: 'Code',
          visual: (
            <CodeWalkthrough
              title="Table-Driven DFA Recognizer (C)"
              filename="ends_01_dfa.c"
              language="c"
              code={PACKET_FILTER_CODE}
              steps={[
                {
                  title: 'Transition table encodes δ',
                  lines: [2, 3, 4, 5, 6],
                  tag: 'DATA',
                  explanation:
                    'Each row is a state in Q = {0,1,2}; each column is a symbol in Σ = {0,1}. At 256 byte values, a 100-state DFA fits in 25 KB (L1 data cache!).',
                },
                {
                  title: 'Start state q₀ = 0',
                  lines: [9],
                  tag: 'INIT',
                  explanation:
                    'One single byte register holds the entire computation history. Whether the packet is 64 bytes or 64 GB, memory usage stays constant O(1).',
                },
                {
                  title: 'Branchless O(n) scan loop',
                  lines: [10, 11, 12, 13],
                  tag: 'HOT LOOP',
                  explanation:
                    'Every input symbol performs exactly one indexed load. No backtracking stack, no branch misprediction from regex alternation, deterministic worst-case latency.',
                },
                {
                  title: 'Accept iff final state ∈ F',
                  lines: [14],
                  tag: 'ACCEPT',
                  explanation:
                    'Check membership in F = {2}. In lexer generators (re2c, flex), a parallel accept[] array records which token kind matched last (maximal munch).',
                },
              ]}
            />
          ),
          notes: (
            <p>
              This is why automata theory powers real high-throughput systems. From line-rate packet matchers to lexer
              tables, executing a DFA turns arbitrarily tangled Boolean pattern logic into a single cache-resident lookup
              loop. (For SIMD byte-class compression, vectorized lexing, and LR parsing, see the companion{' '}
              <strong>Compilers</strong> book!)
            </p>
          ),
        },
        {
          id: 'toc-01-sota-sibling',
          title: 'Production Automata in 2024–2026 & Sibling Boundaries',
          subtitle: 'How modern engines tame state explosion while guaranteeing linear-time throughput.',
          tag: 'Production',
          visual: (
            <div className="lab-grid-2">
              <Callout kind="production" title="Vectorscan / Hyperscan & RE2">
                Modern network IDS and log engines (Intel Vectorscan/Hyperscan, Google RE2, Rust&apos;s{' '}
                <span className="mono">regex</span> crate) combine <strong>SIMD prefix pre-filters</strong> with{' '}
                <strong>lazy cached DFAs</strong>. When a DFA hits its memory cap under adversarial patterns, RE2 falls
                back smoothly to a bit-parallel Thompson NFA — keeping worst-case time strictly{' '}
                <span className="mono">O(n·m)</span>.
              </Callout>
              <Callout kind="research" title="DFA Equivalence & Containment in Policies">
                Because regular languages are closed under intersection and complement, cloud IAM and WAF policy
                checkers decide <em>&quot;Does policy P₂ allow any path forbidden by P₁?&quot;</em> in polynomial time by
                checking <span className="mono">L(P₂) ∩ L(P₁)ᶜ = ∅</span> via product BFS.
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Take a moment to appreciate the payoff of Chapter 1: DFAs give us O(1)-memory scanning, NFAs give us
              composable pattern design, Rabin–Scott bridges the two, and closure properties turn policy auditing into a
              simple graph reachability check. Next, in <strong>Chapter 2</strong>, we discover the limits of finite
              memory (Pumping Lemma), the <em>exact</em> optimal DFA size (Myhill–Nerode + Hopcroft{' '}
              <span className="mono">O(n log n)</span>), and automata that read <em>infinite</em> streams (Büchi
              automata for LTL model checking).
            </p>
          ),
        },
        {
          id: 'toc-01-check-equivalence',
          title: 'Quick Check: Testing Equivalence of Two Regular Languages',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You have two complete DFAs M₁ and M₂ over the same alphabet Σ. How do you decide whether L(M₁) = L(M₂)?"
              options={[
                { id: 'a', label: 'Check whether M₁ and M₂ have the same number of states and edges.' },
                { id: 'b', label: 'Test all strings up to length |Σ| + 1.' },
                { id: 'c', label: 'It is undecidable by Rice’s Theorem.' },
                { id: 'd', label: 'Build the symmetric-difference product DFA (accept if q₁ ∈ F₁ XOR q₂ ∈ F₂) and check if any accepting state is reachable from (q₀₁, q₀₂).' },
              ]}
              correctId="d"
              explanation="L₁ = L₂ iff the symmetric difference (L₁ \\ L₂) ∪ (L₂ \\ L₁) is empty! Running BFS on the product DFA looking for any reachable pair where exactly one state is accepting decides equivalence in O(|Q₁|·|Q₂|·|Σ|) time — and even produces the shortest counterexample string if they differ."
            />
          ),
          notes: (
            <p>
              Notice how option (d) gives you a <strong>counterexample string</strong> for free via BFS parent pointers.
              That exact technique is used in automated grading systems and firewall rule-diff analyzers every day.
            </p>
          ),
        },
      ],
    },
  ],
};
