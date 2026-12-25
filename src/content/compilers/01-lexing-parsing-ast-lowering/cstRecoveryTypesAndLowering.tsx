import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { PrattAndLrParserLab } from './labs/PrattAndLrParserLab';

function RowanGreenRedTreeSvg() {
  return (
    <svg
      viewBox="0 0 840 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Rowan lossless Concrete Syntax Tree architecture showing immutable Green Tree structural sharing on the left and transient Red Tree cursor wrappers with parent pointers and absolute offsets on the right"
    >
      <defs>
        <marker
          id="comp-rowan-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker
          id="comp-red-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left: Immutable Green Tree */}
      <rect
        x="14"
        y="10"
        width="400"
        height="230"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--ok)"
        strokeWidth="1.7"
      />
      <text x="30" y="34" fontSize="12" fontWeight="700" fill="var(--ok)">
        A. Immutable Green Tree (Arc&lt;GreenNode&gt;, Relative Widths)
      </text>
      <text x="30" y="51" fontSize="10" fill="var(--text-muted)">
        No parent pointers, no absolute offsets → 100% cacheable &amp; shared across edits
      </text>

      <rect x="134" y="68" width="160" height="36" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="214" y="85" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        SOURCE_FILE
      </text>
      <text x="214" y="98" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        text_len = 13
      </text>

      <line x1="170" y1="104" x2="100" y2="140" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#comp-rowan-arr)" />
      <line x1="258" y1="104" x2="320" y2="140" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#comp-rowan-arr)" />

      <rect x="28" y="142" width="148" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="102" y="160" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        LET_STMT (len: 10)
      </text>
      <text x="102" y="176" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        "let" + WS + "x=1;"
      </text>

      <rect x="206" y="142" width="194" height="44" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="303" y="160" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        FN_DEF (len: 280)
      </text>
      <text x="303" y="176" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        Reused unchanged via Arc!
      </text>

      <text x="214" y="216" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Every whitespace, comment &amp; ERROR token is stored losslessly
      </text>

      {/* Right: Red Tree Cursor Facade */}
      <rect
        x="430"
        y="10"
        width="396"
        height="230"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--danger)"
        strokeWidth="1.7"
      />
      <text x="446" y="34" fontSize="12" fontWeight="700" fill="var(--danger)">
        B. Ephemeral Red Cursor (SyntaxNode = Green + Offset + Parent)
      </text>
      <text x="446" y="51" fontSize="10" fill="var(--text-muted)">
        Created lazily on demand during IDE / Language Server Protocol (LSP) queries
      </text>

      <rect x="454" y="72" width="348" height="48" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="628" y="92" textAnchor="middle" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        RedNode &#123; green: &amp;LET_STMT, offset: 0, parent: Root &#125;
      </text>
      <text x="628" y="109" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        Computes absolute TextRange [0..10) &amp; parent() upward traversal
      </text>

      <line x1="628" y1="120" x2="628" y2="148" stroke="var(--danger)" strokeWidth="1.6" markerEnd="url(#comp-red-arr)" />

      <rect x="454" y="150" width="348" height="70" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="468" y="170" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Panic-Mode Recovery Inside Lossless CST:
      </text>
      <text x="468" y="188" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1. Hit unexpected token → wrap in ERROR_NODE
      </text>
      <text x="468" y="205" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        2. Synchronize at FOLLOW set (";", "&#125;", "fn", "let")
      </text>
    </svg>
  );
}

