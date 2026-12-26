import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MetricChart,
} from '@/primitives';
import { GrammarAutomataParseLab } from './labs/GrammarAutomataParseLab';

function DerivationVsParseTreeSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Context-Free Grammar in Backus-Naur Form deriving id + id * id via Leftmost and Rightmost derivations into the same Parse Tree"
    >
      {/* Left: BNF + Derivations */}
      <rect x="12" y="10" width="424" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="26" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Context-Free Grammar (CFG) &amp; Derivations
      </text>
      <text x="26" y="48" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Backus–Naur Form (BNF): E → E + T | T, T → T * F | F, F → id
      </text>

      <rect x="26" y="60" width="396" height="66" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="38" y="78" fontSize="10" fontWeight="700" fill="var(--text)">
        Leftmost Derivation (⇒_lm): always expand leftmost nonterminal
      </text>
      <text x="38" y="96" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        E ⇒ E + T ⇒ T + T ⇒ F + T ⇒ id + T
      </text>
      <text x="38" y="113" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--accent)">
        {'  '}⇒ id + T * F ⇒ id + F * F ⇒ id + id * F ⇒ id + id * id
      </text>

      <rect x="26" y="136" width="396" height="66" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="38" y="154" fontSize="10" fontWeight="700" fill="var(--text)">
        Rightmost Derivation (⇒_rm): always expand rightmost nonterminal
      </text>
      <text x="38" y="172" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        E ⇒ E + T ⇒ E + T * F ⇒ E + T * id ⇒ E + F * id
      </text>
      <text x="38" y="189" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--purple)">
        {'  '}⇒ E + id * id ⇒ T + id * id ⇒ F + id * id ⇒ id + id * id
      </text>

      {/* Right: Shared Parse Tree */}
      <rect x="450" y="10" width="358" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="464" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. One Unique Parse Tree (* Binds Deeper)
      </text>

      {/* Edges */}
      <line x1="629" y1="62" x2="544" y2="96" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="629" y1="62" x2="629" y2="96" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="629" y1="62" x2="714" y2="96" stroke="var(--border-strong)" strokeWidth="1.6" />

      <line x1="544" y1="118" x2="544" y2="152" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="714" y1="118" x2="664" y2="152" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="714" y1="118" x2="714" y2="152" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="714" y1="118" x2="764" y2="152" stroke="var(--border-strong)" strokeWidth="1.5" />

      {/* Tree Nodes */}
      {[
        { lbl: 'E', x: 629, y: 52, tone: 'ok' },
        { lbl: 'T', x: 544, y: 106, tone: 'accent' },
        { lbl: '+', x: 629, y: 106, tone: 'plain' },
        { lbl: 'T', x: 714, y: 106, tone: 'accent' },
        { lbl: 'id', x: 544, y: 164, tone: 'plain' },
        { lbl: 'id', x: 664, y: 164, tone: 'plain' },
        { lbl: '*', x: 714, y: 164, tone: 'purple' },
        { lbl: 'id', x: 764, y: 164, tone: 'plain' },
      ].map((n, i) => (
        <g key={`${n.lbl}-${i}`}>
          <rect
            x={n.x - 18}
            y={n.y - 12}
            width="36"
            height="24"
            rx="6"
            fill={
              n.tone === 'ok'
                ? 'var(--ok-soft)'
                : n.tone === 'accent'
                ? 'var(--accent-soft)'
                : n.tone === 'purple'
                ? 'var(--purple-soft)'
                : 'var(--bg-subtle)'
            }
            stroke={
              n.tone === 'ok'
                ? 'var(--ok)'
                : n.tone === 'accent'
                ? 'var(--accent)'
                : n.tone === 'purple'
                ? 'var(--purple)'
                : 'var(--border-strong)'
            }
            strokeWidth="1.5"
          />
          <text
            x={n.x}
            y={n.y + 4}
            textAnchor="middle"
            fontSize="10.2"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--text)"
          >
            {n.lbl}
          </text>
        </g>
      ))}

      <text x="629" y="202" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Yield = id + (id * id) · Both derivations share this tree
      </text>
    </svg>
  );
}

function DanglingElseSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Dangling-else ambiguity showing two distinct parse trees for if E1 then if E2 then S1 else S2"
    >
      {/* Left: Inner-if captures else */}
      <rect x="12" y="10" width="390" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="26" y="31" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        Tree 1 (Standard C/Rust): else Binds to Inner if E₂
      </text>

      <rect x="148" y="46" width="118" height="24" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="207" y="62" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">if E₁ then S</text>

      <line x1="207" y1="70" x2="207" y2="96" stroke="var(--ok)" strokeWidth="1.6" />

      <rect x="112" y="96" width="190" height="24" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="207" y="112" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">if E₂ then S₁ else S₂</text>

      <line x1="162" y1="120" x2="122" y2="146" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="252" y1="120" x2="292" y2="146" stroke="var(--ok)" strokeWidth="1.5" />

      <rect x="86" y="146" width="72" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="122" y="162" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">S₁</text>
      <rect x="256" y="146" width="72" height="24" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="292" y="162" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">else S₂</text>

      <text x="207" y="194" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Innermost-if rule (when E₁ false, nothing executes)
      </text>

      {/* Right: Outer-if captures else */}
      <rect x="418" y="10" width="390" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.7" />
      <text x="432" y="31" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        Tree 2 (Conflicting): else Binds to Outer if E₁
      </text>

      <rect x="524" y="46" width="178" height="24" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="613" y="62" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">if E₁ then S else S₂</text>

      <line x1="566" y1="70" x2="526" y2="96" stroke="var(--accent)" strokeWidth="1.5" />
      <line x1="660" y1="70" x2="700" y2="96" stroke="var(--danger)" strokeWidth="1.5" />

      <rect x="454" y="96" width="144" height="24" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="526" y="112" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">if E₂ then S₁</text>
      <rect x="664" y="96" width="72" height="24" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="700" y="112" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">else S₂</text>

      <line x1="526" y1="120" x2="526" y2="146" stroke="var(--border-strong)" strokeWidth="1.5" />
      <rect x="490" y="146" width="72" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="526" y="162" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">S₁</text>

      <text x="613" y="194" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Different semantics! When E₁ false, S₂ executes!
      </text>
    </svg>
  );
}

