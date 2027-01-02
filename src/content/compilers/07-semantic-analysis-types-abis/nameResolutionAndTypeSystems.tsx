import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';

function SemanticDecorationPipelineSvg() {
  return (
    <svg
      viewBox="0 0 840 242"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Semantic analysis pipeline decorating an untyped Abstract Syntax Tree into Symbol IDs and typed side tables before Intermediate Representation lowering"
    >
      <defs>
        <marker id="sem-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="sem-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="8" y="8" width="824" height="226" rx="12" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="24" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        AST Decoration Pipeline: From Raw Syntax Strings to Unambiguous Symbols &amp; Verified Types
      </text>

      {/* Box 1: Untyped AST */}
      <rect x="24" y="48" width="182" height="118" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="115" y="68" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--text)">
        1. Parser AST
      </text>
      <text x="115" y="84" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Context-free syntax only
      </text>
      <rect x="36" y="96" width="158" height="58" rx="5" fill="var(--bg-code)" stroke="var(--border)" />
      <text x="48" y="114" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        #12: Let(&quot;x&quot;, Lit(1))
      </text>
      <text x="48" y="131" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        #19: Add(Ident(&quot;x&quot;),
      </text>
      <text x="48" y="146" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        {'         '}Lit(2))
      </text>

      <line x1="206" y1="107" x2="238" y2="107" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#sem-arr)" />

      {/* Box 2: Name Resolver */}
      <rect x="242" y="48" width="184" height="118" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="334" y="68" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        2. Name Resolution
      </text>
      <text x="334" y="84" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Scope stack &amp; ribcages
      </text>
      <rect x="254" y="96" width="160" height="58" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="264" y="114" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        res[Node#12] → DefId(7)
      </text>
      <text x="264" y="131" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        res[Node#19] → DefId(7)
      </text>
      <text x="264" y="146" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        String "x" erased to ID!
      </text>

      <line x1="426" y1="107" x2="458" y2="107" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#sem-arr)" />

      {/* Box 3: Type Checker */}
      <rect x="462" y="48" width="184" height="118" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="554" y="68" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        3. Type Checker
      </text>
      <text x="554" y="84" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Judgments Γ ⊢ e : τ
      </text>
      <rect x="474" y="96" width="160" height="58" rx="5" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="484" y="114" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        ty[DefId(7)] = i64
      </text>
      <text x="484" y="131" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        ty[Node#19]  = i64
      </text>
      <text x="484" y="146" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--purple)">
        Checks Add(i64, i64) ✓
      </text>

      <line x1="646" y1="107" x2="678" y2="107" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#sem-arr-ok)" />

      {/* Box 4: Typed IR / ABI */}
      <rect x="682" y="48" width="134" height="118" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="749" y="68" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        4. Typed IR
      </text>
      <text x="749" y="84" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Layout &amp; Codegen
      </text>
      <rect x="692" y="96" width="114" height="58" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="749" y="116" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        add i64 %7, 2
      </text>
      <text x="749" y="134" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        size=8, align=8
      </text>
      <text x="749" y="148" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        reg=%rax / x0
      </text>

      {/* Bottom Invariant Strip */}
      <rect x="24" y="180" width="792" height="40" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="420" y="204" textAnchor="middle" fontSize="9.6" fontWeight="650" fill="var(--text-secondary)">
        Side-Table Design: Modern compilers (rustc HIR, Swift, Roslyn) keep immutable ASTs and emit TypeckResults maps (NodeId → DefId / Ty)
      </text>
    </svg>
  );
}

function BidirectionalFlowSvg() {
  return (
    <svg
      viewBox="0 0 840 246"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Bidirectional type checking comparing bottom-up synthesis mode with top-down checking mode on an annotated lambda expression"
    >
      <defs>
        <marker id="bi-up" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="bi-down" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="8" y="8" width="824" height="230" rx="12" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="24" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Bidirectional Type Checking: Synthesis (⇒ Bottom-Up) vs. Checking (⇐ Top-Down)
      </text>

      {/* Left: Synthesis Mode */}
      <rect x="22" y="44" width="388" height="180" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="38" y="66" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        A. Synthesis (⇒): Γ ⊢ e ⇒ τ (Bottom-Up)
      </text>
      <rect x="118" y="82" width="196" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="216" y="104" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        (x + 1) ⇒ i64
      </text>

      <line x1="142" y1="154" x2="176" y2="122" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#bi-up)" />
      <line x1="290" y1="154" x2="256" y2="122" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#bi-up)" />

      <rect x="44" y="156" width="144" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="116" y="175" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Var: x ⇒ i64
      </text>
      <text x="116" y="191" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        lookup Γ(x) = i64
      </text>

      <rect x="244" y="156" width="144" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="316" y="175" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Lit: 1 ⇒ i64
      </text>
      <text x="316" y="191" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        intrinsic literal type
      </text>

      {/* Right: Checking Mode */}
      <rect x="430" y="44" width="388" height="180" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="446" y="66" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        B. Checking (⇐): Γ ⊢ e ⇐ τ (Top-Down)
      </text>

      <rect x="466" y="82" width="316" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="624" y="104" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        let f: i64 → i64 = (|x| x + 1)
      </text>

      <line x1="624" y1="118" x2="624" y2="152" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#bi-down)" />
      <rect x="634" y="124" width="152" height="19" rx="4" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="710" y="136.5" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        pushes x : i64 into Γ!
      </text>

      <rect x="466" y="156" width="316" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="624" y="175" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Γ, x : i64 ⊢ (x + 1) ⇐ i64  ✓
      </text>
      <text x="624" y="191" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Subsumption: if e ⇒ τ′ and τ′ &lt;: τ, then e ⇐ τ
      </text>
    </svg>
  );
}

function SubtypingVarianceSvg() {
  return (
    <svg
      viewBox="0 0 840 240"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Subtyping variance diagram showing covariance on return values, contravariance on function arguments, and invariance on mutable references"
    >
      <rect x="8" y="8" width="824" height="224" rx="12" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="24" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Subtyping Variance When Dog &lt;: Animal (Every Dog Is an Animal)
      </text>

      {/* Card 1: Covariant */}
      <rect x="22" y="48" width="252" height="168" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="38" y="70" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        1. Covariant (+) — Preserves &lt;:
      </text>
      <text x="38" y="88" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        &amp;Dog &lt;: &amp;Animal
      </text>
      <text x="38" y="105" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        fn() → Dog &lt;: fn() → Animal
      </text>
      <rect x="36" y="122" width="224" height="78" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="48" y="141" fontSize="9.4" fill="var(--text-secondary)">
        Producer / Read-Only positions:
      </text>
      <text x="48" y="158" fontSize="9.4" fill="var(--text-secondary)">
        Caller expects an Animal; getting
      </text>
      <text x="48" y="174" fontSize="9.4" fill="var(--text-secondary)">
        a Dog satisfies every Animal op.
      </text>
      <text x="48" y="191" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        T &lt;: U  ⇒  F&lt;T&gt; &lt;: F&lt;U&gt;
      </text>

      {/* Card 2: Contravariant */}
      <rect x="294" y="48" width="252" height="168" rx="9" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="310" y="70" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        2. Contravariant (-) — Flips &lt;:
      </text>
      <text x="310" y="88" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        fn(Animal) &lt;: fn(Dog)
      </text>
      <text x="310" y="105" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Sink&lt;Animal&gt; &lt;: Sink&lt;Dog&gt;
      </text>
      <rect x="308" y="122" width="224" height="78" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="320" y="141" fontSize="9.4" fill="var(--text-secondary)">
        Consumer / Parameter positions:
      </text>
      <text x="320" y="158" fontSize="9.4" fill="var(--text-secondary)">
        Site passes a Dog; a callback that
      </text>
      <text x="320" y="174" fontSize="9.4" fill="var(--text-secondary)">
        handles ANY Animal is strictly safer!
      </text>
      <text x="320" y="191" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        T &lt;: U  ⇒  F&lt;U&gt; &lt;: F&lt;T&gt;
      </text>

      {/* Card 3: Invariant */}
      <rect x="566" y="48" width="252" height="168" rx="9" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="582" y="70" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        3. Invariant (=) — Exact Match
      </text>
      <text x="582" y="88" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        &amp;mut Dog  &lt;/:  &amp;mut Animal
      </text>
      <text x="582" y="105" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Cell&lt;Dog&gt; &lt;/:  Cell&lt;Animal&gt;
      </text>
      <rect x="580" y="122" width="224" height="78" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="592" y="141" fontSize="9.4" fill="var(--text-secondary)">
        Read (+) AND Write (-) positions:
      </text>
      <text x="592" y="158" fontSize="9.4" fill="var(--text-secondary)">
        Writing Cat into &amp;mut Animal alias
      </text>
      <text x="592" y="174" fontSize="9.4" fill="var(--text-secondary)">
        would corrupt the underlying Dog slot!
      </text>
      <text x="592" y="191" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        F&lt;T&gt; &lt;: F&lt;U&gt;  iff  T ≡ U
      </text>
    </svg>
  );
}