export function AstToCfgLoweringSvg() {
  return (
    <svg
      viewBox="0 0 840 310"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Lowering a typed Abstract Syntax Tree for if (a && b) y = 1 else y = 2 into a Control-Flow Graph of five Basic Blocks BB0 through BB4 with explicit True, False, and Goto terminator edges"
    >
      <defs>
        <marker
          id="comp-cfg-ok"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker
          id="comp-cfg-warn"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker
          id="comp-cfg-goto"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: Typed AST */}
      <rect
        x="14"
        y="12"
        width="260"
        height="286"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--purple)"
        strokeWidth="1.7"
      />
      <text x="30" y="36" fontSize="12" fontWeight="700" fill="var(--purple)">
        A. Typed AST (Nested Tree)
      </text>
      <text x="30" y="53" fontSize="10" fill="var(--text-muted)">
        Short-circuit &amp;&amp; hidden inside Expr
      </text>

      <rect x="28" y="68" width="232" height="114" rx="7" fill="var(--bg-code)" stroke="var(--border)" />
      <text x="40" y="88" fontSize="10.8" fontFamily="var(--font-mono)" fill="var(--text)">
        IfStmt &#123;
      </text>
      <text x="52" y="106" fontSize="10.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        cond: And(a: bool, b: bool),
      </text>
      <text x="52" y="124" fontSize="10.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        then: Assign(y, 1: i32),
      </text>
      <text x="52" y="142" fontSize="10.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        else: Assign(y, 2: i32),
      </text>
      <text x="40" y="160" fontSize="10.8" fontFamily="var(--font-mono)" fill="var(--text)">
        &#125;
      </text>

      <rect x="28" y="196" width="232" height="86" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="40" y="216" fontSize="10.4" fontWeight="700" fill="var(--purple)">
        Why Lower AST → CFG?
      </text>
      <text x="40" y="234" fontSize="9.6" fill="var(--text-secondary)">
        1. Short-circuit &amp;&amp; cannot evaluate b
      </text>
      <text x="40" y="250" fontSize="9.6" fill="var(--text-secondary)">
        eagerly if a is false (side effects!).
      </text>
      <text x="40" y="266" fontSize="9.6" fill="var(--text-secondary)">
        2. Dataflow &amp; SSA (Ch 2) need explicit edges.
      </text>

      {/* Right: Control-Flow Graph (Basic Blocks) */}
      <rect
        x="292"
        y="12"
        width="534"
        height="286"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--accent)"
        strokeWidth="1.7"
      />
      <text x="310" y="36" fontSize="12" fontWeight="700" fill="var(--accent)">
        B. Lowered Control-Flow Graph (CFG): Basic Blocks + Terminators
      </text>

      {/* BB0 */}
      <rect x="316" y="54" width="160" height="46" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="396" y="73" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        BB0 (Entry)
      </text>
      <text x="396" y="90" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        br a ? BB1 : BB3
      </text>

      {/* Edge BB0 -> BB1 (True) */}
      <line x1="476" y1="77" x2="574" y2="77" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#comp-cfg-ok)" />
      <rect x="498" y="58" width="52" height="16" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="524" y="69" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        a == T
      </text>

      {/* BB1 */}
      <rect x="578" y="54" width="180" height="46" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="668" y="73" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        BB1 (Short-Circuit)
      </text>
      <text x="668" y="90" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        br b ? BB2 : BB3
      </text>

      {/* Edge BB0 -> BB3 (False) */}
      <line x1="396" y1="100" x2="396" y2="152" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#comp-cfg-warn)" />
      <rect x="318" y="116" width="58" height="16" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="347" y="127" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        a == F
      </text>

      {/* Edge BB1 -> BB3 (b == F) */}
      <line x1="608" y1="100" x2="472" y2="156" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="4 2" markerEnd="url(#comp-cfg-warn)" />
      <rect x="492" y="116" width="58" height="16" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="521" y="127" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        b == F
      </text>

      {/* Edge BB1 -> BB2 (b == T) */}
      <line x1="688" y1="100" x2="688" y2="152" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#comp-cfg-ok)" />
      <rect x="700" y="116" width="58" height="16" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="729" y="127" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        b == T
      </text>

      {/* BB3 (Else) */}
      <rect x="316" y="156" width="160" height="46" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="396" y="175" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        BB3 (Else)
      </text>
      <text x="396" y="192" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        y = 2; goto BB4
      </text>

      {/* BB2 (Then) */}
      <rect x="608" y="156" width="160" height="46" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="688" y="175" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        BB2 (Then)
      </text>
      <text x="688" y="192" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        y = 1; goto BB4
      </text>

      {/* Edges into BB4 */}
      <line x1="396" y1="202" x2="476" y2="238" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#comp-cfg-goto)" />
      <line x1="688" y1="202" x2="608" y2="238" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#comp-cfg-goto)" />

      {/* BB4 (Merge) */}
      <rect x="444" y="240" width="196" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="542" y="259" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        BB4 (Join / Merge)
      </text>
      <text x="542" y="275" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        φ-node candidate in Ch 2 SSA!
      </text>
    </svg>
  );
}

