import type { Topic } from '@/types/content';
import { CheckQuestion, CodeWalkthrough, Fragment, MathFormula } from '@/primitives';

function AmbiguousParseTreesSvg() {
  return (
    <svg
      viewBox="0 0 760 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Two distinct parse trees for 1 + 2 times 3 illustrating grammar ambiguity"
    >
      {/* Left tree: (1 + 2) * 3 = 9 */}
      <rect x="18" y="14" width="348" height="192" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="192" y="38" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--danger)">
        Tree A: (1 + 2) × 3 = 9 (wrong precedence!)
      </text>
      <line x1="192" y1="68" x2="122" y2="112" stroke="var(--text-muted)" strokeWidth="1.6" />
      <line x1="192" y1="68" x2="192" y2="112" stroke="var(--text-muted)" strokeWidth="1.6" />
      <line x1="192" y1="68" x2="262" y2="112" stroke="var(--text-muted)" strokeWidth="1.6" />
      <line x1="122" y1="122" x2="72" y2="168" stroke="var(--text-muted)" strokeWidth="1.6" />
      <line x1="122" y1="122" x2="122" y2="168" stroke="var(--text-muted)" strokeWidth="1.6" />
      <line x1="122" y1="122" x2="172" y2="168" stroke="var(--text-muted)" strokeWidth="1.6" />

      {[{ x: 192, y: 66, t: 'E' }, { x: 122, y: 116, t: 'E' }, { x: 192, y: 116, t: '×' }, { x: 262, y: 116, t: '3' }, { x: 72, y: 170, t: '1' }, { x: 122, y: 170, t: '+' }, { x: 172, y: 170, t: '2' }].map((n, idx) => (
        <g key={idx}>
          <circle cx={n.x} cy={n.y} r="15" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">{n.t}</text>
        </g>
      ))}

      {/* Right tree: 1 + (2 * 3) = 7 */}
      <rect x="394" y="14" width="348" height="192" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="568" y="38" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ok)">
        Tree B: 1 + (2 × 3) = 7 (desired!)
      </text>
      <line x1="568" y1="68" x2="498" y2="112" stroke="var(--text-muted)" strokeWidth="1.6" />
      <line x1="568" y1="68" x2="568" y2="112" stroke="var(--text-muted)" strokeWidth="1.6" />
      <line x1="568" y1="68" x2="638" y2="112" stroke="var(--text-muted)" strokeWidth="1.6" />
      <line x1="638" y1="122" x2="588" y2="168" stroke="var(--text-muted)" strokeWidth="1.6" />
      <line x1="638" y1="122" x2="638" y2="168" stroke="var(--text-muted)" strokeWidth="1.6" />
      <line x1="638" y1="122" x2="688" y2="168" stroke="var(--text-muted)" strokeWidth="1.6" />

      {[{ x: 568, y: 66, t: 'E' }, { x: 498, y: 116, t: '1' }, { x: 568, y: 116, t: '+' }, { x: 638, y: 116, t: 'E' }, { x: 588, y: 170, t: '2' }, { x: 638, y: 170, t: '×' }, { x: 688, y: 170, t: '3' }].map((n, idx) => (
        <g key={idx}>
          <circle cx={n.x} cy={n.y} r="15" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.6" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">{n.t}</text>
        </g>
      ))}
    </svg>
  );
}

const EARLEY_PYTHON = `def earley_parse(grammar, start, tokens):
    # chart[i] holds Earley items: (lhs, rhs, dot, origin)
    chart = [set() for _ in range(len(tokens) + 1)]
    chart[0].add(("S'", (start,), 0, 0))

    for i in range(len(tokens) + 1):
        queue = list(chart[i])
        seen = set(queue)
        while queue:
            lhs, rhs, dot, orig = queue.pop(0)
            if dot < len(rhs):
                sym = rhs[dot]
                if sym in grammar:  # 1. PREDICT: expand nonterminal
                    for prod in grammar[sym]:
                        item = (sym, prod, 0, i)
                        if item not in seen:
                            seen.add(item); chart[i].add(item); queue.append(item)
                elif i < len(tokens) and tokens[i] == sym:  # 2. SCAN
                    chart[i + 1].add((lhs, rhs, dot + 1, orig))
            else:  # 3. COMPLETE: advance parent items waiting for lhs
                for (pl, pr, pd, po) in list(chart[orig]):
                    if pd < len(pr) and pr[pd] == lhs:
                        item = (pl, pr, pd + 1, po)
                        if item not in seen:
                            seen.add(item); chart[i].add(item); queue.append(item)
    return ("S'", (start,), 1, 0) in chart[len(tokens)]`;

