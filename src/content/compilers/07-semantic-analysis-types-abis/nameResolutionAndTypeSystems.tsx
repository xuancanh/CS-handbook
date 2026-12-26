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
      <text x="46" y="114" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Node#12: Let("x", Lit(1))
      </text>
      <text x="46" y="131" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Node#19: Add(Ident("x"),
      </text>
      <text x="46" y="146" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        {'            '}Lit(2))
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
      <text x="749" y="84" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Ready for Layout &amp; Codegen
      </text>
      <rect x="692" y="96" width="114" height="58" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="749" y="116" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        add i64 %7, 2
      </text>
      <text x="749" y="134" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--ok)">
        sizeof=8, align=8
      </text>
      <text x="749" y="148" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--ok)">
        reg=%rax / x0
      </text>

      {/* Bottom Invariant Strip */}
      <rect x="24" y="180" width="792" height="40" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="420" y="204" textAnchor="middle" fontSize="10.1" fontWeight="650" fill="var(--text-secondary)">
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
      <text x="38" y="66" fontSize="11" fontWeight="700" fill="var(--ok)">
        A. Synthesis Mode: Γ ⊢ e ⇒ τ (Infer Type From Subexpressions)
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
      <text x="446" y="66" fontSize="11" fontWeight="700" fill="var(--accent)">
        B. Checking Mode: Γ ⊢ e ⇐ τ (Push Known Target Down)
      </text>

      <rect x="466" y="82" width="316" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="624" y="104" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        let f: i64 → i64 = (|x| x + 1)
      </text>

      <line x1="624" y1="118" x2="624" y2="152" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#bi-down)" />
      <rect x="634" y="124" width="132" height="18" rx="4" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="700" y="136.5" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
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
      <text x="46" y="141" fontSize="9.4" fill="var(--text-secondary)">
        Producer / Read-Only positions:
      </text>
      <text x="46" y="158" fontSize="9.4" fill="var(--text-secondary)">
        Caller expects an Animal; getting
      </text>
      <text x="46" y="174" fontSize="9.4" fill="var(--text-secondary)">
        a Dog satisfies every Animal op.
      </text>
      <text x="46" y="191" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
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
      <text x="318" y="141" fontSize="9.4" fill="var(--text-secondary)">
        Consumer / Parameter positions:
      </text>
      <text x="318" y="158" fontSize="9.4" fill="var(--text-secondary)">
        Site passes a Dog; a callback that
      </text>
      <text x="318" y="174" fontSize="9.4" fill="var(--text-secondary)">
        handles ANY Animal is strictly safer!
      </text>
      <text x="318" y="191" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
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
      <text x="590" y="141" fontSize="9.4" fill="var(--text-secondary)">
        Read (+) AND Write (-) positions:
      </text>
      <text x="590" y="158" fontSize="9.4" fill="var(--text-secondary)">
        Writing Cat into &amp;mut Animal alias
      </text>
      <text x="590" y="174" fontSize="9.4" fill="var(--text-secondary)">
        would corrupt the underlying Dog slot!
      </text>
      <text x="590" y="191" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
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
                A parser guarantees only that tokens form valid syntax (e.g.,{' '}
                <code>a = b + c;</code>). It has no idea whether <code>b</code> was declared,
                whether <code>a</code> is immutable, or whether <code>b</code> is a struct that
                cannot be added to <code>c</code>.
              </p>
              <p>
                Splitting semantic analysis into two crisp sub-phases keeps compiler invariants
                modular:
              </p>
              <ol>
                <li>
                  <strong>Name Resolution:</strong> Binds every identifier occurrence to an
                  exact declaration site (<code>SymbolId</code> / <code>DefId</code>), resolving
                  imports, namespaces, and lexical shadowing.
                </li>
                <li>
                  <strong>Static Type Checking &amp; Inference:</strong> Assigns a type{' '}
                  <MathFormula tex="\tau" /> to every expression and verifies every operator, call,
                  and return matches its contract.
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
                    summary: 'Inner `{ let x = true; }` shadows parameter `x` with `bool`. Lookup("x") reads stack top in O(1) without walking parent pointers!',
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
                    summary: 'Leaving `{ ... }` replays only the current scope’s Undo Trail, popping Def#4 so outer param Def#3 is immediately restored.',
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
                    <div className="panel-box-title">Ribcage vs. Hash-Stack</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A naive <strong>parent-linked ribcage</strong> walks{' '}
                      <MathFormula tex="O(D)" /> lexical hash tables of depth{' '}
                      <MathFormula tex="D" /> on every lookup. A <strong>hash-stack</strong>{' '}
                      (interned symbol index &rarr; stack of active definitions) achieves{' '}
                      <MathFormula tex="O(1)" /> lookup and <MathFormula tex="O(k)" /> teardown for{' '}
                      <MathFormula tex="k" /> local declarations.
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
                Notice a subtle difference between <strong>item scopes</strong> (unordered: structs,
                functions, modules—resolved in two passes) and <strong>statement/block scopes</strong>{' '}
                (sequential: <code>let x = x + 1;</code> where the RHS <code>x</code> must still
                resolve to the <em>outer</em> binding before the new <code>x</code> enters scope!).
              </p>
              <Callout kind="invariant" title="Let-Binding Evaluation Order">
                In <code>let x = expr;</code>, resolve <code>expr</code> <em>before</em> pushing the
                new <code>x</code> onto the symbol stack! For recursive closures or{' '}
                <code>let rec</code>, languages explicitly insert the binding beforehand.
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
                      'Because C/C++ compiles each `.cpp` file independently after `#include` expansion, differing `-D` flags or header versions produce two different ASTs for `struct Config`.',
                  },
                  {
                    title: 'Silent Field Offset Skew',
                    lines: [9, 10, 11, 12],
                    tag: 'ODR Violation',
                    explanation:
                      'Under the C++ One Definition Rule (ODR), every Translation Unit defining `struct Config` must have identical token sequences and semantic meanings. Violating this is Undefined Behavior (UB) with no diagnostic required!',
                  },
                  {
                    title: 'Linker Blindness to Struct Layouts',
                    lines: [14],
                    tag: 'Link-Time Crash',
                    explanation:
                      'The object file symbol `_Z11init_configP6Config` encodes the function name and parameter type name `Config*`, NOT `Config`’s internal fields. The linker merges them blindly—corrupting memory at runtime!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <Callout kind="pitfall" title="Real-World ODR Landmines &amp; AddressSanitizer (ASan) Detection">
                    Static-linking two third-party libraries compiled against different{' '}
                    <code>Protobuf</code> or <code>Abseil</code> header versions causes silent
                    vtable/field corruption in production C++ fleets. Mitigate with C++20 Modules,{' '}
                    <code>-fsanitize=address</code> ODR global checks, or inline versioning
                    namespaces (<code>__1::</code>).
                  </Callout>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <Callout kind="production" title="Compiler Diagnostics Engineering (rustc / Elm)">
                    Tracking exact byte <code>Span &#123; lo, hi &#125;</code> on every AST/symbol
                    node lets name resolution rank typos with bounded Damerau–Levenshtein distance (
                    <code>did you mean `timeout_ms`?</code>) and emit multi-line underline carets
                    rather than cascading 50 downstream errors from one missing import.
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how modern package/module systems (Rust crates, Go packages, Swift{' '}
                <code>.swiftmodule</code>) completely eliminate textual header ODR skew: each
                module compiles once into a canonical serialized AST/metadata artifact (e.g.,{' '}
                <code>.rmeta</code>) containing exact <code>DefId</code>s, types, and field layouts.
              </p>
              <p>
                On the diagnostics side, once an identifier fails name resolution, production
                compilers bind it to an internal <strong>poison / error symbol</strong> so later
                passes skip cascading bogus type errors on that variable.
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
              scenario="Consider a Rust/ML-like block: `let x: i64 = 10; { let x: bool = (x > 5); print(x); }`"
              prompt="When resolving `(x > 5)` inside the inner `let x: bool = ...`, which binding does `x` inside `(x > 5)` resolve to, and what happens after the inner block ends?"
              options={[
                {
                  id: 'a',
                  label: 'Inner `x: bool` (causes immediate bool > i64 type error); outer `x` stays shadowed',
                  detail: 'Lexical let binds the LHS identifier into scope before resolving the RHS.',
                },
                {
                  id: 'b',
                  label: 'Outer `x: i64` (evaluates to `true`), `print(x)` gets `bool`, then inner `x` pops on `}`',
                  detail: 'RHS resolves before LHS enters the hash-stack; leaving the block restores outer `x: i64`.',
                },
                {
                  id: 'c',
                  label: 'Rejected by the name resolver because shadowing the same name with a different type violates ODR',
                  detail: 'One Definition Rule forbids two variables named `x` in the same function.',
                },
                {
                  id: 'd',
                  label: 'Resolved dynamically at runtime via the call stack frame pointer',
                  detail: 'Shadowed variables share one stack slot and inspect a runtime type tag.',
                },
              ]}
              correctId="b"
              explanation="In sequential statement scopes, the initializer `(x > 5)` is resolved BEFORE the new binding `x: bool` is pushed onto the hash-stack symbol table. Thus `(x > 5)` reads outer `x: i64`, `print(x)` sees inner `x: bool`, and exiting `}` pops `x: bool` via the undo trail—restoring outer `x: i64`. (ODR applies to cross-TU external linkage definitions, not local lexical shadowing!)"
            />
          ),
          notes: (
            <p>
              This exact rule makes idioms like <code>let x = parse(x);</code> safe and ergonomic
              without inventing <code>x1, x2, x3</code> variable names—while Static Single Assignment
              (SSA) later gives each distinct binding its own unique register/value version!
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
                    note: 'Comparison operator `>` verifies both operands have numeric type i64 and produces `bool`.',
                  },
                  {
                    label: 'T-If (Branch Unification)',
                    tex: '\\frac{\\Gamma \\vdash c : \\text{bool} \\quad \\Gamma \\vdash e_1 : \\tau \\quad \\Gamma \\vdash e_2 : \\tau}{\\Gamma \\vdash (\\text{if } c \\text{ then } e_1 \\text{ else } e_2) : \\tau}',
                    note: 'Both `then` (x : i64) and `else` (0 : i64) agree on τ = i64, so the whole `if` has type i64.',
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
                Notice how typing rules read like inference fractions: premises above the horizontal
                bar, conclusion below. When a compiler&apos;s recursive <code>check_expr(env, node)</code>{' '}
                walks the AST, it is literally constructing this derivation tree bottom-up/top-down
                and failing with a type mismatch if any rule&apos;s premise cannot be satisfied.
              </p>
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
                As Dunfield &amp; Krishnaswami (ACM CSUR 2021) survey, virtually all modern industrial
                type checkers (Rust&apos;s trait/type solver, Swift, TypeScript, Scala 3, Haskell&apos;s
                GHC OutsideIn) are bidirectional at their core, augmented with unification variables
                only inside local blocks.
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
                Memorize the one-line rule for function subtyping: <em>ask for less, promise more</em>.
                If a caller expects a callback <code>fn(Dog) -&gt; Animal</code>, you can safely
                supply <code>fn(Animal) -&gt; Dog</code> because your callback accepts a wider input
                (any <code>Animal</code>, including <code>Dog</code>) and returns a narrower output (a{' '}
                <code>Dog</code>, which is an <code>Animal</code>).
              </p>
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
                Notice how generics compilation ties directly to <strong>Topic 2 (Data Layout &amp; ABI)</strong>:
                type erasure only works cleanly when every erased type has the exact same physical
                size and calling convention (e.g., 1 machine word pointer in Java/OCaml). As soon
                as a language supports unboxed value structs of arbitrary sizes (Rust, C++, Swift),
                the compiler either monomorphizes per size/alignment or passes runtime layout witness
                tables!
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
              scenario="Assume `Admin <: User` (every Admin is a User). A framework exposes `register_hook(cb: fn(Admin) -> User)` and a caller holds `fn log_user(u: User) -> Admin` and `let mut admins: Vec<Admin> = vec![];`."
              prompt="Which statement about static type soundness is TRUE?"
              options={[
                {
                  id: 'a',
                  label: 'Passing `log_user` to `register_hook` must be REJECTED because `User` is wider than `Admin`',
                  detail: 'Function parameters are covariant, requiring the callback parameter to be a subtype of Admin.',
                },
                {
                  id: 'b',
                  label: 'Aliasing `&mut admins` as `&mut Vec<User>` is sound as long as the caller only pushes `Admin`s',
                  detail: 'The type checker proves runtime push arguments stay within Admin.',
                },
                {
                  id: 'c',
                  label: 'Bidirectional checking requires `|u| ...` to be type-erased at runtime to allow subtyping',
                  detail: 'Checking mode (⇐) only works for boxed GC languages.',
                },
                {
                  id: 'd',
                  label: 'Passing `log_user` to `register_hook` is SAFE (contravariant arg, covariant ret), while `&mut Vec<Admin> <: &mut Vec<User>` must be REJECTED',
                  detail: '`Admin <: User` satisfies contravariant input and covariant output; mutable Vec aliasing is invariant.',
                },
              ]}
              correctId="d"
              explanation="1) `register_hook` will invoke `cb` with an `Admin` and expects a `User` back. `log_user` accepts ANY `User` (so passing `Admin` is safe — contravariant argument: `Admin <: User`) and returns an `Admin` (valid wherever `User` is expected — covariant return: `Admin <: User`). 2) Conversely, `&mut Vec<Admin>` cannot coerce to `&mut Vec<User>` because a caller could `.push(guest_user)` into `admins`, violating type soundness!"
            />
          ),
          notes: (
            <p>
              With names resolved and types checked, every variable and expression has a static,
              verified type. Now Topic 2 lowers those abstract types into physical bytes, padding,
              CPU registers, and stack frames!
            </p>
          ),
        },
      ],
    },
  ],
};