export const cstRecoveryTypesAndLoweringTopic: Topic = {
  id: 'cst-recovery-types-and-lowering',
  number: '1.2',
  title: 'Lossless CSTs, Type Inference & CFG Lowering',
  summary:
    'Resilient panic-mode error recovery with Rowan lossless Concrete Syntax Trees, lexical symbol resolution, Bidirectional and Hindley–Milner type inference, lowering ASTs to Typed IR + Control-Flow Graphs, SOTA frontend architectures, and an interactive parser lab.',
  status: 'ready',
  sections: [
    {
      id: 'rowan-csts-and-type-inference',
      number: '1.2.1',
      title: 'Error Recovery, Rowan Lossless CSTs & Bidirectional / HM Typing',
      depth: 'internals',
      summary:
        'Recover cleanly from syntax errors without halting, preserve full source trivia using Rowan Green–Red Concrete Syntax Trees, resolve lexical scopes, and infer principal types via Bidirectional checking and Hindley–Milner unification.',
      prerequisites: ['Section 1.1.2 (LL(k), Pratt & LR(1)/LALR Parsing)'],
      terms: [
        'Panic-Mode Recovery',
        'Rowan Green–Red CST',
        'Bidirectional Type Checking',
        'Hindley–Milner (HM) Inference',
        'Robinson Unification & Occurs Check',
      ],
      slides: [
        {
          id: 'panic-recovery-and-rowan-cst',
          title: 'Panic-Mode Recovery & Rowan Lossless Concrete Syntax Trees (CSTs)',
          subtitle:
            'Synchronizing broken token streams on statement anchors and preserving every byte of trivia in immutable Green–Red trees',
          tag: 'Internals · IDE & Resilient Parsing',
          fragments: 2,
          takeaway:
            'Rowan decouples immutable relative-offset Green trees (shared across edits) from lazy parent-pointing Red cursors, letting parsers wrap malformed tokens in ERROR nodes and resume cleanly.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <RowanGreenRedTreeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Panic-Mode Synchronization</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      When a user types incomplete code in an Integrated Development Environment
                      (IDE), aborting on the first syntax error blinds autocomplete.{' '}
                      <strong>Panic-mode recovery</strong> wraps unexpected tokens in an{' '}
                      <code>ERROR</code> node and skips until a synchronization set (
                      <code>;</code>, <code>&#125;</code>, <code>fn</code>, <code>let</code>) so
                      later functions still parse and type-check!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why Green–Red Trees (Roslyn / Rowan)?
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Storing parent pointers or absolute byte offsets inside immutable AST nodes
                      invalidates the <em>entire</em> tree whenever a keystroke shifts offsets at
                      byte 10. Storing only <strong>relative widths</strong> in Green nodes lets
                      unchanged functions stay structurally shared across keystrokes.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Originally popularized by C#&apos;s Roslyn compiler and implemented in Rust as{' '}
                <code>rowan</code> (powering <code>rust-analyzer</code>), Green–Red trees solve a
                classic immutable data structure dilemma: how to support both O(1) structural
                sharing and upward <code>node.parent()</code> navigation.
              </p>
              <Callout kind="production" title="Lossless Round-Trip Invariant">
                Walking every leaf token of a Rowan Concrete Syntax Tree (CST) and concatenating
                their text reproduces the exact input file byte-for-byte—making code formatters,
                automated refactors, and Language Server Protocol (LSP) quick-fixes preserve
                comments automatically.
              </Callout>
            </>
          ),
          terms: ['Panic-Mode Recovery', 'Rowan Green–Red CST'],
        },
        {
          id: 'symbol-resolution-and-bidirectional-typing',
          title: 'Symbol Resolution & Bidirectional Type Checking',
          subtitle:
            'Resolving lexical scopes via environment stacks, then alternating Type Synthesis (⇒) and Type Checking (⇐)',
          tag: 'Internals · Scopes & Local Inference',
          fragments: 0,
          takeaway:
            'Bidirectional type checking splits rules into Synthesis (infer type bottom-up from an expression) and Checking (push a known expected type top-down into lambdas and literals).',
          visual: (
            <Derivation
              title="Bidirectional Typing Rules: Synthesis (⇒) vs. Checking (⇐)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Lexical Name Resolution (Scope Lookup)',
                  tex: '\\frac{(x : \\tau) \\in \\Gamma}{\\Gamma \\vdash x \\Rightarrow \\tau}',
                  note: 'Symbol resolution walks the lexical scope stack Γ (innermost block → function → module) to bind each identifier use to its unique DefId and declared type τ.',
                },
                {
                  label: 'Function Application Synthesis (⇒)',
                  tex: '\\frac{\\Gamma \\vdash f \\Rightarrow A \\to B \\qquad \\Gamma \\vdash e \\Leftarrow A}{\\Gamma \\vdash f(e) \\Rightarrow B}',
                  note: 'Synthesize the callee’s function type A → B, then switch to CHECKING mode (⇐ A) on the argument e—propagating expected types inward!',
                },
                {
                  label: 'Lambda Checking Without Annotations (⇐)',
                  tex: '\\frac{\\Gamma, x : A \\vdash \\text{body} \\Leftarrow B}{\\Gamma \\vdash (\\lambda x.\\, \\text{body}) \\Leftarrow A \\to B}',
                  note: 'Because the caller pushed expected type A → B downward, the parameter x needs zero type annotation inside callbacks like items.map(|x| x + 1)!',
                },
                {
                  label: 'Mode Switch via Annotation / Subsumption',
                  tex: '\\frac{\\Gamma \\vdash e \\Rightarrow \\tau \\quad \\tau = \\sigma}{\\Gamma \\vdash e \\Leftarrow \\sigma} \\qquad \\frac{\\Gamma \\vdash e \\Leftarrow \\tau}{\\Gamma \\vdash (e : \\tau) \\Rightarrow \\tau}',
                  note: 'Checking falls back to synthesis + equality check, while an explicit type ascription (e : τ) switches from checking back to synthesis.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Why do modern languages (Rust, TypeScript, Scala, Swift) rely heavily on{' '}
                <strong>Bidirectional Type Checking</strong> instead of pure bottom-up inference?
              </p>
              <ul>
                <li>
                  <strong>Predictable error locality:</strong> When a programmer writes{' '}
                  <code>let x: i32 = &quot;hi&quot;;</code>, checking pushes <code>i32</code> into
                  the literal and pinpoints the exact offending subexpression rather than failing at
                  a distant unification site.
                </li>
                <li>
                  <strong>Supports advanced type features:</strong> Higher-rank polymorphism,
                  subtyping, and Rust trait method dispatch break pure global unification, whereas
                  bidirectional propagation handles local type flow predictably.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Local Type Inference',
              authors: 'Pierce, B. C. & Turner, D. N.',
              venue: 'ACM TOPLAS, 22(1), pp. 1–44',
              year: 2000,
              note: 'Formalizes bidirectional type synthesis (⇒) and checking (⇐) with local constraint propagation.',
            },
          ],
          terms: ['Bidirectional Type Checking'],
        },
        {
          id: 'hindley-milner-unification',
          title: 'Hindley–Milner (HM) Type Inference & Robinson Unification',
          subtitle:
            'Inferring most-general polymorphic types with fresh type variables, let-generalization, and the occurs check',
          tag: 'Internals · Algorithm W / HM',
          fragments: 0,
          takeaway:
            'Hindley–Milner (HM) generates fresh type variables and equates structural shapes via Robinson unification, while the occurs check rejects cyclic infinite types like α = α → β.',
          visual: (
            <StateTrace
              title="Hindley–Milner Inference & Unification Trace: fn f x => f(x + 1)"
              columns={['Inference State', 'Active Binding / Constraint', 'Unifier / Check']}
              steps={[
                {
                  label: 'Allocate Fresh Vars',
                  status: 'normal',
                  summary: 'Assign fresh unknown type variables α to parameter f and β to parameter x in context Γ.',
                  state: {
                    'Γ (Environment)': '{ f : α,  x : β }',
                    'Constraint Queue': '(empty)',
                    'Substitution θ': '{}',
                    'Occurs Check': 'N/A',
                  },
                },
                {
                  label: 'Check x + 1',
                  status: 'normal',
                  summary: 'Operator (+) requires (Int, Int) → Int; unifies β with Int so x : Int.',
                  state: {
                    'Γ (Environment)': '{ f : α,  x : β }',
                    'Constraint Queue': 'β ~ Int',
                    'Substitution θ': '{ β ↦ Int }',
                    'Occurs Check': 'Int has no vars ✓',
                  },
                },
                {
                  label: 'Infer Call f(x + 1)',
                  status: 'normal',
                  summary: 'Allocate return variable γ for f(x + 1); unify f’s type α with (Int → γ).',
                  state: {
                    'Γ (Environment)': '{ f : α,  x : Int }',
                    'Constraint Queue': 'α ~ (Int → γ)',
                    'Substitution θ': '{ β ↦ Int, α ↦ (Int → γ) }',
                    'Occurs Check': 'α ∉ FV(Int → γ) ✓',
                  },
                },
                {
                  label: 'Generalize Principal Type',
                  status: 'ok',
                  summary: 'Compose θ over (α → β → γ) and quantify free var γ: ∀γ. (Int → γ) → Int → γ.',
                  state: {
                    'Γ (Environment)': 'λf. λx. f(x + 1)',
                    'Principal Type': '∀γ. (Int → γ) → Int → γ',
                    'Substitution θ': '{ β ↦ Int, α ↦ (Int → γ) }',
                    'Occurs Check': 'Self-app x(x) rejected (α ∉ FV(α→γ)) ✓',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                In <strong>Hindley–Milner (HM)</strong> (Algorithm W / J, powering OCaml, Haskell,
                SML, and Rust&apos;s intra-function inference), type inference computes a{' '}
                <em>principal type</em>—the single most general type scheme from which all valid
                concrete types instantiate.
              </p>
              <ul>
                <li>
                  <strong>Let-Polymorphism:</strong> Only <code>let</code>-bound definitions
                  generalize free type variables (<code>∀α. α → α</code>), whereas lambda-bound
                  parameters remain monomorphic inside a function body—keeping HM decidable!
                </li>
                <li>
                  <strong>Why the Occurs Check matters:</strong> Before binding{' '}
                  <code>α ↦ τ</code>, unification checks whether <code>α ∈ FV(τ)</code>. Without
                  that check, <code>fn x =&gt; x(x)</code> unifies <code>α = α → β</code>, creating a
                  cyclic infinite type graph that hangs type-printing or breaks soundness!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'A Theory of Type Polymorphism in Programming',
              authors: 'Milner, R.',
              venue: 'Journal of Computer and System Sciences, 17(3), pp. 348–375',
              year: 1978,
              note: 'Introduces Algorithm W, let-polymorphism, and principal type soundness.',
            },
            {
              label: 'Principal Type-Schemes for Functional Programs',
              authors: 'Damas, L. & Milner, R.',
              venue: 'ACM POPL, pp. 207–212',
              year: 1982,
              note: 'Proves syntactic completeness of Damas–Milner type inference.',
            },
          ],
          terms: ['Hindley–Milner (HM) Inference', 'Robinson Unification & Occurs Check'],
        },
        {
          id: 'check-rowan-and-hm-typing',
          title: 'Diagnostic Check: Lossless CSTs, Bidirectional & HM Inference',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.2.1',
          fragments: 0,
          takeaway:
            'Green nodes omit parent pointers and absolute offsets so subtrees share across edits; HM unification uses the occurs check to forbid cyclic infinite types like α = α → β.',
          visual: (
            <CheckQuestion
              scenario="An IDE edits byte 12 inside a 5,000-line file backed by a Rowan Green–Red CST, while the type checker unifies an expression `f(f)` where `f : α`."
              prompt="Why can Rowan reuse unchanged Green subtrees after the edit, and why does Hindley–Milner unification reject `f(f)`?"
              options={[
                {
                  id: 'a',
                  label: 'Green nodes store absolute spans and patch diffs; HM rejects non-linear names',
                  detail: 'Each Green subtree updates its offset field in place during red cursor traversal.',
                },
                {
                  id: 'b',
                  label: 'Green nodes hold mutable parent links; HM rejects f(f) via let-generalization',
                  detail: 'Unifying two lambda parameters always fails unless annotated explicitly.',
                },
                {
                  id: 'c',
                  label: 'Green nodes store only relative widths; HM occurs check rejects α = α → β',
                  detail: 'Red cursors compute absolute offsets lazily while unification blocks cyclic types.',
                },
                {
                  id: 'd',
                  label: 'Green nodes drop trivia to shrink trees; HM occurs check forces α to become Int',
                  detail: 'Discarding comments lets the parser skip reparsing untouched declarations.',
                },
              ]}
              correctId="c"
              explanation="Rowan Green nodes store only relative byte widths and no parent pointers, so unchanged functions remain shared via reference counting even when earlier bytes shift; Red cursors compute absolute offsets lazily on demand. In Hindley–Milner, `f(f)` forces `α = α → β`, which the occurs check (`α ∈ FV(α → β)`) rejects to prevent infinite cyclic types."
            />
          ),
          notes: (
            <p>
              Combining lossless Green–Red CSTs for IDE editing with local bidirectional +
              Hindley–Milner inference gives both instant incremental reparsing and minimal
              boilerplate type annotations.
            </p>
          ),
        },
      ],
    },
    {
      id: 'ast-to-ir-cfg-and-sota-frontends',
      number: '1.2.2',
      title: 'AST → Typed IR + CFG Lowering, SOTA Frontends & Interactive Lab',
      depth: 'sota',
      summary:
        'Lower high-level typed ASTs into explicit Basic Blocks and Control-Flow Graph (CFG) edges, examine State-of-the-Art (SOTA) incremental query frontends and memory layouts, practice Pratt vs. LR(1) in the interactive POE lab, and synthesize Chapter 1.',
      prerequisites: ['Section 1.2.1 (Rowan Lossless CSTs & Type Inference)'],
      terms: [
        'Basic Block (BB)',
        'Control-Flow Graph (CFG)',
        'High-Level / Mid-Level IR (HIR / MIR)',
        'Incremental Query Compiler (Salsa)',
      ],
      slides: [
        {
          id: 'ast-to-typed-ir-cfg-lowering',
          title: 'Lowering Typed AST → High-Level IR (HIR) & Control-Flow Graph (CFG)',
          subtitle:
            'Flattening nested expressions, short-circuit booleans (&& / ||), and loops into Basic Blocks (BBs) and explicit branch terminators',
          tag: 'SOTA · IR & CFG Lowering',
          fragments: 2,
          takeaway:
            'Lowering converts tree-structured AST control flow into single-entry, single-exit Basic Blocks (BBs) connected by explicit branch/goto terminators—the direct foundation for Ch 2 SSA.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <AstToCfgLoweringSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Anatomy of a Basic Block (BB)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A <strong>Basic Block (BB)</strong> is a straight-line sequence of typed
                      instructions with <em>one entry point</em> (first instruction) and{' '}
                      <em>one exit terminator</em> (<code>br</code>, <code>switch</code>,{' '}
                      <code>goto</code>, or <code>ret</code>). No jumps land in the middle, and no
                      branches leave early.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Why Desugar AST → HIR → MIR/CFG?
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Desugaring <code>for</code> loops, <code>match</code> patterns, and{' '}
                      <code>&amp;&amp;</code>/<code>||</code> through <strong>High-Level IR
                      (HIR)</strong> into a small <strong>Mid-Level Intermediate Representation
                      (MIR)</strong> CFG means Chapter 2&apos;s Static Single Assignment (SSA)
                      passes and borrow/liveness checks only handle ~5 control-flow primitives
                      instead of 40 AST constructs!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how lowering <code>if (a &amp;&amp; b)</code> introduces an extra basic block{' '}
                <code>BB1</code> so <code>b</code> is never evaluated if <code>a</code> is false.
                The exact same CFG-building algorithm handles <code>while</code>, <code>break</code>,{' '}
                <code>continue</code>, and short-circuiting <code>||</code> simply by maintaining a
                stack of current loop header/exit block IDs!
              </p>
              <Callout kind="invariant" title="Bridge to Chapter 2 (SSA & Dominance)">
                In Chapter 2, every join point like <code>BB4</code> becomes the target of
                dominance-frontier computation and <code>φ</code>-node (or block-argument) insertion
                so every variable has a single static definition.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Engineering a Compiler (3rd Edition)',
              authors: 'Cooper, K. D. & Torczon, L.',
              venue: 'Morgan Kaufmann',
              year: 2022,
              note: 'Chapters 5 & 7 cover Intermediate Representations, AST-to-CFG construction, and short-circuit boolean lowering.',
            },
          ],
          terms: ['Basic Block (BB)', 'Control-Flow Graph (CFG)', 'High-Level / Mid-Level IR (HIR / MIR)'],
        },
        {
          id: 'sota-frontends-diagnostics-and-throughput',
          title: 'State of the Art: Compact Spans, Parallel Lexing & Query Frontends',
          subtitle:
            'How Clang SourceLocation bitpacking, rust-analyzer Salsa queries, and arena-allocated IRs keep frontend memory tight',
          tag: 'SOTA · Production Engineering',
          fragments: 0,
          takeaway:
            'Production frontends store source locations in 32-bit packed integers, allocate AST/IR nodes in contiguous typed arenas (indices instead of Box pointers), and memoize per-file queries.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Per-Token / Per-Location Memory Footprint Across Frontend Designs (Bytes)"
                defaultScale="linear"
                items={[
                  {
                    label: 'Clang SourceLocation (32-bit packed ID)',
                    sublabel: 'Single u32 encodes FileID + byte offset + macro bit',
                    value: 4,
                    displayValue: '4 B / loc',
                    tone: 'ok',
                  },
                  {
                    label: 'Zero-Copy Token { kind, start, len }',
                    sublabel: 'u16 kind + u32 offset + u32 len into immutable UTF-8 buffer',
                    value: 12,
                    displayValue: '12 B / token',
                    tone: 'accent',
                  },
                  {
                    label: 'Rowan GreenToken (Interned + Arc)',
                    sublabel: 'Lossless CST leaf sharing common keywords/whitespace',
                    value: 16,
                    displayValue: '~16 B / unique',
                    tone: 'teal',
                  },
                  {
                    label: 'Naive Heap Token (String + PathBuf + Line/Col)',
                    sublabel: 'Per-token heap allocation + pointer chasing + string copy',
                    value: 64,
                    displayValue: '64+ B / token',
                    tone: 'danger',
                  },
                ]}
                footnote="Smaller token/AST representations fit inside L1/L2 caches and eliminate millions of allocator free() calls."
              />
              <Callout kind="production" title="Incremental Demand-Driven Compilers (Salsa / rustc)">
                Instead of running monolithic Lex → Parse → TypeCheck passes across an entire
                project on every keystroke, modern compilers (<code>rustc</code> queries,{' '}
                <code>rust-analyzer</code> via Salsa, TypeScript) memoize pure functions{' '}
                <code>parse(file_id) → GreenTree</code> and <code>type_of(def_id) → Ty</code>.
                Editing whitespace inside one function changes its Green node but preserves its
                function-signature query result—cutting off downstream re-typechecking in O(1)!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Two low-level systems invariants separate toy parsers from production compilers:
              </p>
              <ul>
                <li>
                  <strong>Arena / Index Trees over Heap Pointers:</strong> Storing AST/IR nodes in a
                  contiguous <code>Vec&lt;Node&gt;</code> addressed by 32-bit <code>NodeId(u32)</code>{' '}
                  halves pointer size on 64-bit CPUs, packs siblings into 64-byte cache lines, and
                  frees the entire AST in one <code>O(1)</code> arena drop.
                </li>
                <li>
                  <strong>SIMD Scanning + Parallel File Lexing:</strong> Because lexing and parsing
                  each translation unit have zero cross-file dependencies (outside C preprocessor
                  includes), Go, Rust, and modern build tools lex/parse files in parallel across all
                  CPU cores before merging symbol tables.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Parsing Gigabytes of JSON per Second',
              authors: 'Langdale, G. & Lemire, D.',
              venue: 'The VLDB Journal, 28(6), pp. 941–960',
              year: 2019,
              note: 'Demonstrates SIMD bitmask scanning and compact structural tape representations.',
            },
            {
              label: 'Engineering a Compiler (3rd Edition)',
              authors: 'Cooper, K. D. & Torczon, L.',
              venue: 'Morgan Kaufmann',
              year: 2022,
              note: 'Discusses symbol table scoping, arena allocation, and frontend engineering.',
            },
          ],
          terms: ['Incremental Query Compiler (Salsa)'],
        },
        {
          id: 'pratt-and-lr-parser-lab',
          title: 'Interactive Lab: Pratt Binding Power vs. LR(1)/LALR(1) Shift-Reduce',
          subtitle:
            'Predict → Observe → Explain (POE) across asymmetric Pratt precedence climbing and LR(1) conflict resolution',
          tag: 'Interactive Lab · POE',
          fragments: 0,
          takeaway:
            'Pratt binding powers (lbp, rbp) and LR(1) shift-reduce precedence rules construct identical syntax trees through two dual mechanisms: recursive threshold climbing vs. stack handle reduction.',
          visual: <PrattAndLrParserLab />,
          notes: (
            <p>
              Start every preset at <strong>Step 0 (0. Predict)</strong> before clicking{' '}
              <strong>Next</strong>: compare how Pratt&apos;s asymmetric <code>(lbp, rbp)</code>{' '}
              pairs handle left/right associativity (Presets 1–2) against how LR(1)/LALR(1)
              automatons resolve Dangling-Else and operator precedence Shift-Reduce conflicts by
              choosing <code>SHIFT</code> over premature <code>REDUCE</code> (Presets 3–4).
            </p>
          ),
        },
        {
          id: 'check-lowering-and-frontend-synthesis',
          title: 'Diagnostic Check: AST → Typed IR + CFG Lowering',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.2.2',
          fragments: 0,
          takeaway:
            'Short-circuit operators (&&, ||) require explicit conditional branch Basic Blocks during AST-to-CFG lowering, turning nested trees into single-entry, single-exit blocks ready for Ch 2 SSA.',
          visual: (
            <CheckQuestion
              scenario="A language frontend lowers `if (ptr != null && ptr.len > 0) { x = 1; } else { x = 2; }` from a typed AST into Basic Blocks (BBs) of a Control-Flow Graph (CFG)."
              prompt="Why must `&&` create a separate conditional Basic Block for `ptr.len > 0` instead of emitting both comparisons inside BB0?"
              options={[
                {
                  id: 'a',
                  label: 'Pratt binding powers require two basic blocks per binary operator',
                  detail: 'Every binary AST node lowers to a dedicated branch block in MIR.',
                },
                {
                  id: 'b',
                  label: 'Rowan Green trees cannot store boolean expressions in a single node',
                  detail: 'Green nodes split logical operators across separate text ranges.',
                },
                {
                  id: 'c',
                  label: 'Hindley-Milner unification forbids bool inside the entry Basic Block',
                  detail: 'Entry blocks only accept integer comparisons before type lowering.',
                },
                {
                  id: 'd',
                  label: 'Short-circuit semantics forbid evaluating ptr.len when ptr is null',
                  detail: 'Splitting BB0 -> BB1 guarantees ptr.len executes only on the true edge.',
                },
              ]}
              correctId="d"
              explanation="Logical `&&` is short-circuiting control flow, not an eager arithmetic instruction! Evaluating `ptr.len > 0` eagerly inside `BB0` when `ptr == null` would cause a null-pointer dereference. Lowering `&&` emits `BB0` (`br (ptr != null) ? BB1 : BB3`) and places `ptr.len > 0` strictly inside `BB1`."
            />
          ),
          notes: (
            <p>
              With your source bytes safely scanned, parsed into a lossless CST/AST, type-checked,
              and lowered into Basic Blocks and CFG edges, you are ready for{' '}
              <strong>Chapter 2: SSA IR, Dominance Frontiers &amp; Dataflow Optimizations</strong>!
            </p>
          ),
        },
      ],
    },
  ],
};