export const nameResolutionAndTypeSystemsTopic: Topic = {
  id: 'name-resolution-type-systems',
  number: '3.1',
  title: 'Name Resolution, Symbol Tables & Static Type Checking',
  summary:
    'Bridging parser syntax trees to typed Intermediate Representations (IR): lexical scope chains, ribcage symbol tables, One Definition Rule (ODR) linkage, formal typing judgments, bidirectional inference, subtyping variance, and generics compilation strategies.',
  status: 'ready',
  sections: [
    {
      id: 'sec-scope-resolution-symbol-tables',
      number: '3.1.1',
      title: 'AST Decoration: Lexical Scope Chains, Symbol Tables & Linkage',
      depth: 'concept',
      summary:
        'How compilers convert raw identifier strings into unique Symbol IDs across nested lexical scopes, shadowing, forward declarations, and cross-file One Definition Rule (ODR) linkage.',
      prerequisites: ['comp-01-frontend (Chapter 2: Lexing, Parsing & AST Lowering)'],
      terms: [
        'Symbol Table',
        'Lexical Scope & Shadowing',
        'Ribcage / Hash-Stack Table',
        'De Bruijn Index',
        'One Definition Rule (ODR)',
        'Side-Table AST Decoration',
      ],
      slides: [
        {
          id: 'why-semantic-analysis-ast-decoration',
          title: 'From Raw Syntax to Decorated AST: Why Context Matters',
          subtitle:
            'A Context-Free Grammar (CFG) cannot enforce declaration-before-use, lexical shadowing, or type compatibility — semantic analysis bridges Abstract Syntax Trees (ASTs) to Intermediate Representation (IR)',
          tag: 'Concept · Semantic Pass',
          fragments: 2,
          takeaway:
            'Semantic analysis resolves string names to unique DefIds and assigns static types in immutable side tables, turning context-free trees into verified programs ready for memory layout and IR lowering.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SemanticDecorationPipelineSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Why Context-Free Parsers Stop Short</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Checking whether <code>x</code> is in scope, whether <code>f(1, 2)</code>{' '}
                      matches <code>f</code>&apos;s arity, or whether <code>x + &quot;hi&quot;</code>{' '}
                      is legal requires <strong>non-local context</strong> across statements and
                      files—impossible in an LR(1) or LL(k) context-free grammar.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Immutable AST + Side-Table Maps
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Instead of mutating AST nodes with heap pointers (making incremental Language
                      Server Protocol (LSP) caching brittle), <code>rustc</code> and Roslyn store{' '}
                      <code>HashMap&lt;NodeId, DefId&gt;</code> and{' '}
                      <code>HashMap&lt;NodeId, Ty&gt;</code> externally.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk left-to-right across the four stages of the pipeline above to see how an
                untyped syntax tree becomes executable machine semantics:
              </p>
              <ol>
                <li>
                  <strong>1. Parser AST:</strong> The parser guarantees only that tokens obey the
                  Context-Free Grammar—it produces raw syntax nodes like{' '}
                  <code>Node#12: Let(&quot;x&quot;, Lit(1))</code> and{' '}
                  <code>Node#19: Add(Ident(&quot;x&quot;), Lit(2))</code> using plain string names.
                  It cannot know whether <code>x</code> was ever declared, whether <code>x</code>{' '}
                  is mutable, or whether <code>x</code> is an integer or a struct.
                </li>
                <li>
                  <strong>2. Name Resolution:</strong> Using lexical scope stacks and ribcages, the
                  resolver erases fragile string identifiers into canonical declaration IDs:{' '}
                  <code>res[Node#12] -&gt; DefId(7)</code> and{' '}
                  <code>res[Node#19] -&gt; DefId(7)</code>. Two distinct variables both named{' '}
                  <code>x</code> in different blocks receive completely different{' '}
                  <code>DefId</code>s.
                </li>
                <li>
                  <strong>3. Type Checker:</strong> Walking the resolved AST via typing judgments{' '}
                  <MathFormula tex="\Gamma \vdash e : \tau" />, the checker assigns static types in
                  the type map (<code>ty[DefId(7)] = i64</code>, <code>ty[Node#19] = i64</code>)
                  and verifies operator contracts such as <code>Add(i64, i64)</code>.
                </li>
                <li>
                  <strong>4. Typed IR &amp; Side Tables:</strong> Lowering reads these immutable{' '}
                  <code>NodeId -&gt; DefId / Ty</code> side tables (used by <code>rustc</code> HIR
                  and Roslyn so Language Server edits never mutate AST nodes) to emit typed
                  Intermediate Representation instructions (<code>add i64 %7, 2</code>) with exact{' '}
                  <code>sizeof=8, align=8</code> layout and register assignments.
                </li>
              </ol>
            </>
          ),
          references: [
            {
              label: 'Engineering a Compiler (3rd Edition)',
              authors: 'Cooper, K. D. & Torczon, L.',
              venue: 'Morgan Kaufmann, Ch. 4 (Context-Sensitive Analysis)',
              year: 2022,
              note: 'Covers attribute grammars, ad-hoc syntax-directed translation, and symbol table design.',
            },
          ],
          terms: ['Symbol Table', 'Side-Table AST Decoration'],
        },
        {
          id: 'ribcage-and-hash-stack-symbol-tables',
          title: 'Lexical Scope Chains: Hash-Stack & Ribcage Symbol Tables',
          subtitle:
            'Achieving O(1) identifier lookup with O(locals-in-block) rollback on scope exit, plus two-pass resolution for forward declarations and mutually recursive functions',
          tag: 'Mechanism · Scope Resolution',
          fragments: 2,
          takeaway:
            'A hash-stack symbol table gives O(1) lookup by shadowing a per-name binding stack; a two-pass resolver collects module-level items before resolving function bodies so forward calls work.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <StateTrace
                title="Hash-Stack Symbol Table Trace: Lexical Shadowing & Scope Exit"
                columns={['Identifier / Table', 'Active Binding Stack', 'Resolution Event']}
                steps={[
                  {
                    label: 'Global Pass 1',
                    summary: 'Collect all top-level items first (Pass 1) so forward declarations & mutual recursion work regardless of source order.',
                    state: {
                      'Scope Depth': '0 (module root)',
                      'Sym("x")': '[Def#1: global i64]',
                      'Sym("foo")': '[Def#2: fn(i64)->i64]',
                      'Undo Trail': '[]',
                    },
                  },
                  {
                    label: 'Enter foo(x)',
                    summary: 'Entering foo pushes a new scope marker onto the Undo Trail and shadows "x" at O(1) onto Sym("x") stack.',
                    state: {
                      'Scope Depth': '1 (fn foo body)',
                      'Sym("x")': '[Def#1, Def#3: param i64 (TOP)]',
                      'Sym("foo")': '[Def#2: fn(i64)->i64]',
                      'Undo Trail': '[("x", pop)]',
                    },
                  },
                  {
                    label: 'Inner Block Shadow',
                    summary: 'Inner { let x = true; } shadows parameter x with bool. Lookup("x") reads stack top in O(1) without walking parent pointers!',
                    status: 'ok',
                    state: {
                      'Scope Depth': '2 (inner block)',
                      'Sym("x")': '[Def#1, Def#3, Def#4: local bool (TOP)]',
                      'Sym("foo")': '[Def#2: fn(i64)->i64]',
                      'Undo Trail': '[("x", pop)] | [("x", pop)]',
                    },
                  },
                  {
                    label: 'Exit Inner Block',
                    summary: 'Leaving { ... } replays only the current scope’s Undo Trail, popping Def#4 so outer param Def#3 is immediately restored.',
                    state: {
                      'Scope Depth': '1 (fn foo body)',
                      'Sym("x")': '[Def#1, Def#3: param i64 (TOP)]',
                      'Sym("foo")': '[Def#2: fn(i64)->i64]',
                      'Undo Trail': '[("x", pop)]',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Lexical Scope, Shadowing &amp; Ribcage vs. Hash-Stack</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Lexical Scope</strong> binds names by static source nesting;{' '}
                      <strong>Shadowing</strong> lets an inner declaration temporarily hide an outer
                      same-named binding until block exit. A parent-linked{' '}
                      <strong>ribcage</strong> walks <MathFormula tex="O(D)" /> nested hash tables
                      of depth <MathFormula tex="D" /> per lookup, whereas a{' '}
                      <strong>hash-stack</strong> maps each interned name directly to a stack of
                      active definitions for <MathFormula tex="O(1)" /> lookup and{' '}
                      <MathFormula tex="O(k)" /> undo-trail teardown.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Single-Pass (C) vs. Two-Pass (Rust/Go/Java)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      C&apos;s 1970s single-pass heritage forces manual header forward declarations (
                      <code>void b(void);</code>). Modern languages run <strong>Pass 1</strong> to
                      hoist top-level signatures/structs into a rib, then <strong>Pass 2</strong> to
                      resolve function bodies cleanly.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through the four rows of the <code>StateTrace</code> above to watch how a
                hash-stack symbol table resolves names in constant time while preserving exact
                lexical nesting:
              </p>
              <ol>
                <li>
                  <strong>Global Pass 1 (Depth 0):</strong> The two-pass resolver registers all
                  top-level declarations first—<code>Sym(&quot;x&quot;) = [Def#1: global i64]</code>{' '}
                  and <code>Sym(&quot;foo&quot;) = [Def#2: fn(i64)-&gt;i64]</code>—so mutually
                  recursive functions can call each other regardless of file order.
                </li>
                <li>
                  <strong>Enter foo(x) (Depth 1):</strong> Entering <code>foo</code> pushes a scope
                  marker onto the Undo Trail and appends <code>Def#3: param i64</code> to the top of{' '}
                  <code>Sym(&quot;x&quot;)</code>&apos;s stack, shadowing <code>Def#1</code> in{' '}
                  <MathFormula tex="O(1)" />.
                </li>
                <li>
                  <strong>Inner Block Shadow (Depth 2):</strong> Declaring{' '}
                  <code>let x = true;</code> pushes <code>Def#4: local bool</code> onto{' '}
                  <code>Sym(&quot;x&quot;)</code>. Any lookup reads the stack top directly without
                  traversing parent pointers!
                </li>
                <li>
                  <strong>Exit Inner Block:</strong> On <code>&#125;</code>, replaying the current
                  scope&apos;s Undo Trail pops <code>Def#4</code> in <MathFormula tex="O(k)" />,
                  instantly restoring parameter <code>Def#3</code>.
                </li>
              </ol>
              <Callout kind="invariant" title="Let-Binding Evaluation Order">
                In sequential statements like <code>let x = x + 1;</code>, always resolve the
                right-hand side <code>x + 1</code> <em>before</em> pushing the new <code>x</code>{' '}
                onto the symbol stack—otherwise the initializer would erroneously refer to itself!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Compilers: Principles, Techniques, and Tools (2nd Edition)',
              authors: 'Aho, A. V., Lam, M. S., Sethi, R., & Ullman, J. D.',
              venue: 'Addison-Wesley, Ch. 2.7 & Ch. 6.3',
              year: 2006,
              note: 'Formalizes chained symbol tables and lexical-block scope stacks.',
            },
          ],
          terms: ['Lexical Scope & Shadowing', 'Ribcage / Hash-Stack Table'],
        },
        {
          id: 'scope-lookup-and-debruijn-worked-example',
          title: 'Worked Example: Tracing Scope Lookup & De Bruijn Indices',
          subtitle:
            'Hand-tracing nested shadowing into canonical DefIds, then eliminating variable names altogether with De Bruijn binder-distance indices',
          tag: 'Worked Example · Scope & Binders',
          fragments: 2,
          takeaway:
            'Lexical shadowing resolves each use to the innermost enclosing DefId; De Bruijn indices replace names with integer binder-hop counts (0 = innermost lambda), making alpha-equivalent functions byte-for-byte identical.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.8rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Tiny Scope Lookup Trace</div>
                  <pre
                    className="mono"
                    style={{
                      margin: '0 0 0.55rem',
                      fontSize: '0.76rem',
                      padding: '0.5rem 0.65rem',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--bg-code)',
                      border: '1px solid var(--border)',
                      overflowX: 'auto',
                    }}
                  >{`let a = 10;          // Def#1 (depth 0)
fn f(b) {            // Def#2, b=Def#3 (depth 1)
  let c = a + b;     // a -> Def#1, b -> Def#3
  let a = 20;        // Def#4 (shadows Def#1!)
  a + c              // a -> Def#4, c -> Def#5
}`}</pre>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Line 3 reads <code>a</code> <strong>before</strong> Line 4 pushes{' '}
                    <code>Def#4</code>, so Line 3 evaluates <code>10 + b</code>. Line 5 reads the
                    new top of <code>Sym(&quot;a&quot;)</code>, giving <code>20 + (10 + b)</code>.
                  </p>
                </div>

                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    De Bruijn Index (Nameless Representation)
                  </div>
                  <p style={{ margin: '0 0 0.45rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    A <strong>De Bruijn index</strong> replaces each bound variable name with a
                    non-negative integer counting how many enclosing binders (<code>λ</code>) lie
                    between a variable use and its declaration:
                  </p>
                  <pre
                    className="mono"
                    style={{
                      margin: '0 0 0.45rem',
                      fontSize: '0.76rem',
                      padding: '0.5rem 0.65rem',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--bg-code)',
                      border: '1px solid var(--border)',
                      overflowX: 'auto',
                    }}
                  >{`λx. λy. x y   ⟹   λ. λ. 1 0
λa. λb. a b   ⟹   λ. λ. 1 0  (identical!)

λx. (λx. x) x ⟹   λ. (λ. 0) 0
                          ^   ^ inner vs outer`}</pre>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    <code>0</code> = innermost enclosing binder; <code>1</code> = one binder outward.
                  </p>
                </div>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Why Compilers &amp; Proof Assistants Love De Bruijn</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Renaming bound variables (<em>alpha-equivalence</em>, like changing{' '}
                      <code>x, y</code> to <code>a, b</code>) leaves De Bruijn indices identical.
                      That makes substitution during beta-reduction, type-checking dependent types
                      (Lean, Coq), and hash-consing ASTs immune to accidental variable capture!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      DefId vs. De Bruijn Index in Practice
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Production frontends (<code>rustc</code>, Clang, Go) keep human-friendly{' '}
                      <code>DefId</code>s plus original source spans so error messages say{' '}
                      <em>&quot;expected i64, found bool for variable x&quot;</em>, while lambda
                      calculus cores, WebAssembly locals (<code>local.get 0</code>), and theorem
                      provers use nameless De Bruijn indices internally.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Before jumping into cross-file linkage rules, trace both small representations side
                by side so scope resolution feels completely concrete in your head.
              </p>
              <p>
                Start on the <strong>left box</strong> (Tiny Scope Lookup Trace). Notice how the
                symbol <code>a</code> appears twice in the same function body: first on Line 3, then
                shadowed on Line 4. Because the resolver walks top-to-bottom and resolves a{' '}
                <code>let</code> statement&apos;s right-hand side before pushing its left-hand name
                onto <code>Sym(&quot;a&quot;)</code>, Line 3 binds to <code>Def#1</code> (the
                outer value <code>10</code>), NOT to <code>Def#4</code> (<code>20</code>). Only on
                Line 4 does <code>Def#4</code> push onto the stack top, so Line 5 resolves{' '}
                <code>a</code> to <code>Def#4</code> and computes <code>20 + (10 + b)</code>. If you
                rename <code>Def#4</code> to <code>a_inner</code>, the program&apos;s meaning does
                not change by a single bit—proving lexical scope is purely a compile-time mapping
                from uses to unique definition IDs.
              </p>
              <p>
                Now look at the <strong>right box</strong> (De Bruijn Index). Instead of inventing
                unique numeric <code>DefId</code>s, you can erase variable names completely and
                replace each occurrence with its distance in enclosing <code>λ</code> binders: in{' '}
                <code>λx. λy. x y</code>, <code>y</code> is bound by the immediately enclosing
                lambda (distance <code>0</code>), while <code>x</code> skips past <code>λy</code>{' '}
                to the next binder out (distance <code>1</code>). Notice the huge payoff: two
                functions that differ only in parameter names (<code>λx. λy. x y</code> vs.{' '}
                <code>λa. λb. a b</code>) collapse to the exact same term <code>λ. λ. 1 0</code>!
                And in <code>λx. (λx. x) x</code>, both occurrences are written <code>0</code>{' '}
                because each refers to its own innermost enclosing lambda—no shadowing confusion is
                even possible. WebAssembly actually uses this exact idea for stack-frame local
                indices (<code>local.get 0</code>, <code>local.get 1</code>).
              </p>
            </>
          ),
          references: [
            {
              label: 'Lambda Calculus Notation with Nameless Dummies',
              authors: 'de Bruijn, N. G.',
              venue: 'Indagationes Mathematicae, 34(5), pp. 381–392',
              year: 1972,
              note: 'Introduces De Bruijn indices to eliminate alpha-conversion and variable capture bugs.',
            },
          ],
          terms: ['De Bruijn Index'],
        },
        {
          id: 'odr-imports-and-diagnostics',
          title: 'Cross-Unit Linkage, One Definition Rule (ODR) & Rich Diagnostics',
          subtitle:
            'Resolving imports across Translation Units (TUs), diagnosing silent ODR mismatches in C++, and engineering actionable compiler error spans',
          tag: 'Trade-Offs · Linkage & UX',
          fragments: 2,
          takeaway:
            'C++ header inclusion trusts every Translation Unit to compile identical struct/inline definitions (ODR); module-aware compilers (Rust/Go/Swift) export serialized metadata tables instead, eliminating header skew.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CodeWalkthrough
                title="Why C++ Header Skew Triggers Silent ODR Undefined Behavior (vs. Module Metadata)"
                filename="odr_pitfall.c"
                language="c"
                code={`// --- unit_a.cpp (compiled with -DENABLE_DEBUG=1) ---
struct Config {
  int flags;
  long timeout_ms; // sizeof(Config) == 16, offset(timeout_ms) == 8
};
void init_config(struct Config* c) { c->timeout_ms = 500; }

// --- unit_b.cpp (compiled WITHOUT -DENABLE_DEBUG) ---
struct Config {
  int flags;       // missing field? or #ifdef extra field!
  int extra_debug; // shifts layout silently if #ifdef differs!
  long timeout_ms; // sizeof(Config) == 16? Or 24!
};
// Linker only sees symbol name "_Z11init_configP6Config", NOT field layout!`}
                steps={[
                  {
                    title: 'Preprocessor Divergence Across Translation Units',
                    lines: [1, 2, 3, 4],
                    tag: 'TU #1',
                    explanation:
                      'Because C/C++ compiles each .cpp file independently after #include expansion, differing -D flags or header versions produce two different ASTs for struct Config.',
                  },
                  {
                    title: 'Silent Field Offset Skew',
                    lines: [9, 10, 11, 12],
                    tag: 'ODR Violation',
                    explanation:
                      'Under the C++ One Definition Rule (ODR), every Translation Unit defining struct Config must have identical token sequences and semantic meanings. Violating this is Undefined Behavior (UB) with no diagnostic required!',
                  },
                  {
                    title: 'Linker Blindness to Struct Layouts',
                    lines: [14],
                    tag: 'Link-Time Crash',
                    explanation:
                      'The object file symbol _Z11init_configP6Config encodes the function name and parameter type name Config*, NOT Config’s internal fields. The linker merges them blindly—corrupting memory at runtime!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <Callout kind="pitfall" title="One Definition Rule (ODR) &amp; AddressSanitizer (ASan) Detection">
                    The <strong>One Definition Rule (ODR)</strong> mandates that every Translation
                    Unit defining a shared type, template, or inline function see identical tokens
                    and semantics. Static-linking libraries compiled against mismatched{' '}
                    <code>Protobuf</code> or <code>Abseil</code> headers causes silent vtable/field
                    corruption in production C++ fleets. Mitigate with C++20 Modules,{' '}
                    <code>-fsanitize=address</code> ODR global checks, or inline versioning
                    namespaces (<code>__1::</code>).
                  </Callout>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <Callout kind="production" title="Compiler Diagnostics Engineering (rustc / Elm)">
                    Tracking exact byte <code>Span &#123; lo, hi &#125;</code> on every AST/symbol
                    node lets name resolution rank typos with bounded Damerau–Levenshtein distance (
                    <code>did you mean timeout_ms?</code>) and emit multi-line underline carets
                    rather than cascading 50 downstream errors from one missing import.
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 3 steps of <code>odr_pitfall.c</code> above to see why textual{' '}
                <code>#include</code> headers create silent cross-file hazards:
              </p>
              <ol>
                <li>
                  <strong>Step 1 (TU #1):</strong> <code>unit_a.cpp</code> compiles{' '}
                  <code>struct Config</code> with <code>flags</code> and <code>timeout_ms</code>,
                  generating machine code in <code>init_config</code> that writes{' '}
                  <code>500</code> to byte offset 8.
                </li>
                <li>
                  <strong>Step 2 (TU #2):</strong> <code>unit_b.cpp</code> compiles with different
                  preprocessor macros, inserting an extra <code>extra_debug</code> field that
                  silently pushes <code>timeout_ms</code> to offset 16.
                </li>
                <li>
                  <strong>Step 3 (Linker Blindness):</strong> The ELF/Mach-O linker matches calls
                  solely by the mangled symbol string <code>_Z11init_configP6Config</code>—it has
                  zero visibility into struct fields, so it links both units together and corrupts{' '}
                  <code>unit_b</code>&apos;s memory at runtime!
                </li>
              </ol>
              <p>
                Modern module systems (Rust <code>.rmeta</code>, Go packages, Swift{' '}
                <code>.swiftmodule</code>) eliminate header skew by compiling each module once into
                canonical binary metadata with exact <code>DefId</code>s and layouts. Meanwhile, when
                an identifier fails resolution, compilers bind it to an internal{' '}
                <strong>poison/error symbol</strong> so one typo never cascades into 50 downstream
                type errors.
              </p>
            </>
          ),
          references: [
            {
              label: 'ISO/IEC 14882:2020 — Programming Languages C++ (Basic.Def.ODR)',
              authors: 'ISO/IEC JTC1/SC22/WG21',
              venue: 'C++20 International Standard',
              year: 2020,
              note: 'Specifies the One Definition Rule (ODR) across translation units and inline functions.',
            },
          ],
          terms: ['One Definition Rule (ODR)'],
        },
        {
          id: 'check-scope-resolution',
          title: 'Diagnostic Check: Lexical Shadowing & Resolution Passes',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 3.1.1',
          fragments: 0,
          takeaway:
            'In lexical let-bindings, RHS expressions resolve against the enclosing scope before the new local shadows the name; top-level mutual recursion uses a two-pass item collector.',
          visual: (
            <CheckQuestion
              scenario="Consider a Rust/ML-like block: let x: i64 = 10; { let x: bool = (x > 5); print(x); }"
              prompt="When resolving (x > 5) inside the inner let x: bool = ..., which binding does x inside (x > 5) resolve to, and what happens after the inner block ends?"
              options={[
                {
                  id: 'a',
                  label: 'Inner x: bool (causes immediate bool > i64 type error); outer x stays shadowed',
                  detail: 'Lexical let binds the LHS identifier into scope before resolving the RHS.',
                },
                {
                  id: 'b',
                  label: 'Outer x: i64 (evaluates to true), print(x) gets bool, then inner x pops on }',
                  detail: 'RHS resolves before LHS enters the hash-stack; leaving the block restores outer x: i64.',
                },
                {
                  id: 'c',
                  label: 'Rejected by the name resolver because shadowing the same name with a different type violates ODR',
                  detail: 'One Definition Rule forbids two variables named x in the same function.',
                },
                {
                  id: 'd',
                  label: 'Resolved dynamically at runtime via the call stack frame pointer',
                  detail: 'Shadowed variables share one stack slot and inspect a runtime type tag.',
                },
              ]}
              correctId="b"
              explanation="In sequential statement scopes, the initializer (x > 5) is resolved BEFORE the new binding x: bool is pushed onto the hash-stack symbol table. Thus (x > 5) reads outer x: i64, print(x) sees inner x: bool, and exiting } pops x: bool via the undo trail—restoring outer x: i64. (ODR applies to cross-TU external linkage definitions, not local lexical shadowing!)"
            />
          ),
          notes: (
            <p>
              Walk through why option (b) is the only sound choice in lexical scoping. When the
              resolver enters the inner block <code>&#123; let x: bool = (x &gt; 5); print(x); &#125;</code>,
              it evaluates the initializer <code>(x &gt; 5)</code> <em>before</em> pushing the new{' '}
              <code>x: bool</code> binding onto <code>Sym(&quot;x&quot;)</code>&apos;s hash-stack.
              That RHS-before-LHS invariant lets real-world idioms like <code>let x = parse(x);</code>{' '}
              work cleanly without forcing programmers to invent <code>x1, x2, x3</code>. Once{' '}
              <code>x: bool</code> is pushed, <code>print(x)</code> reads the stack top{' '}
              (<code>bool</code>). On the closing brace <code>&#125;</code>, the undo trail pops{' '}
              only that inner binding, restoring outer <code>x: i64</code>. Later in the compiler,
              unique <code>DefId</code>s keep both variables completely separate all the way to
              machine code generation.
            </p>
          ),
        },
      ],
    },
    {
      id: 'sec-type-systems-bidirectional-variance',
      number: '3.1.2',
      title: 'Formal Type Checking: Typing Judgments, Subtyping, Bidirectional Inference & Generics',
      depth: 'mechanism',
      summary:
        'Formal typing derivations (Gamma |- e : tau), bidirectional type checking (synthesis vs. checking), structural vs. nominal subtyping, variance, and monomorphization vs. erasure.',
      prerequisites: ['sec-scope-resolution-symbol-tables'],
      terms: [
        'Typing Judgment (Γ ⊢ e : τ)',
        'Type Soundness (Progress + Preservation)',
        'Hindley–Milner (HM) & Unification',
        'Bidirectional Type Checking',
        'Subtyping Variance',
        'Monomorphization vs. Type Erasure',
      ],
      slides: [
        {
          id: 'formal-typing-judgments-and-derivation',
          title: 'Formal Type Theory: Environments, Judgments & Type Soundness',
          subtitle:
            'Reading and proving typing judgments Γ ⊢ e : τ step-by-step, and why Progress + Preservation guarantee "well-typed programs cannot go wrong"',
          tag: 'Formal Theory · Typing Rules',
          fragments: 0,
          takeaway:
            'A type system is a formal deductive proof system: typing rules derive Γ ⊢ e : τ compositionally, and Progress + Preservation prove types never lie at runtime.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Derivation
                title="Typing Proof Tree for: let f = (fn (x: i64) => if x > 0 then x else 0)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Typing Context (Environment) Γ',
                    tex: '\\Gamma = \\{ \\text{x} : \\text{i64} \\}',
                    note: 'The symbol-to-type map Γ tracks every in-scope variable bound by enclosing lambdas or let-statements.',
                  },
                  {
                    label: 'T-Var & T-Int (Leaf Judgments)',
                    tex: '\\frac{(x : \\text{i64}) \\in \\Gamma}{\\Gamma \\vdash x : \\text{i64}} \\qquad \\Gamma \\vdash 0 : \\text{i64}',
                    note: 'Leaves read variable types from Γ and literal types directly from syntax.',
                  },
                  {
                    label: 'T-Cmp (Condition Must Be bool)',
                    tex: '\\frac{\\Gamma \\vdash x : \\text{i64} \\quad \\Gamma \\vdash 0 : \\text{i64}}{\\Gamma \\vdash (x > 0) : \\text{bool}}',
                    note: 'Comparison operator > verifies both operands have numeric type i64 and produces bool.',
                  },
                  {
                    label: 'T-If (Branch Unification)',
                    tex: '\\frac{\\Gamma \\vdash c : \\text{bool} \\quad \\Gamma \\vdash e_1 : \\tau \\quad \\Gamma \\vdash e_2 : \\tau}{\\Gamma \\vdash (\\text{if } c \\text{ then } e_1 \\text{ else } e_2) : \\tau}',
                    note: 'Both then (x : i64) and else (0 : i64) agree on τ = i64, so the whole if has type i64.',
                  },
                  {
                    label: 'T-Abs (Function Introduction) & Soundness',
                    tex: '\\frac{\\Gamma, x:\\text{i64} \\vdash e_{\\text{body}} : \\text{i64}}{\\emptyset \\vdash (\\lambda x:\\text{i64}.\\, e_{\\text{body}}) : \\text{i64} \\to \\text{i64}}',
                    note: 'Type Soundness = Progress (well-typed closed term is a value or steps) + Preservation (stepping preserves type τ).',
                  },
                ]}
              />
              <Callout kind="invariant" title="Wright & Felleisen Syntactic Type Soundness (1994)">
                A static type checker proves two properties inductively over the AST:{' '}
                <strong>Progress</strong> (a well-typed program never hits an illegal machine state
                like treating an integer as a function pointer) and <strong>Preservation</strong>{' '}
                (every evaluation step preserves the expression&apos;s static type). Note: unsafe FFI
                or out-of-bounds C pointers step outside the safe calculus!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                If typing notation looks intimidating at first, read every fraction-like rule as a
                plain English <strong>if–then</strong> contract: everything <em>above</em> the
                horizontal bar lists the premises we must prove first, and the judgment{' '}
                <em>below</em> the bar is what we are allowed to conclude. The turnstile symbol{' '}
                <code>⊢</code> simply reads &quot;proves&quot; or &quot;under environment Γ,
                expression e has type τ.&quot;
              </p>
              <ol>
                <li>
                  <strong>Environment Γ:</strong> Start with Step 1 — <code>Γ</code> is just a
                  dictionary mapping every in-scope <code>DefId</code> to its static type. Here the
                  enclosing parameter adds <code>x : i64</code>.
                </li>
                <li>
                  <strong>Leaves (T-Var &amp; T-Int):</strong> Variable <code>x</code> looks up
                  its type inside <code>Γ</code>, while integer literal <code>0</code> carries an
                  intrinsic type <code>i64</code> from the lexer/parser.
                </li>
                <li>
                  <strong>T-Cmp &amp; T-If:</strong> The comparison rule requires both operands to
                  be numeric <code>i64</code> and returns <code>bool</code>. Then{' '}
                  <code>T-If</code> checks three premises: the condition is <code>bool</code>, and
                  both branches produce the <em>exact same</em> type <code>τ</code> (here{' '}
                  <code>i64</code>). If one branch returned a string, <code>T-If</code> would fail
                  and emit a branch-mismatch error.
                </li>
                <li>
                  <strong>T-Abs &amp; Soundness:</strong> Discharging <code>x : i64</code> from{' '}
                  <code>Γ</code> yields the closed function type <code>i64 → i64</code>. Notice
                  how a recursive compiler function <code>check_expr(env, node)</code> literally
                  builds this derivation tree in code! Together, <strong>Progress</strong> (never
                  gets stuck on an illegal op) and <strong>Preservation</strong> (evaluating one
                  step keeps the same type) prove the checker&apos;s guarantees hold at runtime.
                </li>
              </ol>
            </>
          ),
          references: [
            {
              label: 'Types and Programming Languages (TAPL)',
              authors: 'Pierce, B. C.',
              venue: 'MIT Press, Ch. 8–9',
              year: 2002,
              note: 'Standard formalization of simply typed lambda calculus and Progress/Preservation proofs.',
            },
            {
              label: 'A Syntactic Approach to Type Soundness',
              authors: 'Wright, A. K. & Felleisen, M.',
              venue: 'Information and Computation, 115(1), pp. 38–94',
              year: 1994,
              note: 'Introduces the canonical Progress + Preservation proof technique.',
            },
          ],
          terms: ['Typing Judgment (Γ ⊢ e : τ)', 'Type Soundness (Progress + Preservation)'],
        },
        {
          id: 'hm-unification-worked-example',
          title: 'Worked Example: Hindley–Milner (HM) Type Inference & Unification',
          subtitle:
            'Hand-tracing fresh type variables, constraint equations, Robinson unification, and the occurs check on an unannotated function compose/apply_twice',
          tag: 'Worked Example · HM Inference',
          fragments: 2,
          takeaway:
            'Hindley–Milner inference assigns fresh placeholder type variables (α, β, γ), collects equality constraints from expression structure, and solves them via Robinson unification — rejecting cyclic equations via the occurs check.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <StateTrace
                title="Hindley–Milner Inference Trace: fn apply_twice(f, x) => f(f(x))"
                columns={['Phase / Equation', 'Current Substitution σ', 'Constraint Solved']}
                steps={[
                  {
                    label: '1. Fresh Type Vars',
                    summary:
                      'HM starts with zero annotations by giving every unknown parameter and call result a fresh placeholder variable (α, β, γ, δ).',
                    state: {
                      'Parameters': 'f : α,  x : β',
                      'Inner Call f(x)': 'result : γ',
                      'Outer Call f(f(x))': 'result : δ',
                      'Substitution σ': '{ } (empty)',
                    },
                  },
                  {
                    label: '2. Inner Call f(x)',
                    summary:
                      'Applying f to argument x returning γ forces constraint α ≡ β → γ. Unification binds α to that arrow type.',
                    state: {
                      'Equation Added': 'α ≡ β → γ',
                      'Occurs Check': 'α ∉ FV(β → γ)  ✓ safe',
                      'Substitution σ': '{ α ↦ β → γ }',
                      'f’s Type So Far': 'β → γ',
                    },
                  },
                  {
                    label: '3. Outer Call f(f(x))',
                    summary:
                      'Applying f (now β → γ) to f(x) (type γ) returning δ forces β → γ ≡ γ → δ. Decompose arrows pairwise!',
                    status: 'ok',
                    state: {
                      'Equation Added': 'β → γ ≡ γ → δ',
                      'Decompose Domain': 'β ≡ γ  ⇒  γ ↦ β',
                      'Decompose Return': 'γ ≡ δ  ⇒  δ ↦ β',
                      'Substitution σ': '{ α ↦ β → β, γ ↦ β, δ ↦ β }',
                    },
                  },
                  {
                    label: '4. Generalize (Let-Poly)',
                    summary:
                      'No concrete types constrained β, so HM quantifies β universally with ∀β — discovering apply_twice is generic without a single annotation!',
                    status: 'ok',
                    state: {
                      'f : σ(α)': 'β → β',
                      'x : σ(β)': 'β',
                      'Body : σ(δ)': 'β',
                      'Final Inferred Type': '∀β. (β → β) → β → β',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Unification &amp; Hindley–Milner (HM) Defined</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Unification</strong> solves equations between type trees (like{' '}
                      <code>β → γ ≡ γ → δ</code>) by finding a most-general substitution{' '}
                      <code>σ</code> that makes both sides identical. <strong>Hindley–Milner (HM)</strong>{' '}
                      combines unification with <em>let-generalization</em> (<code>∀β</code>) so
                      ML/Haskell/Rust infer polymorphic functions locally without annotations.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <Callout kind="invariant" title="The Occurs Check Prevents Infinite Types">
                    Before adding binding <code>α ↦ τ</code>, unification checks that{' '}
                    <code>α</code> does <strong>not</strong> appear inside <code>τ</code>. For a
                    self-application like <code>fn bad(x) =&gt; x(x)</code>, unifying{' '}
                    <code>α ≡ α → β</code> fails the occurs check — otherwise <code>x</code> would
                    need the infinite type <code>(((... → β) → β) → β)</code>!
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the four rows of the <code>StateTrace</code> above — this is the exact
                Algorithm W (Hindley–Milner) loop that powers OCaml, Haskell, Elm, and local type
                inference inside Rust functions (like <code>let v = Vec::new(); v.push(42);</code>).
              </p>
              <ol>
                <li>
                  <strong>Step 1 (Fresh Type Vars):</strong> Because neither <code>f</code> nor{' '}
                  <code>x</code> carries an annotation, the compiler creates fresh unknown
                  placeholders: <code>f : α</code>, <code>x : β</code>, inner call{' '}
                  <code>f(x) : γ</code>, and outer call <code>f(f(x)) : δ</code>.
                </li>
                <li>
                  <strong>Step 2 (Inner Call):</strong> Any function call <code>callee(arg)</code>{' '}
                  generates an equation equating the callee&apos;s type to{' '}
                  <code>arg_type → result_type</code>. So <code>f(x)</code> emits{' '}
                  <code>α ≡ β → γ</code>. Because <code>α</code> does not appear inside{' '}
                  <code>β → γ</code>, we record <code>σ = &#123; α ↦ β → γ &#125;</code>.
                </li>
                <li>
                  <strong>Step 3 (Outer Call &amp; Decomposition):</strong> Calling <code>f</code>{' '}
                  again on <code>f(x)</code> (which has type <code>γ</code>) emits{' '}
                  <code>α ≡ γ → δ</code>. Substituting our known <code>α</code> turns this into{' '}
                  <code>β → γ ≡ γ → δ</code>! Two arrow types unify if and only if their inputs
                  unify (<code>β ≡ γ</code>) AND their outputs unify (<code>γ ≡ δ</code>). Chaining
                  those collapses <code>γ</code> and <code>δ</code> both to <code>β</code>, forcing{' '}
                  <code>f</code> to have type <code>β → β</code>!
                </li>
                <li>
                  <strong>Step 4 (Generalize):</strong> Because <code>β</code> remained completely
                  free (never forced to <code>i64</code> or <code>String</code>), HM wraps it in a
                  universal quantifier: <code>∀β. (β → β) → β → β</code>. You can now call{' '}
                  <code>apply_twice(inc, 3)</code> (instantiating <code>β = i64</code>) AND{' '}
                  <code>apply_twice(trim, &quot; hi &quot;)</code> (instantiating{' '}
                  <code>β = &amp;str</code>) cleanly!
                </li>
              </ol>
              <p>
                Notice the subtle limitation that sets up the next slide: HM unification works
                beautifully when types compare by exact equality (<code>≡</code>), but breaks down
                when you add subtyping (<code>&lt;:</code>), overloaded methods, or higher-rank
                lifetimes — which is why modern industrial compilers pair HM with{' '}
                <strong>bidirectional type checking</strong>.
              </p>
            </>
          ),
          references: [
            {
              label: 'A Theory of Type Polymorphism in Programming',
              authors: 'Milner, R.',
              venue: 'Journal of Computer and System Sciences, 17(3), pp. 348–375',
              year: 1978,
              note: 'Original presentation of Hindley–Milner type inference and unification Algorithm W.',
            },
          ],
          terms: ['Hindley–Milner (HM) & Unification'],
        },
        {
          id: 'bidirectional-type-checking',
          title: 'Bidirectional Type Checking: Synthesis (⇒) vs. Checking (⇐)',
          subtitle:
            'Why Rust, Swift, and TypeScript pair local bidirectional propagation with Hindley–Milner (HM) unification instead of requiring annotations on every closure parameter',
          tag: 'Mechanism · 2021–2026 SOTA Inference',
          fragments: 2,
          takeaway:
            'Bidirectional typing splits Γ ⊢ e : τ into bottom-up synthesis (⇒) and top-down checking (⇐), scaling predictably to subtyping, higher-rank polymorphism, and rich IDE error localization.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <BidirectionalFlowSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Why Pure Hindley–Milner Isn&apos;t Enough</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Pure Hindley–Milner (HM) global unification excels at ML-style functions, but
                      becomes undecidable with subtyping, existential/higher-rank types (
                      <code>for&lt;&apos;a&gt;</code>), or overloaded methods. Bidirectional typing
                      keeps inference local, linear, and decidable.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Error Localization &amp; TypeScript Contextual Typing
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In <code>items.map((x) =&gt; x.id)</code>, checking mode pushes the expected
                      callback signature <code>(Item) =&gt; U</code> down into <code>x</code> before
                      body checking—and if <code>x.id</code> fails, the error highlights the exact
                      inner expression instead of a baffling global unification failure!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the left and right halves of the diagram above to see why{' '}
                <strong>bidirectional type checking</strong> solves the exact pain points where pure
                Hindley–Milner global unification struggles:
              </p>
              <ol>
                <li>
                  <strong>Left — Synthesis Mode (<code>⇒</code>, Bottom-Up):</strong> When the
                  compiler does <em>not</em> yet know the expected type of an expression, it computes
                  the type from the leaves upward. In <code>(x + 1) ⇒ i64</code>, variable{' '}
                  <code>x</code> reads <code>i64</code> from <code>Γ</code>, literal <code>1</code>{' '}
                  synthesizes <code>i64</code>, and operator <code>+</code> returns{' '}
                  <code>i64</code> up to the parent node.
                </li>
                <li>
                  <strong>Right — Checking Mode (<code>⇐</code>, Top-Down):</strong> When a caller,
                  return statement, or variable annotation already supplies an expected type (like{' '}
                  <code>let f: i64 → i64 = (|x| x + 1)</code>), information flows <em>downward</em>.
                  The arrow type splits cleanly, pushing <code>x : i64</code> straight into{' '}
                  <code>Γ</code> before the checker even enters the lambda body!
                </li>
                <li>
                  <strong>Bridging Both Modes (Subsumption):</strong> Whenever the checker is in
                  checking mode (<code>e ⇐ τ</code>) on a leaf or call that only knows how to
                  synthesize, it synthesizes <code>e ⇒ τ′</code> and checks{' '}
                  <code>τ′ &lt;: τ</code> (either exact equality or subtyping).
                </li>
              </ol>
              <p>
                Why do Rust, Swift, TypeScript, and Scala 3 all adopt this architecture? First, it
                stays <strong>local and decidable</strong> even with subtyping, traits/overloads,
                and higher-rank lifetimes. Second, it dramatically improves{' '}
                <strong>error localization</strong>: if you accidentally write{' '}
                <code>x + &quot;hi&quot;</code> inside a callback, the compiler reports the exact
                bad operand inside the body instead of a mysterious global unification failure ten
                lines away!
              </p>
            </>
          ),
          references: [
            {
              label: 'Bidirectional Typing',
              authors: 'Dunfield, J. & Krishnaswami, N.',
              venue: 'ACM Computing Surveys (CSUR), 54(5), Article 98',
              year: 2021,
              note: 'Definitive survey unifying synthesis (⇒), checking (⇐), subtyping, and polymorphic inference.',
            },
          ],
          terms: ['Bidirectional Type Checking'],
        },
        {
          id: 'structural-nominal-and-variance',
          title: 'Structural vs. Nominal Subtyping & Variance Rules',
          subtitle:
            'Shape equivalence vs. explicit type declarations, and why function parameters flip subtyping direction (contravariance) while mutable cells require invariance',
          tag: 'Formal Theory · Subtyping',
          fragments: 2,
          takeaway:
            'Nominal types compare declared names; structural types compare field/method shapes. Sound subtyping is covariant in outputs (+), contravariant in inputs (-), and invariant in mutable locations (=).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SubtypingVarianceSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Structural vs. Nominal Subtyping</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Nominal</strong> (Java, Rust, C++): <code>Meters(f64)</code> &ne;{' '}
                      <code>Seconds(f64)</code> even with identical memory layout—preventing Mars
                      Climate Orbiter unit bugs! <strong>Structural</strong> (TypeScript, Go
                      interfaces): any value with matching fields/methods satisfies the contract
                      without explicit <code>implements</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <Callout kind="pitfall" title="Historical Java / C# Covariant Array Mistake">
                    Java allowed <code>Dog[] &lt;: Animal[]</code> (covariant arrays) before generics
                    existed. Assigning <code>Object[] a = new String[2]; a[0] = 42;</code> compiles
                    cleanly and crashes at runtime with <code>ArrayStoreException</code>! Rust{' '}
                    <code>&amp;mut [T]</code> and Java <code>List&lt;T&gt;</code> fix this via{' '}
                    <strong>invariance</strong>.
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Start with the notation at the top of the diagram: <code>Dog &lt;: Animal</code>{' '}
                means <em>Dog is a subtype of Animal</em> — anywhere the program expects an{' '}
                <code>Animal</code>, supplying a <code>Dog</code> is safe because every operation
                valid on <code>Animal</code> also works on <code>Dog</code>.{' '}
                <strong>Variance</strong> simply asks: if <code>Dog &lt;: Animal</code>, how does a
                wrapper type <code>F&lt;T&gt;</code> relate <code>F&lt;Dog&gt;</code> and{' '}
                <code>F&lt;Animal&gt;</code>?
              </p>
              <ol>
                <li>
                  <strong>1. Covariant (+) — Producers / Read-Only:</strong> Preserves the arrow
                  direction. Read-only references (<code>&amp;Dog &lt;: &amp;Animal</code>) and
                  function <em>return</em> positions (<code>fn() → Dog &lt;: fn() → Animal</code>)
                  only emit values outward. If the caller expects an <code>Animal</code>, receiving
                  a <code>Dog</code> works perfectly.
                </li>
                <li>
                  <strong>2. Contravariant (-) — Consumers / Inputs:</strong> <em>Flips</em> the
                  arrow direction! Suppose a framework promises to pass a <code>Dog</code> into your
                  callback <code>fn(Dog)</code>. A handler typed <code>fn(Animal)</code> accepts{' '}
                  <em>every</em> <code>Animal</code> — including any <code>Dog</code> — so it is
                  strictly safer to substitute: <code>fn(Animal) &lt;: fn(Dog)</code>. Memorize the
                  rule of thumb: <strong>ask for less, promise more</strong>.
                </li>
                <li>
                  <strong>3. Invariant (=) — Read AND Write:</strong> Mutable locations like{' '}
                  <code>&amp;mut T</code> or <code>Cell&lt;T&gt;</code> act as both producers (+)
                  and consumers (-). Allowing <code>&amp;mut Dog &lt;: &amp;mut Animal</code> would
                  let someone write a <code>Cat</code> through the <code>&amp;mut Animal</code>{' '}
                  alias, corrupting the caller&apos;s <code>Dog</code> slot! That is why Java&apos;s
                  early covariant arrays forced expensive runtime <code>ArrayStoreException</code>{' '}
                  checks, whereas modern generics lock mutable containers to exact equality.
                </li>
              </ol>
            </>
          ),
          references: [
            {
              label: 'On Understanding Types, Data Abstraction, and Polymorphism',
              authors: 'Cardelli, L. & Wegner, P.',
              venue: 'ACM Computing Surveys, 17(4), pp. 471–523',
              year: 1985,
              note: 'Foundational taxonomy of parametric polymorphism, subtyping, and variance.',
            },
          ],
          terms: ['Subtyping Variance'],
        },
        {
          id: 'generics-monomorphization-vs-erasure',
          title: 'Implementing Generics: Monomorphization vs. Type Erasure vs. Stenciling',
          subtitle:
            'Trading compile speed and instruction-cache (I-cache) code bloat against unboxed zero-overhead machine code and dynamic dictionary passing',
          tag: 'Trade-Offs · Generics Lowering',
          fragments: 2,
          takeaway:
            'Monomorphization (C++/Rust) emits specialized zero-overhead native code per concrete type at the cost of binary bloat; Type Erasure (Java) compiles once onto boxed pointers; Swift & Go bridge the gap with witness tables and GC-shape stenciling.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Representative Generics Compilation Strategies: Code Bloat vs. Runtime Dispatch Overhead"
                defaultScale="linear"
                items={[
                  {
                    label: 'Monomorphization (C++ Templates, Rust MIR)',
                    sublabel: 'Clones fn<T> per concrete T; enables inlining, Single Instruction, Multiple Data (SIMD) & unboxed structs',
                    value: 100,
                    displayValue: '100% Speed · High I-cache / Compile Cost',
                    tone: 'ok',
                  },
                  {
                    label: 'GC-Shape Stenciling + Dict (Go 1.18+)',
                    sublabel: 'Shares one machine function per pointer-shape; passes method dictionary',
                    value: 82,
                    displayValue: 'Fast Compile · Indirect Method Lookup',
                    tone: 'accent',
                  },
                  {
                    label: 'Witness Tables + Value Witness (Swift)',
                    sublabel: 'Single generic body calls size/copy/drop witness table (optional spec)',
                    value: 76,
                    displayValue: 'Zero Code Bloat · Unboxed via ABI Witness',
                    tone: 'purple',
                  },
                  {
                    label: 'Full Type Erasure (Java Generics, OCaml)',
                    sublabel: 'Compiles once using uniform 64-bit boxed/tagged pointers; 0 specialization',
                    value: 60,
                    displayValue: 'Smallest Code · Heap Boxing / Cache Misses',
                    tone: 'warn',
                  },
                ]}
                footnote="Note: Relative qualitative scale comparing specialization throughput vs. single-copy sharing; exact speed depends on workload inlining."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Why Rust &amp; C++ Monomorphize</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Without uniform Garbage Collector (GC) object headers, <code>Vec&lt;u8&gt;</code>{' '}
                      (1-byte elements) and <code>Vec&lt;[u64; 4]&gt;</code> (32-byte elements)
                      require totally different stride arithmetic and stack layouts. Only generating
                      separate Mid-Level Intermediate Representation (MIR) clones per{' '}
                      <code>T</code> lets LLVM unbox and vectorize loops!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <Callout kind="production" title="Staff Pattern: Polymorphization / Inner-Function Outlining">
                    Large generic functions like <code>HashMap&lt;K, V&gt;::insert</code> bloat
                    binaries when instantiated 50 times. Production Rust/C++ engineers split out a
                    non-generic helper <code>fn inner(raw_ptr: *mut u8, layout: Layout)</code>{' '}
                    (similar to Rust&apos;s <code>-Z polymorphize</code>) so only the tiny type-specific
                    wrapper monomorphizes!
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every language with generics (<code>Vec&lt;T&gt;</code>, <code>List&lt;T&gt;</code>,{' '}
                <code>std::vector&lt;T&gt;</code>) must answer one physical question during code
                generation: <em>how do you emit machine instructions for a type parameter T whose
                byte size is unknown?</em> The chart above compares the four major answers in
                production compilers today:
              </p>
              <ol>
                <li>
                  <strong>Monomorphization (C++, Rust):</strong> Stamp out a separate copy of the
                  function for every concrete type used — <code>sort&lt;u32&gt;</code>,{' '}
                  <code>sort&lt;f64&gt;</code>, <code>sort&lt;User&gt;</code>. Each copy knows exact
                  byte sizes and offsets, unlocking inlining, unboxed arrays, and SIMD
                  vectorization. The price is slower compiles and larger binaries that can pressure
                  the CPU instruction cache (I-cache).
                </li>
                <li>
                  <strong>Type Erasure (Java, OCaml):</strong> Compile the generic function{' '}
                  <em>once</em> by erasing <code>T</code> to a single uniform machine word (a heap
                  object pointer). Zero code duplication and tiny binaries — but primitive values
                  like <code>int</code> must be heap-boxed into objects, hurting memory density and
                  causing extra cache misses.
                </li>
                <li>
                  <strong>Hybrid Middle Grounds (Go &amp; Swift):</strong> Go 1.18+ shares one
                  compiled body per garbage-collector pointer shape (<em>GC-shape stenciling</em>)
                  and passes a small dictionary of type-specific method pointers. Swift goes further
                  with <strong>value witness tables</strong> carrying copy, destroy, size, and
                  alignment functions at runtime, giving unboxed value types without mandatory code
                  duplication!
                </li>
              </ol>
              <p>
                This choice directly drives Topic 3.2 next: as soon as you want unboxed structs with
                differing sizes and alignments, the compiler must compute exact memory layouts for
                every concrete type before emitting a single load or store instruction.
              </p>
            </>
          ),
          references: [
            {
              label: 'Compiling Polymorphism: Monomorphization vs. Dictionaries (Swift Generics Manifesto)',
              authors: 'Gregor, D. & Slava Pestov',
              venue: 'Swift.org / LLVM Developers’ Meeting',
              year: 2017,
              note: 'Explains Swift’s value witness tables enabling unboxed generics without mandatory code duplication.',
            },
          ],
          terms: ['Monomorphization vs. Type Erasure'],
        },
        {
          id: 'check-type-checking-variance',
          title: 'Diagnostic Check: Bidirectional Typing & Subtyping Variance',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 3.1.2',
          fragments: 0,
          takeaway:
            'Function types are contravariant in arguments and covariant in return types; mutable references must be invariant to prevent writing an incompatible subtype into a typed buffer.',
          visual: (
            <CheckQuestion
              scenario="Assume Admin <: User (every Admin is a User). A framework exposes register_hook(cb: fn(Admin) -> User) and a caller holds fn log_user(u: User) -> Admin and let mut admins: Vec<Admin> = vec![];."
              prompt="Which statement about static type soundness is TRUE?"
              options={[
                {
                  id: 'a',
                  label: 'Passing log_user to register_hook must be REJECTED because User is wider than Admin',
                  detail: 'Function parameters are covariant, requiring the callback parameter to be a subtype of Admin.',
                },
                {
                  id: 'b',
                  label: 'Aliasing &mut admins as &mut Vec<User> is sound as long as the caller only pushes Admins',
                  detail: 'The type checker proves runtime push arguments stay within Admin.',
                },
                {
                  id: 'c',
                  label: 'Bidirectional checking requires |u| ... to be type-erased at runtime to allow subtyping',
                  detail: 'Checking mode (⇐) only works for boxed GC languages.',
                },
                {
                  id: 'd',
                  label: 'Passing log_user to register_hook is SAFE (contravariant arg, covariant ret), while &mut Vec<Admin> <: &mut Vec<User> must be REJECTED',
                  detail: 'Admin <: User satisfies contravariant input and covariant output; mutable Vec aliasing is invariant.',
                },
              ]}
              correctId="d"
              explanation="1) register_hook will invoke cb with an Admin and expects a User back. log_user accepts ANY User (so passing Admin is safe — contravariant argument: Admin <: User) and returns an Admin (valid wherever User is expected — covariant return: Admin <: User). 2) Conversely, &mut Vec<Admin> cannot coerce to &mut Vec<User> because a caller could .push(guest_user) into admins, violating type soundness!"
            />
          ),
          notes: (
            <p>
              Option (d) pulls together both rules you just traced. First check the callback{' '}
              <code>log_user</code> by asking two separate questions: <em>&quot;What goes in?&quot;</em>{' '}
              The hook feeds an <code>Admin</code> into a function expecting any <code>User</code> —
              completely safe (contravariance). <em>&quot;What comes out?&quot;</em> The hook
              expects a <code>User</code> and receives an <code>Admin</code> — also completely safe
              (covariance). Now test the mutable vector: because a <code>&amp;mut Vec</code> allows
              both reads and writes, aliasing <code>&amp;mut admins</code> as{' '}
              <code>&amp;mut Vec&lt;User&gt;</code> would let another line push a non-admin{' '}
              <code>User</code> straight into <code>admins</code>, breaking type soundness without a
              runtime cast check! With names resolved and types verified, Topic 3.2 lowers those
              static types into exact bytes, padding, CPU registers, and stack frames.
            </p>
          ),
        },
      ],
    },
  ],
};