export const cfgsCnfAndParsingTopic: Topic = {
  id: 'cfgs-cnf-and-parsing',
  number: '3.1',
  title: 'Context-Free Grammars, CNF, CYK & Earley Parsing',
  summary:
    'Climb from flat regexes to recursive hierarchical syntax: define CFGs, spot ambiguity, convert to Chomsky Normal Form, run CYK in O(n³), and inspect Earley’s general chart parser.',
  status: 'ready',
  sections: [
    {
      id: 'cfg-parse-trees-ambiguity',
      number: '3.1',
      title: 'Context-Free Grammars, Parse Trees & Ambiguity',
      depth: 'concept',
      summary: 'Capture nested parentheses, JSON, and arithmetic expressions using recursive rewrite rules.',
      terms: ['CFG', '4-tuple (V, Σ, R, S)', 'Nonterminal', 'Derivation', 'Parse tree', 'Ambiguity'],
      slides: [
        {
          id: 'toc-03-cfg-primer',
          title: 'Why Nested Syntax Needs Context-Free Grammars',
          subtitle: 'JSON objects inside arrays inside objects defeat finite automata — recursion solves nesting naturally.',
          tag: 'Primer',
          fragments: 1,
          takeaway: 'A CFG defines languages top-down by rewriting nonterminals independently of their surrounding context.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Formal 4-Tuple Definition</div>
                <MathFormula display tex={'G = (V,\\; \\Sigma,\\; R,\\; S)'} />
                <div className="kv-list" style={{ marginTop: '0.45rem' }}>
                  <div className="kv-row">
                    <strong className="mono">V</strong>
                    <span>Finite set of <em>variables</em> (nonterminals), e.g., <span className="mono">{'{E, T, F}'}</span>.</span>
                  </div>
                  <div className="kv-row">
                    <strong className="mono">Σ</strong>
                    <span>Finite set of <em>terminals</em> (output tokens, disjoint from V), e.g., <span className="mono">{'{(, ), +, ×, 1, 2, 3}'}</span>.</span>
                  </div>
                  <div className="kv-row">
                    <strong className="mono">R</strong>
                    <span>Finite set of <em>production rules</em> of shape <span className="mono">A → α</span> where <span className="mono">A ∈ V</span> and <span className="mono">α ∈ (V ∪ Σ)*</span>.</span>
                  </div>
                  <div className="kv-row">
                    <strong className="mono">S ∈ V</strong>
                    <span>Unique start variable where every derivation begins.</span>
                  </div>
                </div>
              </div>
              <Fragment index={1}>
                <div className="lab-banner">
                  <span style={{ fontSize: '0.84rem' }}>
                    <strong>Example — Balanced Parentheses:</strong>{' '}
                    <span className="mono">S → ( S ) | S S | ε</span>. Generates <span className="mono">ε, (), (()), ()(), (()())</span>{' '}
                    — impossible for any DFA!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Why is it called <strong>context-free</strong>? Because a rule <span className="mono">A → α</span> can fire{' '}
              <em>regardless of what symbols sit to the left or right of A</em>. That locality lets us draw derivations
              as clean trees (parse trees / ASTs) instead of flat state sequences.
            </p>
          ),
        },
        {
          id: 'toc-03-ambiguity-svg',
          title: 'Grammar Ambiguity: Same String, Two Different Meanings!',
          subtitle: 'For E → E + E | E × E | 1 | 2 | 3, the string "1 + 2 × 3" has two distinct parse trees.',
          tag: 'Visual Guide',
          takeaway: 'Ambiguity is a property of a GRAMMAR, not necessarily the language — stratification (E, T, F) eliminates it here.',
          visual: <AmbiguousParseTreesSvg />,
          notes: (
            <p>
              A grammar is <strong>ambiguous</strong> if at least one string admits <em>two or more distinct parse trees</em>{' '}
              (equivalently, two distinct leftmost derivations). For arithmetic, we fix it easily by layering precedence:
              <span className="mono">E → E + T | T</span>, <span className="mono">T → T × F | F</span>,{' '}
              <span className="mono">F → (E) | num</span>. Wait: are there languages where <em>every</em> grammar is
              ambiguous? Yes! They are called <strong>inherently ambiguous CFLs</strong> (Section 3.4).
            </p>
          ),
        },
        {
          id: 'toc-03-leftmost-worked',
          title: 'Worked Example: Leftmost Derivation of "(())()"',
          subtitle: 'Always expand the leftmost remaining nonterminal to get a canonical derivation sequence.',
          tag: 'Worked Example',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">Grammar: S → SS | (S) | ε</div>
              <MathFormula
                display
                tex={'\\begin{aligned} S &\\Rightarrow \\underline{S}S \\\\ &\\Rightarrow (\\underline{S})S \\\\ &\\Rightarrow ((\\underline{S}))S \\\\ &\\Rightarrow (())\\underline{S} \\\\ &\\Rightarrow (())(\\underline{S}) \\\\ &\\Rightarrow (())() \\end{aligned}'}
              />
              <p style={{ margin: '0.45rem 0 0', fontSize: '0.83rem', color: 'var(--text-muted)' }}>
                Notice the same parse tree corresponds to one unique leftmost derivation and one unique rightmost
                derivation — ambiguity happens only when two <em>different trees</em> yield the same leaf string!
              </p>
            </div>
          ),
          notes: (
            <p>
              Notice how compiler parsers (LL = Left-to-right, Leftmost derivation; LR = Left-to-right, Rightmost
              derivation in reverse) are literally named after these canonical expansion orders! For industrial LL/LR
              table construction, jump to the companion <strong>Compilers</strong> book.
            </p>
          ),
        },
        {
          id: 'toc-03-check-cfg',
          title: 'Quick Check: Eliminating Arithmetic Ambiguity',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="In the grammar E → E + T | T,  T → T × F | F,  F → 1 | 2 | 3, how does the unique parse tree evaluate '1 + 2 × 3'?"
              options={[
                { id: 'a', label: '(1 + 2) × 3 = 9 because + appears closer to the root.' },
                { id: 'b', label: 'It cannot generate "1 + 2 × 3" without parentheses.' },
                { id: 'c', label: 'The grammar is still ambiguous because E is left-recursive.' },
                { id: 'd', label: '1 + (2 × 3) = 7 because × lives inside T, strictly deeper in the tree than +.' },
              ]}
              correctId="d"
              explanation="Because T sits beneath E, any multiplication must be grouped completely inside a T subtree before E can combine it with +. Deeper in the parse tree = higher operator precedence!"
            />
          ),
          notes: (
            <p>
              Left-recursion (<span className="mono">E → E + T</span>) does <em>not</em> cause ambiguity — it encodes
              left-associativity (<span className="mono">(1 + 2) + 3</span>)!
            </p>
          ),
        },
      ],
    },
    {
      id: 'cnf-cyk-earley',
      number: '3.2',
      title: 'Chomsky Normal Form, CYK O(n³) & Earley Parsing',
      depth: 'mechanism',
      summary: 'Normalize any CFG into binary trees, parse arbitrary CFGs in cubic DP time with CYK, and inspect Earley’s chart parser.',
      terms: ['Chomsky Normal Form', 'CNF', 'CYK algorithm', 'Earley parsing', 'Chart item'],
      slides: [
        {
          id: 'toc-03-cnf-steps',
          title: 'Chomsky Normal Form (CNF): Every Parse Tree Is Binary!',
          subtitle: 'Only two rule shapes are allowed (plus S₀ → ε if ε ∈ L).',
          tag: 'Normalization',
          takeaway: 'In CNF, deriving any length-n string takes EXACTLY 2n − 1 steps — enabling DP parsing and the CFL Pumping Lemma.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Legal CNF Production Shapes</div>
                <MathFormula display tex={'A \\to BC \\quad (B, C \\in V \\setminus \\{S_0\\}) \\qquad \\text{or} \\qquad A \\to a \\quad (a \\in \\Sigma) \\qquad (\\text{or } S_0 \\to \\varepsilon)'} />
              </div>
              <div className="lab-grid-4">
                {[
                  { t: '1. START', b: 'Add fresh S₀ → S so start never appears on any RHS.' },
                  { t: '2. DEL (ε)', b: 'Eliminate nullable rules A → ε by emitting combos with/without A.' },
                  { t: '3. UNIT', b: 'Eliminate chain rules A → B by copying B’s productions into A.' },
                  { t: '4. BIN + TERM', b: 'Wrap terminals in long rules & split k-ary rules into binary chains.' },
                ].map((step) => (
                  <div key={step.t} className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">{step.t}</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>{step.b}</p>
                  </div>
                ))}
              </div>
            </div>
          ),
          notes: (
            <p>
              Always run the cleanup steps in that exact order so one step doesn&apos;t re-introduce violations fixed by
              an earlier step! And remember the miracle property: for a string of length <span className="mono">n</span>,
              a CNF parse tree has <span className="mono">n</span> terminal-generating leaves (<span className="mono">A → a</span>)
              and <span className="mono">n − 1</span> internal binary nodes (<span className="mono">A → BC</span>), so{' '}
              <strong>exact derivation length = 2n − 1</strong>.
            </p>
          ),
        },
        {
          id: 'toc-03-cyk-recurrence',
          title: 'CYK Parsing: Bottom-Up Dynamic Programming in O(n³ · |G|)',
          subtitle: 'Fill a triangular table T[i, j] = all nonterminals that can derive substring w[i..j].',
          tag: 'Algorithm',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">DP Recurrence (Substring Span [i, j] of Length l = 1…n)</div>
                <MathFormula
                  display
                  tex={'T[i, i] = \\{\\, A \\mid (A \\to w_i) \\in R \\,\\}'}
                />
                <MathFormula
                  display
                  tex={'T[i, j] = \\bigcup_{k = i}^{j - 1} \\{\\, A \\mid (A \\to BC) \\in R,\\; B \\in T[i, k],\\; C \\in T[k+1, j] \\,\\}'}
                />
              </div>
              <div className="lab-banner">
                <span style={{ fontSize: '0.84rem' }}>
                  <strong>Accept iff S ∈ T[0, n − 1].</strong> Storing backpointers <span className="mono">(k, B, C)</span>{' '}
                  lets you extract a full parse tree (or count ALL ambiguous parses!) directly from the filled table.
                </span>
              </div>
            </div>
          ),
          notes: (
            <p>
              Count the nested loops: substring length <span className="mono">l</span> (<span className="mono">n</span>),
              start index <span className="mono">i</span> (<span className="mono">n</span>), split point{' '}
              <span className="mono">k</span> (<span className="mono">n</span>), grammar rules (<span className="mono">|G|</span>).
              Total worst-case time: <strong>O(n³ · |G|)</strong>, space: <strong>O(n² · |V|)</strong>. (Valiant 1975
              showed CNF parsing reduces to fast Boolean matrix multiplication in{' '}
              <span className="mono">O(n^ω)</span>, though CYK dominates in practice for small grammars.)
            </p>
          ),
        },
        {
          id: 'toc-03-earley-code',
          title: 'Earley’s Chart Parser: No CNF Needed & Adaptive Speed!',
          subtitle: 'Runs on ANY CFG directly — O(n³) general, O(n²) unambiguous, O(n) on almost all LR grammars.',
          tag: 'Code',
          visual: (
            <CodeWalkthrough
              title="Earley Recognizer (Python)"
              filename="earley.py"
              language="python"
              code={EARLEY_PYTHON}
              steps={[
                {
                  title: 'Seed chart[0] with dotted item',
                  lines: [2, 3, 4],
                  tag: 'INIT',
                  explanation:
                    'An item (A → α • β, origin) means: "We started matching A at token index origin, already matched α, and still expect β."',
                },
                {
                  title: 'PREDICT: expand expected nonterminal',
                  lines: [13, 14, 15, 16, 17],
                  tag: 'TOP-DOWN',
                  explanation:
                    'When the dot sits before a nonterminal sym, seed all of sym’s rules starting at the current position i.',
                },
                {
                  title: 'SCAN: consume matching terminal token',
                  lines: [18, 19],
                  tag: 'SHIFT',
                  explanation:
                    'When the dot sits before terminal tokens[i], advance the dot by 1 and deposit the item into chart[i + 1].',
                },
                {
                  title: 'COMPLETE: bubble finished rule upward',
                  lines: [20, 21, 22, 23, 24, 25],
                  tag: 'REDUCE',
                  explanation:
                    'When the dot reaches the end, jump back to chart[origin] and advance every parent item waiting for lhs!',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Earley&apos;s algorithm (1970) is the Swiss Army knife of parsing: it handles left recursion, right
              recursion, <span className="mono">ε</span>-rules, and full ambiguity with <strong>zero grammar conversion</strong>.
              Its chart acts as a memoized dynamic program so identical partial parses are never recomputed.
            </p>
          ),
        },
        {
          id: 'toc-03-check-cyk',
          title: 'Quick Check: CNF Parse Tree Size & CYK Complexity',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="How many total production applications (derivation steps) are needed to derive a string of length n = 10 from any grammar in Chomsky Normal Form?"
              options={[
                { id: 'a', label: '19 steps (2n − 1)' },
                { id: 'b', label: '10 steps' },
                { id: 'c', label: '20 steps (2n)' },
                { id: 'd', label: 'Depends on the grammar — could be exponential.' },
              ]}
              correctId="a"
              explanation="Every rule A → BC increases the total symbol count by +1 (starting from 1 start symbol S, it takes n − 1 binary splits to reach n nonterminals). Then n rules of the form A → a convert each nonterminal to a terminal. Total: (n − 1) + n = 2n − 1 = 19 steps!"
            />
          ),
          notes: (
            <p>
              Remember that <span className="mono">2n − 1</span> exact step count — it also makes checking whether a
              string belongs to a CNF grammar trivially <em>decidable</em> (unlike arbitrary unrestricted grammars!).
            </p>
          ),
        },
      ],
    },
  ],
};