export const cfgAndPredictiveParsingTopic: Topic = {
  id: 'cfg-and-predictive-parsing',
  number: '1.2',
  title: 'Context-Free Grammars, Ambiguity & Top-Down Predictive Parsing',
  summary:
    'Formalize Context-Free Grammars (CFGs) and Backus–Naur Form (BNF), resolve operator precedence and dangling-else ambiguity, eliminate left recursion and common prefixes, compute FIRST/FOLLOW sets for LL(1) predictive tables vs. Recursive Descent, and apply linear-time RE2/Rust regex engines to defeat ReDoS in production systems.',
  status: 'ready',
  sections: [
    {
      id: 'cfg-bnf-derivations-and-ambiguity',
      number: '1.2.1',
      title: 'Context-Free Grammars, BNF, Derivations & Ambiguity',
      depth: 'mechanism',
      summary:
        'Define Context-Free Grammars (CFGs) and Backus–Naur Form (BNF), connect leftmost and rightmost derivations to parse trees, eliminate grammar ambiguity (dangling-else and arithmetic precedence), and apply left-recursion elimination and left-factoring.',
      prerequisites: ['1.1.1', '1.1.2'],
      terms: [
        'Context-Free Grammar (CFG)',
        'Backus–Naur Form (BNF)',
        'Grammar Ambiguity',
        'Dangling-Else Problem',
        'Left-Recursion Elimination',
      ],
      slides: [
        {
          id: 'cfg-bnf-and-derivations',
          title: 'Context-Free Grammars (CFG), BNF & Derivation Order',
          subtitle:
            'Formal 4-tuple G = (V, Σ, R, S), Backus–Naur Form (BNF) notation, and why leftmost and rightmost derivations correspond to one parse tree',
          tag: 'Mechanism · CFG Formalism',
          fragments: 2,
          takeaway:
            'A Context-Free Grammar (CFG) recursively defines nested tree syntax; every unambiguous string has a single parse tree with one canonical leftmost and one canonical rightmost derivation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <DerivationVsParseTreeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Formal 4-Tuple: G = (V, Σ, R, S)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <code>V</code> is finite nonterminals (variables like <code>E, T</code>),{' '}
                      <code>Σ</code> is disjoint terminals (tokens), <code>R ⊆ V × (V ∪ Σ)*</code>{' '}
                      is productions, and <code>S ∈ V</code> is the start symbol. Productions depend
                      only on the single LHS nonterminal—never its surrounding context.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. BNF vs. Extended BNF (EBNF)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Backus–Naur Form (BNF)</strong> writes productions with{' '}
                      <code>::=</code> and <code>|</code>.{' '}
                      <strong>Extended BNF (EBNF)</strong> adds regex-like operators (<code>*</code>
                      , <code>+</code>, <code>?</code>) that desugar straight back into helper
                      nonterminals—e.g. <code>A?</code> becomes <code>OptA → A | ε</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the profound connection between derivation order and parser family:
                <strong> Top-down parsers (LL)</strong> trace a{' '}
                <em>leftmost derivation</em> forward from <code>S</code> down to the tokens, whereas{' '}
                <strong>bottom-up parsers (LR)</strong> trace a <em>rightmost derivation in reverse</em>{' '}
                from the tokens up to <code>S</code>.
              </p>
              <Callout kind="invariant" title="Parse Tree vs. AST">
                A parse tree (Concrete Syntax Tree, CST) keeps every nonterminal node like{' '}
                <code>E → T → F → id</code>. An Abstract Syntax Tree (AST) collapses single-child
                chain rules and retains only semantic operators such as <code>Add(id, Mul(id, id))</code>.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Report on the Algorithmic Language ALGOL 60',
              authors: 'Backus, J. W. et al.',
              venue: 'Communications of the ACM, 3(5), pp. 299–314',
              year: 1960,
              note: 'Introduced Backus–Naur Form (BNF) to specify ALGOL syntax formally.',
            },
            {
              label: 'Compilers: Principles, Techniques, and Tools (2nd Edition)',
              authors: 'Aho, A. V., Lam, M. S., Sethi, R., & Ullman, J. D.',
              venue: 'Addison-Wesley',
              year: 2006,
              note: 'Chapter 4.2 formalizes CFGs, derivations, and parse trees.',
            },
          ],
          terms: ['Context-Free Grammar (CFG)', 'Backus–Naur Form (BNF)'],
        },
        {
          id: 'grammar-ambiguity-and-dangling-else',
          title: 'Grammar Ambiguity: Operator Precedence & the Dangling-Else Trap',
          subtitle:
            'When one string yields two semantically incompatible parse trees—and how grammar stratification resolves both arithmetic and if-then-else conflicts',
          tag: 'Mechanism → Trade-Offs',
          fragments: 2,
          takeaway:
            'A Context-Free Grammar (CFG) is ambiguous if any string has ≥ 2 distinct parse trees; compilers eliminate ambiguity by stratifying precedence tiers or separating MatchedStmt from OpenStmt.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <DanglingElseSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Arithmetic Ambiguity → Stratified Tiers</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Flat <code>E → E + E | E * E | id</code> gives <code>1 + 2 * 3</code> two
                      trees (<code>9</code> vs <code>7</code>). Stratifying into{' '}
                      <code>Expr → Expr + Term | Term</code> and{' '}
                      <code>Term → Term * Factor | Factor</code> forces <code>*</code> deeper into
                      the tree unambiguously!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Dangling-Else → MatchedStmt vs. OpenStmt
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Require every statement between <code>then</code> and <code>else</code> to be
                      a <code>MatchedStmt</code> (every inner <code>if</code> has its own{' '}
                      <code>else</code>), leaving unmatched <code>if</code>s in{' '}
                      <code>OpenStmt</code>. Or resolve imperatively: greedily attach{' '}
                      <code>else</code> to the innermost <code>if</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Ambiguity is a property of a <em>grammar</em>, not always the language—though{' '}
                <strong>inherently ambiguous</strong> Context-Free Languages (like{' '}
                <code>&#123; a^i b^j c^k | i=j or j=k &#125;</code>) exist where <em>no</em>{' '}
                unambiguous CFG exists at all. Worse yet, deciding whether an arbitrary CFG is
                ambiguous is formally <strong>undecidable</strong> (reducible to Post&apos;s
                Correspondence Problem)!
              </p>
              <Callout kind="pitfall" title="Avoid Ambiguity in Language Specs">
                Rust and Go avoid the dangling-else problem completely at the syntax level by
                requiring curly braces <code>&#123; ... &#125;</code> around every{' '}
                <code>if</code> and <code>else</code> body!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Compilers: Principles, Techniques, and Tools (2nd Edition)',
              authors: 'Aho, A. V., Lam, M. S., Sethi, R., & Ullman, J. D.',
              venue: 'Addison-Wesley',
              year: 2006,
              note: 'Section 4.3 details eliminating ambiguity and the Matched/OpenStmt grammar.',
            },
            {
              label: 'Engineering a Compiler (3rd Edition)',
              authors: 'Cooper, K. D. & Torczon, L.',
              venue: 'Morgan Kaufmann',
              year: 2022,
              note: 'Section 3.2 covers expression precedence grammars and ambiguity.',
            },
          ],
          terms: ['Grammar Ambiguity', 'Dangling-Else Problem'],
        },
        {
          id: 'left-recursion-and-left-factoring',
          title: 'Grammar Transforms: Left-Recursion Elimination & Left-Factoring',
          subtitle:
            'Converting left-recursive and shared-prefix grammars into top-down predictive form without changing the generated language',
          tag: 'Mechanism · Grammar Rewriting',
          fragments: 0,
          takeaway:
            'Immediate left recursion A → Aα | β causes infinite stack overflow in top-down descent; rewriting to A → βA′, A′ → αA′ | ε breaks the cycle, while left-factoring isolates shared prefixes.',
          visual: (
            <Derivation
              title="Top-Down Grammar Transformations: Eliminating Cycles & Shared Prefixes"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'The Top-Down Infinite-Descent Trap',
                  tex: 'E \\to E + T \\mid T \\implies \\texttt{parse\\_E()} \\text{ calls } \\texttt{parse\\_E()} \\text{ consuming } 0 \\text{ tokens!}',
                  note: 'Without consuming input first, left recursion sends a recursive-descent parser straight into a stack overflow.',
                },
                {
                  label: 'Immediate Left-Recursion Elimination',
                  tex: 'A \\to A\\alpha \\mid \\beta \\quad\\Longrightarrow\\quad A \\to \\beta A\', \\qquad A\' \\to \\alpha A\' \\mid \\varepsilon.',
                  note: 'Applying this to E → E + T | T yields E → T E′, E′ → + T E′ | ε — generating the exact same language L(E)!',
                },
                {
                  label: 'Indirect Left-Recursion Cycle Elimination',
                  tex: 'S \\to A a \\mid b,\\; A \\to S d \\mid c \\implies \\text{substitute } S \\text{ into } A:\\; A \\to A a d \\mid b d \\mid c.',
                  note: 'Order nonterminals A₁..Aₙ, substitute earlier rules into later ones to expose hidden cycles, then eliminate immediate recursion.',
                },
                {
                  label: 'Left-Factoring Common Prefixes',
                  tex: 'A \\to \\alpha\\beta_1 \\mid \\alpha\\beta_2 \\quad\\Longrightarrow\\quad A \\to \\alpha A\', \\qquad A\' \\to \\beta_1 \\mid \\beta_2.',
                  note: 'For calls vs. identifiers: Expr → id IdTail, IdTail → ( Args ) | ε defers the branch until after consuming id!',
                },
                {
                  label: 'Restoring Left-Associativity in Practice',
                  tex: '\\texttt{while peek() == "+" } \\{ \\;\\texttt{lhs = BinOp("+", lhs, parse\\_T())} \\;\\}',
                  note: 'Right-recursive E′ creates right-leaning parse trees; hand-written parsers implement E′ as a while-loop so 1 - 2 - 3 stays (1 - 2) - 3!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice step 5: textbook left-recursion elimination fixes infinite loops in top-down
                parsing, but a naive recursive implementation of <code>E′ → - T E′ | ε</code>{' '}
                would associate <code>10 - 3 - 2</code> as <code>10 - (3 - 2) = 9</code> instead of{' '}
                <code>(10 - 3) - 2 = 5</code>! Always rewrite the tail recursion into an iterative{' '}
                <code>while</code> loop (or fold an accumulator parameter downward) to preserve
                left-associativity.
              </p>
              <Callout kind="invariant" title="Left-Factoring Preserves Language Equivalence">
                Neither left-recursion elimination nor left-factoring changes the set of accepted
                strings <code>L(G)</code>. Both strictly reshape the grammar derivations so 1-token
                lookahead can commit after seeing the distinguishing suffix.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Compilers: Principles, Techniques, and Tools (2nd Edition)',
              authors: 'Aho, A. V., Lam, M. S., Sethi, R., & Ullman, J. D.',
              venue: 'Addison-Wesley',
              year: 2006,
              note: 'Algorithm 4.19 (elimination of left recursion) and Section 4.3.4 (left factoring).',
            },
          ],
          terms: ['Left-Recursion Elimination'],
        },
        {
          id: 'check-cfg-ambiguity-transforms',
          title: 'Diagnostic Check: CFG Ambiguity & Left-Recursion Removal',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.2.1',
          fragments: 0,
          takeaway:
            'Immediate left recursion A → Aα | β transforms to A → βA′, A′ → αA′ | ε; transforming a grammar preserves L(G) while preventing infinite recursive descent.',
          visual: (
            <CheckQuestion
              scenario="You are converting an expression grammar rule T → T * F | T / F | F so a top-down predictive parser can run without infinite recursion."
              prompt="Which rewritten grammar preserves the exact language L(T) while eliminating left recursion?"
              options={[
                {
                  id: 'a',
                  label: "T → F T'  and  T' → * F T' | / F T' | ε",
                  detail: 'Starts with F immediately and repeats (* F | / F) suffixes via tail nonterminal T\'.',
                },
                {
                  id: 'b',
                  label: "T → T' F  and  T' → T' * | T' / | ε",
                  detail: 'Moves operators before F to reverse the parse direction.',
                },
                {
                  id: 'c',
                  label: 'T → F * T | F / T | F (without ε)',
                  detail: 'Swapping T to the right side of * and / without introducing T\'.',
                },
                {
                  id: 'd',
                  label: "T → F T'  and  T' → * F | / F (without ε)",
                  detail: 'Omitting ε forces every term to contain at least one * or /.',
                },
              ]}
              correctId="a"
              explanation="With α₁ = '* F', α₂ = '/ F', and non-left-recursive base β = 'F', left-recursion elimination produces T → F T' and T' → * F T' | / F T' | ε. Option (b) keeps left recursion inside T', option (c) works for L(T) only if left-factored (otherwise T starts all three alternatives with F, violating 1-token top-down lookahead!), and option (d) rejects bare F."
            />
          ),
          notes: (
            <p>
              Carefully note why option (c) is a trap for top-down parsers: even though{' '}
              <code>T → F * T | F / T | F</code> eliminates left recursion, all three productions
              begin with <code>F</code>—requiring left-factoring into <code>T → F T′</code> before
              1-token lookahead can work!
            </p>
          ),
        },
      ],
    },
    {
      id: 'first-follow-ll1-and-sota-regex',
      number: '1.2.2',
      title: 'FIRST/FOLLOW, LL(1) Predictive Parsing, RE2/Rust Regex & Production Diagnostics',
      depth: 'sota',
      summary:
        'Compute FIRST and FOLLOW fixed-point sets, build LL(1) predictive parse tables versus hand-written Recursive Descent, analyze 2024–2026 linear-time regex engines (RE2 and Rust regex lazy DFA + SIMD prefilters) defeating ReDoS, and apply cache-sizing math in production WAFs and linters.',
      prerequisites: ['1.2.1'],
      terms: [
        'FIRST and FOLLOW Sets',
        'LL(1) Predictive Parsing',
        'Recursive Descent',
        'Regular Expression Denial of Service (ReDoS)',
        'Lazy DFA (RE2 / Rust regex)',
      ],
      slides: [
        {
          id: 'first-and-follow-sets',
          title: 'Worked Computation: FIRST & FOLLOW Sets',
          subtitle:
            'Fixed-point dataflow equations telling an LL(1) (Left-to-right scan, Leftmost derivation, 1-token lookahead) parser exactly which production to expand',
          tag: 'Mechanism · Formal Derivation',
          fragments: 0,
          takeaway:
            'FIRST(α) tells a top-down parser which terminals can begin α; FOLLOW(A) tells it which terminals can legally appear immediately after A when A derives ε.',
          visual: (
            <Derivation
              title="FIRST & FOLLOW Computation on Factored Expression Grammar"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Target LL(1) Grammar',
                  tex: 'E \\to T E\',\\quad E\' \\to + T E\' \\mid \\varepsilon,\\quad T \\to F T\',\\quad T\' \\to * F T\' \\mid \\varepsilon,\\quad F \\to ( E ) \\mid \\mathbf{id}',
                  note: 'Both E and T have already had left recursion removed into nullable prime rules E′ and T′.',
                },
                {
                  label: 'Compute FIRST for Terminal-Led Nonterminals',
                  tex: '\\text{FIRST}(F) = \\{ \\texttt{(},\\; \\mathbf{id} \\},\\quad \\text{FIRST}(T\') = \\{ *,\\; \\varepsilon \\},\\quad \\text{FIRST}(E\') = \\{ +,\\; \\varepsilon \\}.',
                  note: 'If X → aγ starts with terminal a, add a to FIRST(X). If X → ε exists, add ε to FIRST(X).',
                },
                {
                  label: 'Propagate FIRST Through Non-Nullable Prefixes',
                  tex: '\\text{FIRST}(T) = \\text{FIRST}(F) = \\{ \\texttt{(},\\; \\mathbf{id} \\},\\qquad \\text{FIRST}(E) = \\text{FIRST}(T) = \\{ \\texttt{(},\\; \\mathbf{id} \\}.',
                  note: 'Since ε ∉ FIRST(F) and ε ∉ FIRST(T), FIRST stops at F and T without spilling into T′ or E′.',
                },
                {
                  label: 'Seed FOLLOW(E) & Propagate Across Neighbors',
                  tex: '\\$ \\in \\text{FOLLOW}(E),\\quad F \\to ( E ) \\implies \\texttt{)} \\in \\text{FOLLOW}(E) \\implies \\text{FOLLOW}(E) = \\{ \\texttt{)},\\; \\$ \\}.',
                  note: 'Start symbol E gets end-of-input $; F → ( E ) places ")" right after E.',
                },
                {
                  label: 'Propagate Trailing-Nullable & Right-End FOLLOW Rules',
                  tex: '\\text{FOLLOW}(E\') = \\text{FOLLOW}(E) = \\{ \\texttt{)},\\; \\$ \\},\\quad \\text{FOLLOW}(T) = (\\text{FIRST}(E\') \\setminus \\{\\varepsilon\\}) \\cup \\text{FOLLOW}(E) = \\{ +,\\; \\texttt{)},\\; \\$ \\}.',
                  note: 'Similarly, FOLLOW(T′) = FOLLOW(T) = { +, ), $ } and FOLLOW(F) = { *, +, ), $ }!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how <code>FOLLOW</code> works like a miniature dataflow analysis (foreshadowing
                Chapter 4!): you iterate until no set grows. Two rules govern every propagation step:
              </p>
              <ol>
                <li>
                  For <code>A → α B β</code>: add <code>FIRST(β) \ &#123;ε&#125;</code> to{' '}
                  <code>FOLLOW(B)</code>.
                </li>
                <li>
                  If <code>B</code> is at the right end (<code>A → α B</code>) OR{' '}
                  <code>ε ∈ FIRST(β)</code>, copy all of <code>FOLLOW(A)</code> into{' '}
                  <code>FOLLOW(B)</code>!
                </li>
              </ol>
            </>
          ),
          references: [
            {
              label: 'Compilers: Principles, Techniques, and Tools (2nd Edition)',
              authors: 'Aho, A. V., Lam, M. S., Sethi, R., & Ullman, J. D.',
              venue: 'Addison-Wesley',
              year: 2006,
              note: 'Section 4.4.2 gives the fixed-point algorithms for FIRST and FOLLOW.',
            },
            {
              label: 'Engineering a Compiler (3rd Edition)',
              authors: 'Cooper, K. D. & Torczon, L.',
              venue: 'Morgan Kaufmann',
              year: 2022,
              note: 'Chapter 3.3 constructs LL(1) parse tables from FIRST/FOLLOW sets.',
            },
          ],
          terms: ['FIRST and FOLLOW Sets'],
        },
        {
          id: 'll1-table-vs-recursive-descent',
          title: 'LL(1) Predictive Table vs. Hand-Written Recursive Descent',
          subtitle:
            'Zero-backtracking O(n) predictive stack machine, the LL(1) disjointness theorem, and why production frontends prefer Recursive Descent + Pratt loops',
          tag: 'Mechanism → Trade-Offs',
          fragments: 0,
          takeaway:
            'A grammar is LL(1) iff every pair of alternatives A → α | β has disjoint lookahead director sets; production compilers keep hand-written Recursive Descent to flex to LL(k) peek and custom diagnostics.',
          visual: (
            <CodeWalkthrough
              title="LL(1) Table-Driven Stack Machine vs. Recursive Descent Loop"
              filename="ll1_and_descent.rs"
              language="rust"
              code={`// 1. Table-Driven LL(1) Predictive Loop (explicit stack)
fn parse_ll1(tokens: &[Tok], table: &Ll1Table) -> Result<(), ParseErr> {
    let mut stack = vec![Sym::Eof, Sym::NonTerm(Nt::E)];
    let mut pos = 0;
    while let Some(top) = stack.pop() {
        let look = tokens[pos];
        match top {
            Sym::Term(t) if t == look => { pos += 1; }
            Sym::NonTerm(nt) => {
                let prod = table.get(nt, look).ok_or(ParseErr)?;
                for sym in prod.rhs.iter().rev() { stack.push(*sym); }
            }
            _ => return Err(ParseErr),
        }
    }
    Ok(())
}

// 2. Hand-Written Recursive Descent (preserves left-assoc via while!)
fn parse_expr(p: &mut Parser) -> Expr {
    let mut lhs = parse_term(p);
    while p.peek() == Tok::Plus {
        p.bump();
        let rhs = parse_term(p);
        lhs = Expr::Add(Box::new(lhs), Box::new(rhs));
    }
    lhs
}`}
              steps={[
                {
                  title: 'Explicit Stack Holds Grammar Symbols',
                  tag: 'Lines 2–7',
                  lines: [2, 3, 4, 5, 6, 7],
                  explanation:
                    'The LL(1) table driver initializes the stack with [$ , Start] and matches terminals one-for-one against lookahead tokens[pos].',
                },
                {
                  title: 'Deterministic Table Dispatch (O(1) per Step)',
                  tag: 'Lines 8–12',
                  lines: [8, 9, 10, 11, 12],
                  explanation:
                    'For nonterminal nt and lookahead look, table.get(nt, look) finds the unique production and pushes RHS symbols in reverse so the leftmost symbol sits on top.',
                },
                {
                  title: 'Recursive Descent Replaces E′ with while',
                  tag: 'Lines 19–27',
                  lines: [19, 20, 21, 22, 23, 24, 25, 26, 27],
                  explanation:
                    'Hand-written Recursive Descent keeps the call stack implicit in stack frames and uses an iterative while-loop for E′—preserving left-associative ASTs and allowing rich contextual error messages.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>The LL(1) Disjointness Condition:</strong> A grammar is{' '}
                <code>LL(1)</code> iff for every nonterminal{' '}
                <code>A → α | β</code> (<code>α ≠ β</code>):
              </p>
              <ol>
                <li>
                  <code>FIRST(α) ∩ FIRST(β) = ∅</code> (never two branches starting with the same
                  token).
                </li>
                <li>
                  At most one of <code>α, β</code> can derive <code>ε</code>.
                </li>
                <li>
                  If <code>β ⇒* ε</code>, then <code>FIRST(α) ∩ FOLLOW(A) = ∅</code> (the
                  non-nullable branch cannot collide with what follows <code>A</code>).
                </li>
              </ol>
              <Callout kind="production" title="Why rustc, Clang, and Go Use Recursive Descent">
                Strict <code>LL(1)</code> rejects natural syntax like dangling-else or{' '}
                <code>ident(...)</code> vs <code>ident = ...</code> before left-factoring. A
                hand-written Recursive Descent parser can simply call <code>peek_nth(1)</code> (
                <code>LL(2)</code>) on that one statement rule and drop into a Pratt loop for
                expressions!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Engineering a Compiler (3rd Edition)',
              authors: 'Cooper, K. D. & Torczon, L.',
              venue: 'Morgan Kaufmann',
              year: 2022,
              note: 'Section 3.3 compares table-driven LL(1) parsers with hand-coded Recursive Descent.',
            },
          ],
          terms: ['LL(1) Predictive Parsing', 'Recursive Descent'],
        },
        {
          id: 'redos-vs-sota-re2-rust-regex',
          title: '2024–2026 SOTA & Staff App: RE2, Rust regex & Defeating ReDoS',
          subtitle:
            'How Google RE2 and Rust regex Bounded Lazy DFAs, Pike Virtual Machines (PikeVMs), and Single Instruction, Multiple Data (SIMD) prefilters crush Regular Expression Denial of Service (ReDoS) in Web Application Firewalls (WAFs) and linters',
          tag: 'SOTA & Staff App · Production Regex',
          fragments: 2,
          takeaway:
            'Google RE2 and Rust’s regex crate guarantee linear O(|T|) matching by combining SIMD literal prefilters with a memory-bounded Lazy DFA cache and PikeVM fallback—eliminating ReDoS outages permanently.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Matching Latency on Adversarial Input 'a'^28 + '!' Against (a+)+b"
                defaultScale="log"
                items={[
                  {
                    label: 'Backtracking Engine (PCRE / Python re)',
                    sublabel: 'Perl Compatible Regular Expressions (PCRE): O(2^n) exponential tree search',
                    value: 18_500_000,
                    displayValue: '~18.5 s (2^28 backtracks!)',
                    tone: 'danger',
                  },
                  {
                    label: 'Thompson NFA / Pike Virtual Machine (PikeVM)',
                    sublabel: 'Lockstep active-state set simulation: O(|P| · |T|) guaranteed',
                    value: 12,
                    displayValue: '~12 µs (linear O(|T|))',
                    tone: 'accent',
                  },
                  {
                    label: 'Google RE2 / Rust regex (Bounded Lazy DFA)',
                    sublabel: 'On-demand subset DFA cached in fixed RAM: 1 lookup/byte',
                    value: 0.4,
                    displayValue: '~0.4 µs (1 table load/byte)',
                    tone: 'ok',
                  },
                  {
                    label: 'Rust regex + SIMD Teddy Prefilter',
                    sublabel: 'Single Instruction, Multiple Data (SIMD) byte scan skips non-matching spans',
                    value: 0.1,
                    displayValue: '~0.1 µs (10+ GB/s scan)',
                    tone: 'teal',
                  },
                ]}
                footnote="Illustrative asymptotic scaling on 28-byte adversarial string (PCRE explodes exponentially with input length; automata engines stay flat)."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. SOTA Hybrid Pipeline (Rust regex / RE2)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Modern engines never blindly build a <code>2^n</code> DFA upfront. They run{' '}
                      <strong>SIMD literal prefilters</strong> (<code>memchr</code>/Teddy) to skip
                      non-matching text, populate DFA states <strong>lazily on demand</strong>{' '}
                      inside a capped memory budget, and fall back to <strong>PikeVM</strong> NFA
                      simulation if the cache thrashes or capture groups are requested.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Staff Sizing Math &amp; WAF/Linter Diagnostics
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>Cache sizing:</strong> 256 byte transitions × 4 B <code>u32</code>{' '}
                      state ID = <strong>1 KiB/state</strong>. A 2 MiB Lazy DFA cache holds ~2,048
                      hot states—preventing Out-Of-Memory (OOM) on <code>.*a.&#123;20&#125;</code>{' '}
                      while stopping Web Application Firewall (WAF) and log-router ReDoS CPU lockups!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Several major real-world outages (Cloudflare&apos;s July 2019 WAF outage, Stack
                Overflow&apos;s 2016 regex stall) occurred when nested quantifiers like{' '}
                <code>.*(?:.*=.*)</code> hit backtracking Perl Compatible Regular Expressions
                (PCRE) evaluators on untrusted user input, pinning 100% of CPU cores in exponential
                search.
              </p>
              <Callout kind="research" title="2024–2026 Production Regex Architecture">
                Rust&apos;s <code>regex-automata</code> crate exposes the full meta-engine explicitly:
                inspect cache hit/clear metrics via <code>regex-cli</code>, tune{' '}
                <code>hybrid::dfa::Config::cache_capacity</code>, and guarantee strict linear-time
                Service-Level Agreements (SLAs) across untrusted regexes in multi-tenant WAFs, log
                pipelines, and IDE linters.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Regular Expression Matching Can Be Simple And Fast',
              authors: 'Cox, R.',
              venue: 'swtch.com (~RE2 design series)',
              year: 2007,
              note: 'Demonstrated exponential backtracking vs. Thompson NFA and on-the-fly cached DFA.',
            },
            {
              label: 'Compilers: Principles, Techniques, and Tools (2nd Edition)',
              authors: 'Aho, A. V., Lam, M. S., Sethi, R., & Ullman, J. D.',
              venue: 'Addison-Wesley',
              year: 2006,
              note: 'Chapter 3.7 discusses lazy transition evaluation during NFA simulation.',
            },
          ],
          terms: [
            'Regular Expression Denial of Service (ReDoS)',
            'Lazy DFA (RE2 / Rust regex)',
          ],
        },
        {
          id: 'grammar-automata-parse-lab',
          title: 'Interactive Lab: Thompson NFA → Subset DFA & LL(1) Conflicts',
          subtitle:
            'Predict → Observe → Explain (POE) across Rabin–Scott determinization, 2^n state blowup, and LL(1) FIRST/FOLLOW parse table collisions',
          tag: 'Interactive Lab · POE',
          fragments: 0,
          takeaway:
            'Subset construction discovers only reachable NFA subsets (4 for (a|b)*abb vs. 2^k for .*a.{k-1}), while LL(1) table conflicts occur exactly when FIRST(α) intersects FOLLOW(A) on nullable rules.',
          visual: <GrammarAutomataParseLab />,
          notes: (
            <p>
              Start every preset at <strong>Step 0 (0. Predict)</strong> before advancing: compare
              the compact 4-state DFA of <code>(a|b)*abb</code> against the unavoidable{' '}
              <code>2^3 = 8</code> sliding-window DFA of <code>.*a..</code> (Presets 1–2), then
              trace how <code>FOLLOW</code> dispatches <code>ε</code> cleanly in expression grammars
              versus colliding at <code>M[S′, else]</code> in Dangling-Else (Presets 3–4).
            </p>
          ),
        },
        {
          id: 'check-ll1-and-redos-synthesis',
          title: 'Diagnostic Check: LL(1) Conflicts & Bounded Lazy DFA Engines',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.2.2',
          fragments: 0,
          takeaway:
            'An LL(1) conflict occurs when FIRST(α) intersects FOLLOW(A) on a nullable rule; Google RE2 / Rust regex prevent ReDoS by bounding Lazy DFA cache memory and falling back to linear-time PikeVM.',
          visual: (
            <CheckQuestion
              scenario="A multi-tenant Web Application Firewall (WAF) evaluates user-supplied filter rules. One rule uses (a+)+b, and a separate Domain-Specific Language (DSL) config parser hits an LL(1) conflict on A → b A | ε."
              prompt="Which diagnosis accurately explains BOTH the LL(1) conflict and why switching the WAF to RE2 / Rust regex prevents ReDoS without Out-Of-Memory (OOM) failure?"
              options={[
                {
                  id: 'a',
                  label: 'FIRST(b A) = {b} conflicts iff b ∈ FIRST(A); RE2 compiles every pattern into a full Hopcroft-minimized DFA upfront',
                  detail: 'Full upfront determinization guarantees constant memory for all regexes.',
                },
                {
                  id: 'b',
                  label: 'LL(1) rejects A → b A | ε because of left recursion; RE2 uses PCRE memoization to prune backtracks',
                  detail: 'Memoized backtracking reduces worst-case runtime only when NFA states stay small.',
                },
                {
                  id: 'c',
                  label: 'LL(1) collides at M[A, b] whenever b ∈ FOLLOW(A) (since FIRST(b A) ∩ FOLLOW(A) ≠ ∅); RE2/Rust regex bound Lazy DFA cache bytes and fall back to O(|P|·|T|) PikeVM on thrash',
                  detail: 'Disjointness fails if "b" can both start and follow A, while bounded Lazy DFA + PikeVM guarantees O(|T|) time and capped RAM.',
                },
                {
                  id: 'd',
                  label: 'A → b A | ε is always LL(1) because ε never creates a conflict; Rust regex uses SIMD to speed up backtracking',
                  detail: 'Epsilon productions only affect FOLLOW sets after parsing finishes.',
                },
              ]}
              correctId="c"
              explanation="For A → b A | ε, if terminal 'b' is ALSO in FOLLOW(A), then on lookahead 'b' the parser cannot tell whether to expand A → b A or finish A → ε, causing an LL(1) collision at M[A, b]. In regex matching, RE2 and Rust regex avoid exponential PCRE backtracking by simulating NFA states lazily in a fixed-size DFA cache and falling back to linear-time PikeVM if an adversarial .*a.{k} pattern fills the cache."
            />
          ),
          notes: (
            <p>
              You now hold the complete formal toolkit behind modern compiler frontends and
              production pattern engines—ready to dive into{' '}
              <strong>Chapter 2: Zero-Copy Lexing, Pratt/LR Parsing, and Typed AST Lowering</strong>!
            </p>
          ),
        },
      ],
    },
  ],
};
