import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, MathFormula } from '@/primitives';

function ConstituencyAndCnfSvg() {
  return (
    <svg
      viewBox="0 0 760 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Two PP-attachment constituency parse trees for I saw the man with a telescope and Chomsky Normal Form binarization"
    >
      {/* Left tree: VP-attach */}
      <rect x="16" y="14" width="350" height="196" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="191" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Tree 1 (VP-Attachment: saw WITH telescope)
      </text>
      <text x="191" y="60" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">S</text>
      <line x1="191" y1="64" x2="88" y2="88" stroke="var(--text-muted)" />
      <line x1="191" y1="64" x2="246" y2="88" stroke="var(--text-muted)" />
      <text x="88" y="102" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">NP (I)</text>
      <text x="246" y="102" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">VP</text>
      <line x1="246" y1="106" x2="155" y2="132" stroke="var(--text-muted)" />
      <line x1="246" y1="106" x2="225" y2="132" stroke="var(--text-muted)" />
      <line x1="246" y1="106" x2="306" y2="132" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="155" y="146" textAnchor="middle" fontSize="10" fill="var(--text)">V (saw)</text>
      <text x="225" y="146" textAnchor="middle" fontSize="10" fill="var(--text)">NP (man)</text>
      <text x="306" y="146" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">PP (with...)</text>
      <text x="191" y="182" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Ternary VP → V NP PP rule: must binarize for CKY!
      </text>

      {/* Right tree: NP-attach */}
      <rect x="394" y="14" width="350" height="196" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="569" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Tree 2 (NP-Attachment: man HOLDING telescope)
      </text>
      <text x="569" y="60" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">S</text>
      <line x1="569" y1="64" x2="465" y2="88" stroke="var(--text-muted)" />
      <line x1="569" y1="64" x2="625" y2="88" stroke="var(--text-muted)" />
      <text x="465" y="102" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">NP (I)</text>
      <text x="625" y="102" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">VP</text>
      <line x1="625" y1="106" x2="555" y2="132" stroke="var(--text-muted)" />
      <line x1="625" y1="106" x2="670" y2="132" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="555" y="146" textAnchor="middle" fontSize="10" fill="var(--text)">V (saw)</text>
      <text x="670" y="146" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">NP</text>
      <line x1="670" y1="150" x2="625" y2="174" stroke="var(--ok)" />
      <line x1="670" y1="150" x2="705" y2="174" stroke="var(--ok)" />
      <text x="625" y="188" textAnchor="middle" fontSize="10" fill="var(--text)">NP (man)</text>
      <text x="705" y="188" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">PP (with...)</text>
    </svg>
  );
}

const CKY_PYTHON_CODE = `def cky_parse(words: list[str], lex: dict[str, list[str]], binary: list[tuple[str, str, str]]):
    n = len(words)
    chart = [[set() for _ in range(n + 1)] for _ in range(n)]
    for i, w in enumerate(words):
        chart[i][i + 1].update(lex.get(w, []))

    for span in range(2, n + 1):
        for i in range(0, n - span + 1):
            j = i + span
            for k in range(i + 1, j):
                left, right = chart[i][k], chart[k][j]
                for lhs, b, c in binary:
                    if b in left and c in right:
                        chart[i][j].add(lhs)
    return "S" in chart[0][n], chart`;

export const cfgAndCkyParsingTopic: Topic = {
  id: 'cfg-and-cky-parsing',
  number: '4.1',
  title: 'Constituency Grammars & CKY Chart Parsing',
  summary:
    'Model hierarchical nested phrases with Context-Free Grammars, normalize productions into Chomsky Normal Form (CNF), and parse ambiguous sentences in O(n³|G|) using CKY dynamic programming.',
  status: 'ready',
  sections: [
    {
      id: 'cfg-cnf-ambiguity',
      number: '4.1.1',
      title: 'Context-Free Grammars (CFGs), Chomsky Normal Form & Structural Ambiguity',
      depth: 'concept',
      summary:
        'Why finite-state N-grams fail on nested clauses, how CFGs generate constituency trees, and how CNF binarization enables tabular parsing.',
      terms: [
        'Context-Free Grammar (CFG)',
        'constituency tree',
        'Chomsky Normal Form (CNF)',
        'unit production',
        'Catalan ambiguity growth',
      ],
      slides: [
        {
          id: 'cfg-motivating-vocab',
          title: 'Why Flat Word Windows Cannot Parse Nested Sentences',
          subtitle: 'Center-embedding and long-distance agreement require hierarchical phrase structure.',
          tag: 'Foundation',
          fragments: 2,
          takeaway: 'CFGs represent recursive phrase nesting via rewrite rules, capturing subject–verb agreement across arbitrarily deep embedded clauses.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)' }}>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '0.2rem' }}>
                  Motivating Problem: Center-Embedding &amp; Long-Range Agreement
                </div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Consider: <em>&ldquo;The <strong>flights</strong> that the airline that the merger reshaped cancelled{' '}
                  <strong>were</strong> delayed.&rdquo;</em> The plural verb <span className="mono">were</span> agrees with{' '}
                  <span className="mono">flights</span> 11 words earlier—not the singular noun <span className="mono">merger</span>!
                  A finite-state Markov N-gram model cannot track arbitrary nesting depth; a Context-Free Grammar can.
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      CFG 4-Tuple (N, Σ, R, S)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li><strong>N (Non-terminals):</strong> Phrase categories (<span className="mono">S, NP, VP, PP, Det, N, V</span>).</li>
                      <li><strong>Σ (Terminals):</strong> Actual words in the sentence (<span className="mono">saw, man, telescope</span>).</li>
                      <li><strong>R (Productions):</strong> Rewrite rules <span className="mono">A → β</span> (<span className="mono">S → NP VP</span>).</li>
                      <li><strong>S:</strong> Designated root start symbol.</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Chomsky Normal Form (CNF)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Every CFG without ε-rules can be converted into <strong>CNF</strong>, restricting all rules to
                      strictly two shapes:
                      <br />
                      1. <strong>Binary non-terminals:</strong> <span className="mono">A → B C</span> (<span className="mono">B, C ∈ N</span>)
                      <br />
                      2. <strong>Unary lexical:</strong> <span className="mono">A → w</span> (<span className="mono">w ∈ Σ</span>)
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Why force grammars into CNF? Because in a binary tree over <span className="mono">n</span> words, every
              parent span <span className="mono">[i, j]</span> splits into exactly two contiguous child spans{' '}
              <span className="mono">[i, k]</span> and <span className="mono">[k, j]</span>—allowing a simple
              3-loop dynamic programming table (CKY)!
            </p>
          ),
        },
        {
          id: 'cfg-ambiguity-diagram',
          title: 'Constituency Ambiguity & The Catalan Explosion',
          subtitle: 'Why naive enumerative parsing blows up exponentially with sentence length.',
          tag: 'Ambiguity',
          takeaway: 'With k prepositional phrases, PP-attachment alone yields the Catalan number C_k ≈ 4^k / k^(3/2) distinct valid parse trees.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <ConstituencyAndCnfSvg />
              <div className="panel-box">
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  <strong>Combinatorial Explosion:</strong> Adding just 5 trailing prepositional phrases (
                  <em>&ldquo;I saw the man in the park on the hill with a telescope at noon in May&rdquo;</em>) generates{' '}
                  <span className="mono">C₅ = 42</span> trees; 10 PPs generates <span className="mono">16,796</span>{' '}
                  valid constituency trees! Dynamic programming avoids enumerating trees one by one by packing shared
                  subtrees inside a polynomial chart.
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Notice how the two trees share identical subtrees for <span className="mono">NP (I)</span>,{' '}
              <span className="mono">V (saw)</span>, and <span className="mono">PP (with a telescope)</span>. Chart
              parsing caches each shared constituent once per span <span className="mono">[i, j]</span>.
            </p>
          ),
        },
        {
          id: 'cnf-worked-conversion',
          title: 'Worked Example: Converting an English Grammar to CNF',
          subtitle: 'Eliminating mixed terminals, unary non-terminal chains, and length ≥ 3 rules.',
          tag: 'Worked Example',
          takeaway: 'Replace mixed terminals with dummy POS tags, collapse A -> B unit chains, and binarize right-hand sides > 2 via helper @-symbols.',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">Step-by-Step CNF Normalization</div>
              <table className="data-table" style={{ fontSize: '0.79rem', width: '100%' }}>
                <thead>
                  <tr>
                    <th>Original Rule Violation</th>
                    <th>Transformation Step</th>
                    <th>Valid CNF Rules</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="mono">PP → &ldquo;with&rdquo; NP</td>
                    <td>1. Isolate terminal inside dummy POS</td>
                    <td className="mono">PP → P NP;  P → &ldquo;with&rdquo;</td>
                  </tr>
                  <tr>
                    <td className="mono">NP → Nominal; Nominal → N</td>
                    <td>2. Collapse unit chain A → B → γ</td>
                    <td className="mono">NP → &ldquo;fish&rdquo; (or NP → Det N)</td>
                  </tr>
                  <tr>
                    <td className="mono">VP → V NP PP (len 3)</td>
                    <td>3. Binarize using helper @VP_V</td>
                    <td className="mono">VP → V @VP_V;  @VP_V → NP PP</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <p>
              In Probabilistic CFGs (PCFGs), binarizing <span className="mono">VP → V NP PP</span> (prob <span className="mono">p</span>)
              assigns probability <span className="mono">p</span> to <span className="mono">VP → V @VP_V</span> and{' '}
              <span className="mono">1.0</span> to <span className="mono">@VP_V → NP PP</span> so every full parse tree
              keeps its exact original probability!
            </p>
          ),
        },
        {
          id: 'cfg-check',
          title: 'Retrieval Check: Chomsky Normal Form Rules',
          subtitle: 'Verify which CFG productions are valid in strict CNF.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Which production rule violates Chomsky Normal Form (CNF) and must be rewritten before running CKY?"
              scenario="Every rule in CNF has the form A -> B C (two non-terminals) or A -> w (one terminal)."
              options={[
                { id: 'a', label: 'S → NP VP', detail: 'Valid binary non-terminal rule.' },
                { id: 'b', label: 'V → "eats"', detail: 'Valid single-terminal lexical rule.' },
                {
                  id: 'c',
                  label: 'NP → Det Nominal PP (and unit rule NP → ProperNoun)',
                  detail: 'Both violate CNF: RHS length 3 must be binarized and unit rules A -> B must be collapsed.',
                },
                { id: 'd', label: '@VP_V → NP PP', detail: 'Valid binarized binary rule.' },
              ]}
              correctId="c"
              explanation="CNF strictly allows binary rules of two non-terminals (A -> B C) or single-terminal rules (A -> w). Ternary rules (RHS length 3) require an intermediate helper non-terminal, and unit rules (A -> B) must be eliminated by substituting B's productions into A."
            />
          ),
          notes: (
            <p>
              Once every rule is binary or lexical, we are ready for the CKY dynamic programming chart algorithm.
            </p>
          ),
        },
      ],
    },
    {
      id: 'cky-dynamic-programming',
      number: '4.1.2',
      title: 'CKY Dynamic Programming & Probabilistic CKY (PCFG)',
      depth: 'mechanism',
      summary:
        'Bottom-up span DP in O(n³|G|), hand-worked chart filling, and PCFG Viterbi max-probability scoring.',
      terms: [
        'CKY algorithm',
        'chart parsing',
        'PCFG',
        'backpointer',
        'O(n³|G|) complexity',
      ],
      slides: [
        {
          id: 'cky-intuition',
          title: 'Bottom-Up Chart Parsing: Never Parse the Same Span Twice',
          subtitle: 'Filling the upper-triangular DP table by increasing span length ℓ = 1, 2, …, n.',
          tag: 'Algorithm',
          takeaway: 'CKY solves every shorter sub-span [i, k] and [k, j] before evaluating parent span [i, j], cutting exponential backtracking down to O(n³|G|).',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                CKY &amp; Probabilistic CKY (PCFG) Recurrence
              </div>
              <MathFormula
                display
                tex="A \in \text{chart}[i, j] \iff \exists k \in (i, j),\; (A \to B\, C) \in R:\; B \in \text{chart}[i, k] \;\land\; C \in \text{chart}[k, j]"
              />
              <MathFormula
                display
                tex="\pi[i, j, A] = \max_{\substack{A \to B\, C \in R \\ i < k < j}} \; P(A \to B\, C) \cdot \pi[i, k, B] \cdot \pi[k, j, C]"
              />
              <div style={{ fontSize: '0.77rem', color: 'var(--text-muted)' }}>
                <strong>i, j</strong> = fencepost boundaries (<span className="mono">0 ≤ i &lt; k &lt; j ≤ n</span>);{' '}
                <strong>π[i, j, A]</strong> = maximum tree probability rooted at non-terminal <span className="mono">A</span>{' '}
                spanning words <span className="mono">w_&#123;i+1&#125;…w_j</span>. Three nested loops (<span className="mono">span, i, k</span>)
                give exact <span className="mono">O(n³ · |R|)</span> runtime!
              </div>
            </div>
          ),
          notes: (
            <p>
              Think carefully about <strong>fencepost indexing</strong>: a 4-word sentence has 5 fenceposts{' '}
              <span className="mono">0 [she] 1 [eats] 2 [big] 3 [fish] 4</span>. Word 1 sits in span{' '}
              <span className="mono">[0, 1]</span>, and a split point <span className="mono">k = 2</span> divides{' '}
              <span className="mono">[0, 4]</span> cleanly into <span className="mono">[0, 2]</span> +{' '}
              <span className="mono">[2, 4]</span> with zero off-by-one bugs!
            </p>
          ),
        },
        {
          id: 'cky-worked-chart',
          title: 'Worked Example: Hand-Filling a 4×4 CKY Chart',
          subtitle: 'Tracing diagonal length 1 → length 2 → length 3 → root [0, 4] on "she eats fresh fish".',
          tag: 'Worked Example',
          takeaway: 'Every valid derivation in chart[0, n] containing S yields a complete parse tree by following stored (k, B, C) backpointers.',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">Grammar: S→NP VP, VP→V NP, NP→Adj N | &ldquo;she&rdquo; | &ldquo;fish&rdquo;, V→&ldquo;eats&rdquo;, Adj→&ldquo;fresh&rdquo;, N→&ldquo;fish&rdquo;</div>
              <table className="data-table" style={{ fontSize: '0.78rem', width: '100%', marginTop: '0.45rem' }}>
                <thead>
                  <tr>
                    <th>i \ j</th>
                    <th>j=1 (she)</th>
                    <th>j=2 (eats)</th>
                    <th>j=3 (fresh)</th>
                    <th>j=4 (fish)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="mono"><strong>i=0 (she)</strong></td>
                    <td className="mono" style={{ background: 'var(--ok-soft)' }}>NP</td>
                    <td className="mono">∅</td>
                    <td className="mono">∅</td>
                    <td className="mono" style={{ background: 'var(--accent-soft)', fontWeight: 700 }}>
                      S (via k=1: NP[0,1] VP[1,4])
                    </td>
                  </tr>
                  <tr>
                    <td className="mono"><strong>i=1 (eats)</strong></td>
                    <td>—</td>
                    <td className="mono" style={{ background: 'var(--ok-soft)' }}>V</td>
                    <td className="mono">∅</td>
                    <td className="mono" style={{ background: 'var(--ok-soft)' }}>VP (k=2: V[1,2] NP[2,4])</td>
                  </tr>
                  <tr>
                    <td className="mono"><strong>i=2 (fresh)</strong></td>
                    <td>—</td>
                    <td>—</td>
                    <td className="mono" style={{ background: 'var(--ok-soft)' }}>Adj</td>
                    <td className="mono" style={{ background: 'var(--ok-soft)' }}>NP (k=3: Adj[2,3] N[3,4])</td>
                  </tr>
                  <tr>
                    <td className="mono"><strong>i=3 (fish)</strong></td>
                    <td>—</td>
                    <td>—</td>
                    <td>—</td>
                    <td className="mono" style={{ background: 'var(--ok-soft)' }}>N, NP</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <p>
              Watch the dependency order: <span className="mono">VP[1,4]</span> could only be discovered at span length
              3 <em>after</em> <span className="mono">NP[2,4]</span> was computed at span length 2, and{' '}
              <span className="mono">S[0,4]</span> at length 4 combines <span className="mono">NP[0,1]</span> with{' '}
              <span className="mono">VP[1,4]</span>! Notice you will run an interactive 5×5 CKY chart in Lab 4 in
              Section 4.3.2.
            </p>
          ),
        },
        {
          id: 'cky-code-walkthrough',
          title: 'Code Walkthrough: Bottom-Up CKY Chart Parser',
          subtitle: 'Implementing the 3-loop span DP table cleanly in Python.',
          tag: 'Implementation',
          takeaway: 'Add log-probabilities and (k, B, C) backpointers per cell to recover the Viterbi max-probability constituency tree.',
          visual: (
            <CodeWalkthrough
              title="CNF CKY Chart Recognition"
              filename="cky_parser.py"
              language="python"
              code={CKY_PYTHON_CODE}
              steps={[
                {
                  title: 'Initialize length-1 lexical cells',
                  lines: [3, 4, 5],
                  explanation: 'Populate diagonal cells chart[i][i+1] from terminal lexicon rules A -> w_i.',
                  tag: 'Base Case',
                },
                {
                  title: 'Iterate strictly by increasing span length',
                  lines: [7, 8, 9],
                  explanation: 'Iterating span = 2..n guarantees every smaller sub-span [i, k] and [k, j] is already finalized.',
                  tag: 'DP Order',
                },
                {
                  title: 'Test split points k and binary rules',
                  lines: [10, 11, 12, 13, 14],
                  explanation: 'If B is in left cell [i, k] and C is in right cell [k, j] for rule LHS -> B C, insert LHS into [i, j].',
                  tag: 'Transition',
                },
              ]}
            />
          ),
          notes: (
            <p>
              To turn recognition into parsing, store a dictionary per cell mapping each symbol{' '}
              <span className="mono">A</span> to its best <span className="mono">(max_log_prob, k, B, C)</span> tuple,
              then recursively unwind from <span className="mono">chart[0][n][&quot;S&quot;]</span>.
            </p>
          ),
        },
        {
          id: 'pcfg-limitations',
          title: 'Why Pure PCFGs Underperform Lexicalized & Neural Parsers',
          subtitle: 'Context-free independence ignores word-to-word lexical affinity.',
          tag: 'Limitation',
          takeaway: 'Standard PCFGs treat all NPs identically regardless of head words—missing lexicalized affinities like "ate sushi with chopsticks" vs. "ate sushi with salmon".',
          visual: (
            <Callout kind="invariant" title="Lexicalization & Neural Span Scorers">
              <p style={{ margin: 0, fontSize: '0.82rem', lineHeight: 1.55 }}>
                In a pure PCFG, <span className="mono">P(VP → V NP PP)</span> vs. <span className="mono">P(NP → NP PP)</span>{' '}
                depends only on phrase labels, never on the actual words <span className="mono">chopsticks</span> vs.{' '}
                <span className="mono">salmon</span>! Modern constituency parsers (Kitaev &amp; Klein 2018 Berkeley
                Neural Parser) keep the <span className="mono">O(n³)</span> CKY chart DP, but replace static PCFG rule
                probabilities with Transformer-contextualized span scores <span className="mono">s(i, j, A)</span>!
              </p>
            </Callout>
          ),
          notes: (
            <p>
              Topic 4.2 shifts from phrase-bracket constituency trees to <strong>dependency parsing</strong>—which
              captures direct word-to-word semantic links cleanly even in free word-order languages.
            </p>
          ),
        },
      ],
    },
  ],
};
