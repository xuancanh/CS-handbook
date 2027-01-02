import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';
import { SubstitutionAlphaHygieneLab } from './labs/SubstitutionAlphaHygieneLab';

function FreeVsBoundAstSvg() {
  return (
    <svg
      viewBox="0 0 820 242"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Abstract Syntax Tree of (λx. x + y) + (λy. y + x) showing bound occurrences wired to enclosing binders and free occurrences escaping upward"
    >
      <defs>
        <marker id="fv-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="fv-arr-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
        </marker>
      </defs>

      <rect x="12" y="8" width="796" height="226" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Lexical Binding Is Tree-Scoped: (λx. x + y) + (λy. y + x)
      </text>
      <text x="28" y="46" fontSize="9.8" fill="var(--text-muted)">
        Left x and right y are Bound Variables (BV); left y and right x have NO enclosing binder (Free Variables, FV)
      </text>

      {/* Root Add */}
      <rect x="378" y="56" width="64" height="26" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="410" y="73" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Add (+)
      </text>

      <line x1="410" y1="82" x2="215" y2="104" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="410" y1="82" x2="605" y2="104" stroke="var(--border-strong)" strokeWidth="1.6" />

      {/* Left Subtree λx. x + y */}
      <rect x="175" y="104" width="80" height="28" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="215" y="122" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        λx. (bind)
      </text>
      <line x1="215" y1="132" x2="215" y2="150" stroke="var(--border-strong)" strokeWidth="1.5" />
      <rect x="195" y="150" width="40" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="215" y="166" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        +
      </text>
      <line x1="215" y1="174" x2="145" y2="194" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="215" y1="174" x2="285" y2="194" stroke="var(--border-strong)" strokeWidth="1.5" />

      {/* Binding arc left x */}
      <path d="M 175 118 C 82 130, 82 192, 118 206" fill="none" stroke="var(--ok)" strokeWidth="2" strokeDasharray="4 3" markerEnd="url(#fv-arr-ok)" />
      <text x="72" y="164" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        binds x
      </text>

      <rect x="113" y="194" width="64" height="26" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="145" y="211" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        x (BV)
      </text>

      <rect x="253" y="194" width="64" height="26" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="285" y="211" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        y (FV)
      </text>

      {/* Right Subtree λy. y + x */}
      <rect x="565" y="104" width="80" height="28" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="605" y="122" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        λy. (bind)
      </text>
      <line x1="605" y1="132" x2="605" y2="150" stroke="var(--border-strong)" strokeWidth="1.5" />
      <rect x="585" y="150" width="40" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="605" y="166" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        +
      </text>
      <line x1="605" y1="174" x2="535" y2="194" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="605" y1="174" x2="675" y2="194" stroke="var(--border-strong)" strokeWidth="1.5" />

      {/* Binding arc right y */}
      <path d="M 565 118 C 472 130, 472 192, 508 206" fill="none" stroke="var(--teal)" strokeWidth="2" strokeDasharray="4 3" markerEnd="url(#fv-arr-teal)" />
      <text x="462" y="164" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        binds y
      </text>

      <rect x="503" y="194" width="64" height="26" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="535" y="211" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        y (BV)
      </text>

      <rect x="643" y="194" width="64" height="26" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="675" y="211" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        x (FV)
      </text>
    </svg>
  );
}

function AlphaEquivalenceWiringSvg() {
  return (
    <svg
      viewBox="0 0 820 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Binder wiring diagrams showing λx. x + 1 is alpha-equivalent to λy. y + 1 because wiring matches, while λx. x + y is NOT alpha-equivalent to λy. y + y"
    >
      <defs>
        <marker id="alp-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="alp-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left: Valid α-Equivalence */}
      <rect x="12" y="10" width="388" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        A. Valid α-Equivalence: λx. (x + 1) ≡_α λy. (y + 1)
      </text>
      <text x="28" y="48" fontSize="9.6" fill="var(--text-muted)">
        Identical binder-to-occurrence wiring (y is fresh!)
      </text>

      {/* Term 1 */}
      <rect x="34" y="66" width="146" height="94" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="107" y="88" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        λx.  (x  +  1)
      </text>
      <path d="M 67 94 C 67 124, 96 124, 96 96" fill="none" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#alp-arr-ok)" />
      <text x="107" y="142" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        param 0 → left addend
      </text>

      <text x="206" y="116" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--ok)">
        ≡_α
      </text>

      {/* Term 2 */}
      <rect x="232" y="66" width="146" height="94" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="305" y="88" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        λy.  (y  +  1)
      </text>
      <path d="M 265 94 C 265 124, 294 124, 294 96" fill="none" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#alp-arr-ok)" />
      <text x="305" y="142" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        param 0 → left addend
      </text>

      <text x="206" y="190" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Same function: add 1 to argument ✓
      </text>

      {/* Right: Invalid α-Renaming */}
      <rect x="420" y="10" width="388" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        B. Illegal Renaming: λx. (x + y) ≢_α λy. (y + y)
      </text>
      <text x="436" y="48" fontSize="9.6" fill="var(--text-muted)">
        y ∈ FV(x + y)! Renaming λx → λy captures free y
      </text>

      {/* Term 1 */}
      <rect x="442" y="66" width="146" height="94" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="515" y="88" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        λx.  (x  +  y)
      </text>
      <path d="M 475 94 C 475 122, 504 122, 504 96" fill="none" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#alp-arr-ok)" />
      <text x="515" y="142" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--warn)">
        y is FREE (outer env)
      </text>

      <text x="614" y="116" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--danger)">
        ≠
      </text>

      {/* Term 2 (Broken) */}
      <rect x="640" y="66" width="146" height="94" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="713" y="88" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        λy.  (y  +  y)
      </text>
      <path d="M 673 94 C 673 122, 702 122, 702 96" fill="none" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#alp-arr-danger)" />
      <path d="M 673 94 C 673 136, 738 136, 738 96" fill="none" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#alp-arr-danger)" />
      <text x="713" y="150" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        BOTH y&apos;s captured!
      </text>

      <text x="614" y="190" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Meaning corrupted from (+ y) to (× 2)! ✗
      </text>
    </svg>
  );
}

function DeBruijnTreeSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="De Bruijn indices encoding binder distance so alpha-equivalent expressions collapse into the single nameless tree λ. λ. (1 + 0)"
    >
      <defs>
        <marker id="db-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: Two Named α-equivalent terms */}
      <rect x="12" y="10" width="320" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11.2" fontWeight="700" fill="var(--text)">
        1. Named ASTs (Different Tokens)
      </text>

      <rect x="28" y="48" width="288" height="62" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="42" y="70" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        λx. λy. (x + y)
      </text>
      <text x="42" y="92" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        x skips 1 inner λ (1), y is nearest (0)
      </text>

      <rect x="28" y="124" width="288" height="62" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="42" y="146" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        λa. λb. (a + b)
      </text>
      <text x="42" y="168" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        a skips 1 inner λ (1), b is nearest (0)
      </text>

      <text x="172" y="205" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        String comparison says &quot;x&quot; ≠ &quot;a&quot;!
      </text>

      <line x1="334" y1="80" x2="378" y2="112" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#db-arr)" />
      <line x1="334" y1="152" x2="378" y2="120" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#db-arr)" />

      {/* Right: Canonical Nameless De Bruijn Tree + Shifting */}
      <rect x="384" y="10" width="424" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="400" y="32" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        2. Single Canonical De Bruijn AST: λ. λ. (1 + 0)
      </text>

      <rect x="404" y="50" width="174" height="148" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="491" y="74" textAnchor="middle" fontSize="12.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        λ.  λ.  ( 1 + 0 )
      </text>
      <rect x="410" y="90" width="162" height="42" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="491" y="108" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        1 → outer λ (1 hop past)
      </text>
      <text x="491" y="123" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        0 → inner λ (nearest)
      </text>
      <text x="491" y="160" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        α-equivalence = O(n) ==
      </text>
      <text x="491" y="178" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Zero α-renaming needed!
      </text>

      {/* Shifting Box */}
      <rect x="594" y="50" width="198" height="148" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="693" y="72" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Capture-Free Shifting ↑¹
      </text>
      <text x="606" y="96" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Outside λ: free y = idx 0
      </text>
      <text x="606" y="116" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Push inside inner λ.:
      </text>
      <text x="606" y="136" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        (λ. 1 + 0)[0 := y₀]
      </text>
      <text x="606" y="156" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        = λ. (↑¹(0) + 0)
      </text>
      <text x="606" y="176" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        = λ. (1 + 0)  ✓
      </text>
    </svg>
  );
}

const HYGIENIC_MACROS_CODE = `// 1. UNHYGIENIC C PREPROCESSOR (Broken on SWAP(tmp, x)!):
// #define SWAP(a, b) do { int tmp = a; a = b; b = tmp; } while (0)
// Calling SWAP(tmp, x) expands to:
//   int tmp = tmp; tmp = x; x = tmp;   <-- inner "tmp" CAPTURES caller's "tmp"!

// 2. HYGIENIC RUST macro_rules! (Capture-Avoiding on AST Token Trees):
macro_rules! swap {
    ($a:expr, $b:expr) => {{
        let tmp = $a; // Stamped with macro def-site SyntaxContext (#macro)
        $a = $b;      // $a and $b retain caller's SyntaxContext (#call)
        $b = tmp;     // Resolves strictly to #macro's tmp, NEVER caller's!
    }};
}

fn demo() {
    let (mut tmp, mut x) = (10, 20);
    swap!(tmp, x); // Cleanly yields tmp == 20, x == 10!
}`;

export const variablesScopeAlphaAndSubstitutionTopic: Topic = {
  id: 'variables-scope-alpha-substitution',
  number: '1.2',
  title: 'Variables, Scope, α-Equivalence & Capture-Avoiding Substitution',
  summary:
    'Formalize Free vs. Bound Variables FV(e), expose lexical vs. dynamic scope and shadowing traps, define α-equivalence up to bound renaming, defeat the variable capture bug via capture-avoiding substitution, and inspect De Bruijn compiler indices and hygienic macros.',
  status: 'ready',
  sections: [
    {
      id: 'variables-scope-and-alpha-equivalence',
      number: '1.2.1',
      title: 'Free vs. Bound Variables, Scope Traps & α-Equivalence',
      depth: 'concept',
      summary:
        'Compute Free Variables FV(e) inductively over Abstract Syntax Trees (ASTs), contrast lexical vs. dynamic scoping and shadowing, and prove when α-renaming preserves meaning.',
      prerequisites: ['Section 1.1.2 (Structural Induction & Inference Rules)'],
      terms: [
        'Free Variables (FV(e))',
        'Bound Variables (BV(e))',
        'Lexical (Static) Scope',
        'Dynamic Scope',
        'Variable Shadowing',
        'Alpha-Equivalence (≡_α)',
      ],
      slides: [
        {
          id: 'free-vs-bound-variables',
          title: 'Free vs. Bound Variables (FV(e)) on the AST',
          subtitle:
            'A variable is bound if an enclosing binder introduces it—and free if it escapes to the surrounding environment',
          tag: 'Concept · Variable Binding',
          fragments: 2,
          takeaway:
            'Free Variables FV(e) are defined inductively on the Abstract Syntax Tree (AST); the exact same identifier name can be bound in one subtree and free in a sibling subtree.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <FreeVsBoundAstSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Three Roles of a Variable Name</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In <MathFormula tex="\lambda x.\, x + y" />, <MathFormula tex="\lambda x." /> is the{' '}
                      <strong>binding site</strong>, <MathFormula tex="x" /> is a <strong>Bound Variable (BV)</strong>{' '}
                      occurrence wired to <MathFormula tex="\lambda x." />, and <MathFormula tex="y" /> is a{' '}
                      <strong>Free Variable (FV)</strong> occurrence awaiting a surrounding definition.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Inductive Definition of FV(e)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="FV(x) = \{x\}" />, <MathFormula tex="FV(\lambda x.\, e) = FV(e) \setminus \{x\}" />,
                      and <MathFormula tex="FV(e_1 + e_2) = FV(e_1) \cup FV(e_2)" />. An expression with{' '}
                      <MathFormula tex="FV(e) = \emptyset" /> is <strong>closed</strong> (needs no external environment).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the AST in the diagram above from root to leaves:
              </p>
              <ol>
                <li>
                  <strong>Root <code>Add (+)</code>:</strong> Combines two independent subtrees, left and right.
                </li>
                <li>
                  <strong>Left subtree <code>λx. (x + y)</code>:</strong> The green <code>λx.</code> binder captures
                  the left leaf <code>x (BV)</code> (dashed green arrow), so <code>x</code> is <em>bound</em> inside this
                  subtree. The orange leaf <code>y (FV)</code> has no enclosing <code>λy</code> above it, so it escapes as
                  a <em>free variable</em>.
                </li>
                <li>
                  <strong>Right subtree <code>λy. (y + x)</code>:</strong> Symmetrically, the teal <code>λy.</code>{' '}
                  binder captures <code>y (BV)</code>, while <code>x (FV)</code> escapes upward! Notice that{' '}
                  <code>x</code> is bound on the left and free on the right—binding is always relative to AST ancestry,
                  never global string names.
                </li>
              </ol>
              <p>
                Every binder in real languages—<code>fn(x)</code>, <code>let x = ...</code>, <code>for x in ...</code>,{' '}
                <code>match v &#123; Some(x) =&gt; ... &#125;</code>, and quantified logic{' '}
                <MathFormula tex="\forall x.\, P(x)" />—behaves identically to <MathFormula tex="\lambda x." />: it
                carves out a lexical subtree where <code>x</code> is bound, telling compilers exactly which variables must
                be captured inside a runtime closure frame.
              </p>
            </>
          ),
          terms: ['Free Variables (FV(e))', 'Bound Variables (BV(e))'],
          references: [
            {
              label: 'The Calculi of Lambda-Conversion',
              authors: 'Church, A.',
              venue: 'Annals of Mathematics Studies, Vol. 6, Princeton University Press',
              year: 1941,
            },
          ],
        },
        {
          id: 'lexical-vs-dynamic-scope-shadowing',
          title: 'Shadowing & Lexical vs. Dynamic Scope Traps',
          subtitle:
            'Lexical (static) scope walks AST parent nodes at definition time; dynamic scope walks the runtime call stack',
          tag: 'Mechanism · Scope Traps',
          fragments: 0,
          takeaway:
            'Under Lexical Scope, free variables bind to the nearest enclosing AST definition regardless of where a function is called; Dynamic Scope resolves against the caller’s stack frame.',
          visual: (
            <StateTrace
              title="Tracing Shadowing:  let x = 10 in let f = (λy. x + y) in (let x = 99 in f(1))"
              columns={['Execution Step', 'Active Binding for x', 'Scope Behavior']}
              steps={[
                {
                  label: 'Bind Outer x',
                  summary: 'Outer let binds x ↦ 10 in the top-level environment.',
                  state: {
                    Outer_Env: '{ x ↦ 10 }',
                    Closure_f: 'not defined yet',
                    Inner_Shadow: 'none',
                    Return_Value: 'pending',
                  },
                },
                {
                  label: 'Define f',
                  summary: 'f = λy. x + y is created inside Outer_Env. Under Lexical Scope, f freezes x ↦ 10!',
                  state: {
                    Outer_Env: '{ x ↦ 10 }',
                    Closure_f: '<λy. x + y, env={x ↦ 10}>',
                    Inner_Shadow: 'none',
                    Return_Value: 'pending',
                  },
                },
                {
                  label: 'Inner Shadow',
                  summary: 'Inner let shadows x ↦ 99 inside its own body. Outer x = 10 is NOT overwritten—just hidden locally.',
                  state: {
                    Outer_Env: '{ x ↦ 10 }',
                    Closure_f: '<λy. x + y, env={x ↦ 10}>',
                    Inner_Shadow: '{ x ↦ 99 } (inner let only)',
                    Return_Value: 'pending',
                  },
                },
                {
                  label: 'Lexical Call',
                  summary: 'Call f(1): Lexical Scope evaluates x + 1 in f’s captured AST environment {x ↦ 10} → 11!',
                  status: 'ok',
                  state: {
                    Outer_Env: '{ x ↦ 10 }',
                    Closure_f: 'looks up x in captured AST env → 10',
                    Inner_Shadow: 'ignored inside f',
                    Return_Value: '10 + 1 = 11 (Lexical ✓)',
                  },
                },
                {
                  label: 'Dynamic Trap',
                  summary: 'Contrast Dynamic Scope (Bash / old Lisp): f(1) looks up x on the runtime call stack and sees caller’s x = 99 → 100!',
                  status: 'fault',
                  state: {
                    Outer_Env: '{ x ↦ 10 } (masked on stack)',
                    Closure_f: 'walks call stack → finds x = 99!',
                    Inner_Shadow: 'leaks into callee f!',
                    Return_Value: '99 + 1 = 100 (Caller-Dependent!)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Shadowing</strong> means an inner binder reuses an outer name (<code>let x = 99</code> inside{' '}
                <code>let x = 10</code>). Under <strong>Lexical (Static) Scope</strong>, shadowing is harmless and local:
                a caller’s shadowed <code>x</code> can never silently hijack the meaning of a previously defined function{' '}
                <code>f</code>, which preserves <strong>α-equivalence</strong> (renaming <code>f</code>’s outer{' '}
                <code>x</code> or the inner <code>x</code> never changes output).
              </p>
              <Callout kind="pitfall" title="Two Classic Real-World Scoping Bugs">
                <ul style={{ margin: '0.2rem 0 0', paddingLeft: '1.2rem' }}>
                  <li>
                    <strong>Bash Dynamic Scope:</strong> Declaring <code>local x=99</code> in Bash caller{' '}
                    <code>bar()</code> leaks <code>x=99</code> into helper <code>foo()</code> if <code>foo</code>{' '}
                    reads an un-declared <code>$x</code>—breaking modularity!
                  </li>
                  <li>
                    <strong>Python / JS <code>var</code> Loop Late-Binding Trap:</strong>{' '}
                    <code>funcs = [lambda: i for i in range(3)]</code> creates 3 closures sharing the <em>same</em>{' '}
                    mutable slot <code>i</code> in the comprehension frame, so all 3 return <code>2</code>! Fix via a
                    per-iteration binder: <code>lambda i=i: i</code> (or JS <code>let i</code>, which creates a fresh
                    lexical binding per iteration).
                  </li>
                </ul>
              </Callout>
            </>
          ),
          terms: ['Lexical (Static) Scope', 'Dynamic Scope', 'Variable Shadowing'],
          references: [
            {
              label: 'The Lambda Calculus: Its Syntax and Semantics',
              authors: 'Barendregt, H. P.',
              venue: 'North-Holland (Studies in Logic, Vol. 103), Ch. 2',
              year: 1984,
            },
          ],
        },
        {
          id: 'alpha-equivalence-formal',
          title: 'α-Equivalence: Bound Names Are Purely Local Wiring',
          subtitle:
            'Renaming bound parameters preserves semantics (λx. x ≡_α λy. y)—provided the new name does not collide with free variables',
          tag: 'Theory · α-Conversion',
          fragments: 2,
          takeaway:
            'Two expressions are α-equivalent (≡_α) when they share identical binder-to-occurrence wiring; renaming λx. e to λy. e[x := y] is valid iff y is fresh (y ∉ FV(e) and uncaptured).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <AlphaEquivalenceWiringSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>1. Safe α-Conversion Condition</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="\lambda x.\, e \equiv_\alpha \lambda y.\, e[x := y]" /> holds ONLY when{' '}
                      <MathFormula tex="y \notin FV(e)" /> and replacing <MathFormula tex="x" /> with{' '}
                      <MathFormula tex="y" /> is not captured by an inner <MathFormula tex="\lambda y" /> inside{' '}
                      <MathFormula tex="e" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Why PL Theory Works Modulo ≡_α
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In compilers and type checkers, <code>fn&lt;A&gt;(x: A) -&gt; A</code> and{' '}
                      <code>fn&lt;T&gt;(v: T) -&gt; T</code> are the <strong>exact same type and function</strong>.
                      Modern PLs treat α-equivalent terms as members of one equivalence class!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare Panel A and Panel B in the wiring diagram above:
              </p>
              <ol>
                <li>
                  <strong>Panel A (<code>λx. (x + 1) ≡_α λy. (y + 1)</code>):</strong> Follow the green curved wire from
                  the binder parameter to its usage site. Both terms wire &ldquo;argument 0 → left addend of{' '}
                  <code>+ 1</code>,&rdquo; and because <code>y</code> does not already occur in <code>x + 1</code>,
                  renaming <code>x → y</code> preserves identical wiring.
                </li>
                <li>
                  <strong>Panel B (<code>λx. (x + y) ≢_α λy. (y + y)</code>):</strong> In the left box, <code>y</code> is
                  free (orange) and un-wired to <code>λx</code>. If you naively rename <code>λx → λy</code>, the
                  right-hand red arcs show <code>λy</code> capturing <em>both</em> occurrences of <code>y</code>—turning
                  &ldquo;add external <code>y</code>&rdquo; into &ldquo;double my input&rdquo;!
                </li>
              </ol>
              <p>
                Notice why <strong>free variable names CANNOT be α-renamed</strong>: in <MathFormula tex="x + 1" />,{' '}
                <MathFormula tex="x" /> is an external interface contract. Only <strong>bound</strong> names are private
                internal wiring. This motivates <strong>Barendregt’s Variable Convention</strong> (1984): proofs assume
                bound names are distinct from free names, and real compilers enforce it via capture-avoiding substitution
                or nameless indices.
              </p>
            </>
          ),
          terms: ['Alpha-Equivalence (≡_α)'],
          references: [
            {
              label: 'Types and Programming Languages (TAPL)',
              authors: 'Pierce, B. C.',
              venue: 'MIT Press, Ch. 5 (The Untyped Lambda-Calculus)',
              year: 2002,
            },
          ],
        },
        {
          id: 'check-fv-scope-alpha',
          title: 'Diagnostic Check: Free Variables, Scope & α-Equivalence',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.2.1',
          takeaway:
            'FV(λx. e) removes x only inside that λx body, and α-renaming λx to λy is forbidden whenever y already appears free inside the body.',
          visual: (
            <CheckQuestion
              scenario="Examine the expression  e = λx. (x + (λy. y + x + z)) + y."
              prompt="What is the Free Variable set FV(e), and is λx. (x + y) α-equivalent to λy. (y + y)?"
              options={[
                {
                  id: 'a',
                  label: 'FV(e) = { y, z }; and NO, λx. (x + y) is NOT α-equivalent to λy. (y + y)',
                  detail: 'The trailing + y sits outside λy, and renaming λx → λy captures the free y.',
                },
                {
                  id: 'b',
                  label: 'FV(e) = { z } only; and YES, renaming x to y preserves equivalence',
                  detail: 'λy inside the first addend binds the trailing y too.',
                },
                {
                  id: 'c',
                  label: 'FV(e) = { x, y, z }; and NO, α-equivalence fails',
                  detail: 'The outer x in (λy. y + x + z) is free across the entire term.',
                },
                {
                  id: 'd',
                  label: 'FV(e) = { y, z }; and YES, all λ-terms with one parameter are α-equivalent',
                  detail: 'Bound variable renaming ignores free occurrences.',
                },
              ]}
              correctId="a"
              explanation="Computing bottom-up: FV(λy. y + x + z) = {x, y, z} \\ {y} = {x, z}. Adding the left x gives {x, z}. Binding λx removes x from (x + (λy. y + x + z)), leaving {z}. Finally, the trailing '+ y' is outside λy's scope, so FV(e) = {z} ∪ {y} = {y, z}. For α-equivalence, λx. (x + y) takes an argument and adds an external free y, whereas λy. (y + y) doubles its argument—renaming λx to λy illegally captures free y."
            />
          ),
          notes: (
            <p>
              Always verify binder scope via the AST tree, not flat parentheses: in{' '}
              <code>λx. (x + (λy. y + x + z)) + y</code>, the inner <code>λy</code> closes right after <code>z</code>,
              leaving the final <code>+ y</code> completely free!
            </p>
          ),
        },
      ],
    },
    {
      id: 'capture-avoiding-substitution-debruijn-hygiene',
      number: '1.2.2',
      title: 'Capture-Avoiding Substitution, De Bruijn Indices & Macro Hygiene',
      depth: 'internals',
      summary:
        'Expose the variable capture bug in (λy. x + y)[x := y], formalize capture-avoiding substitution e[x := s], eliminate names inside compilers with De Bruijn indices and locally nameless IRs, compare Rust macro_rules! vs. C #define hygiene, and verify in SubstitutionAlphaHygieneLab.',
      prerequisites: ['Section 1.2.1 (Free/Bound Variables, Scope & α-Equivalence)'],
      terms: [
        'Variable Capture Bug',
        'Capture-Avoiding Substitution',
        'De Bruijn Index',
        'Locally Nameless Representation',
        'Hygienic Macro',
        'SyntaxContext',
      ],
      slides: [
        {
          id: 'variable-capture-and-substitution',
          title: 'The Variable Capture Bug & Capture-Avoiding Substitution',
          subtitle:
            'Why naive textual replacement corrupts (λy. x + y)[x := y]—and the 3-case inductive fix',
          tag: 'Mechanism · Substitution Rules',
          fragments: 0,
          takeaway:
            'To compute (λy. e₁)[x := s] safely: stop if y = x (shadowed); descend directly if y ∉ FV(s); otherwise α-rename λy to a fresh λz before substituting.',
          visual: (
            <Derivation
              title="Tracing Capture-Avoiding Substitution: (λy. x + y)[x := y]"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Target Substitution & Free Payload',
                  tex: '(\\lambda y.\\, x + y)[x := y_{\\text{free}}] \\qquad FV(y_{\\text{free}}) = \\{y\\}',
                  note: 'Intuitively, λy. x + y is "add external x to my parameter y". Substituting x := y_free (also written [x → y_free]e in many textbooks) MUST yield "add external y_free to my parameter".',
                },
                {
                  label: 'BUG — Naive Text Substitution Captures Free y!',
                  tex: '(\\lambda y.\\, x + y)[x := y] \\;\\not\\to\\; \\lambda y.\\, y + y \\quad (\\text{WRONG: } 2y \\neq y_{\\text{free}} + \\text{param!})',
                  note: 'Naive replacement drops y inside λy, allowing λy to capture the free y! Changing an addition-by-constant function into a doubling function silently corrupts program semantics.',
                },
                {
                  label: 'Inductive 3-Case Guard on (λw. e₁)[x := s]',
                  tex: '(\\lambda w.\\, e_1)[x := s] = \\begin{cases} \\lambda w.\\, e_1 & w = x \\text{ (shadowed)} \\\\ \\lambda w.\\, (e_1[x := s]) & w \\neq x \\land w \\notin FV(s) \\\\ \\lambda z.\\, (e_1[w := z][x := s]) & w \\neq x \\land w \\in FV(s),\\; z \\text{ fresh} \\end{cases}',
                  note: 'Case 3 triggers when binder w collides with FV(s): we pick fresh z ∉ FV(e₁) ∪ FV(s) ∪ {x} and α-rename w → z first.',
                },
                {
                  label: 'Safe Result via α-Renaming (λy → λz)',
                  tex: '(\\lambda y.\\, x + y)[x := y] \\;\\equiv_\\alpha\\; (\\lambda z.\\, x + z)[x := y] \\;=\\; \\lambda z.\\, y_{\\text{free}} + z \\quad \\checkmark',
                  note: 'Fresh z isolates the parameter from y_free, preserving exact lexical semantics!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Historically, even early logicians (including Alonzo Church and Haskell Curry in the 1930s–1950s) had to
                handle substitution side-conditions with extreme care! Different PL textbooks write capture-avoiding
                substitution of <MathFormula tex="s" /> for free <MathFormula tex="x" /> in <MathFormula tex="e" /> as
                either <MathFormula tex="e[x := s]" /> (Pierce’s TAPL), <MathFormula tex="[x \to s]e" /> (Harper’s
                PFPL), or <MathFormula tex="e[s/x]" />—all three denote the exact same operation! Let’s check the base
                cases of <MathFormula tex="e[x := s]" /> too:
              </p>
              <ul>
                <li>
                  <MathFormula tex="x[x := s] = s" /> and <MathFormula tex="y[x := s] = y" /> (when{' '}
                  <MathFormula tex="y \neq x" />).
                </li>
                <li>
                  <MathFormula tex="(e_1 + e_2)[x := s] = (e_1[x := s]) + (e_2[x := s])" /> (distributes structurally over
                  every compound AST node).
                </li>
              </ul>
              <p>
                Notice Case 1 (<MathFormula tex="w = x" />): why do we stop immediately on{' '}
                <MathFormula tex="(\lambda x.\, x + 1)[x := 5]" />? Because the inner <MathFormula tex="\lambda x" />{' '}
                <strong>shadows</strong> the outer <MathFormula tex="x" />—there are zero free occurrences of the outer{' '}
                <MathFormula tex="x" /> inside <MathFormula tex="\lambda x.\, x + 1" />, so the result must stay{' '}
                <MathFormula tex="\lambda x.\, x + 1" />, NOT <MathFormula tex="\lambda x.\, 5 + 1" />!
              </p>
            </>
          ),
          terms: ['Variable Capture Bug', 'Capture-Avoiding Substitution'],
          references: [
            {
              label: 'Combinatory Logic, Vol. I',
              authors: 'Curry, H. B. & Feys, R.',
              venue: 'North-Holland Publishing Company (Substitution & α-Conversion)',
              year: 1958,
            },
            {
              label: 'Types and Programming Languages (TAPL)',
              authors: 'Pierce, B. C.',
              venue: 'MIT Press, Ch. 5–6',
              year: 2002,
            },
          ],
        },
        {
          id: 'beta-reduction-and-step-derivation-trees',
          title: 'Tiny Step-by-Step β-Reduction & Reduction Derivation Trees (a → b)',
          subtitle:
            'Putting inference rules and capture-avoiding substitution together to step ((λx. x + 1) (2 + 3)) → 6 before Chapter 2',
          tag: 'Mechanism · β-Reduction Preview',
          fragments: 0,
          takeaway:
            'Function application (β-reduction) fires via the horizontal-bar rule ((λx. e) v) → e[x := v] after congruence rules reduce subexpressions to values—yielding concrete derivation trees for every single step a → b.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Horizontal-Bar Reduction Rules (a → b) & Step-by-Step Derivation Tree"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Rule 1 [E-Add] — Evaluate Concrete Addition (Axiom When Both Sides Are Numbers)',
                    tex: '\\frac{}{n_1 + n_2 \\;\\longrightarrow\\; n_3} \\quad (n_3 = n_1 +_{\\mathbb{Z}} n_2) \\qquad\\text{Example: } \\frac{}{2 + 3 \\to 5}',
                    note: 'The judgment a → b reads "expression a takes ONE atomic computation step to expression b." When both operands are numbers, addition reduces immediately.',
                  },
                  {
                    label: 'Rule 2 [E-App2] — Congruence Rule (Reduce Argument Inside a Call First)',
                    tex: '\\frac{e_2 \\;\\longrightarrow\\; e_2\'}{(\\lambda x.\\, e_1)\\, e_2 \\;\\longrightarrow\\; (\\lambda x.\\, e_1)\\, e_2\'} \\qquad\\text{Stacking: } \\frac{\\frac{}{2 + 3 \\to 5}\\,[\\text{E-Add}]}{(\\lambda x.\\, x + 1)\\,(2 + 3) \\to (\\lambda x.\\, x + 1)\\,5}\\,[\\text{E-App2}]',
                    note: 'To step the outer call, [E-App2] requires stepping the argument (2 + 3) above the bar first! Once the argument becomes value 5, [E-Beta] can fire.',
                  },
                  {
                    label: 'Rule 3 [E-Beta] — Function Call via Capture-Avoiding Substitution',
                    tex: '\\frac{}{(\\lambda x.\\, e_1)\\, v_2 \\;\\longrightarrow_\\beta\\; e_1[x := v_2]} \\qquad\\text{Step 2: } (\\lambda x.\\, x + 1)\\, 5 \\to (x + 1)[x := 5] = 5 + 1',
                    note: 'β-reduction (beta-reduction) plugs argument value v₂ into body e₁ using capture-avoiding substitution—here replacing x with 5.',
                  },
                  {
                    label: 'Step 3 [E-Add] & Capture-Safe Example: (λx. λy. x + y) y_free',
                    tex: '5 + 1 \\to 6 \\quad\\text{(final value!)}\\qquad\\text{And: } (\\lambda x.\\, \\lambda y.\\, x + y)\\, y_{\\text{free}} \\to_\\beta (\\lambda y.\\, x + y)[x := y_{\\text{free}}] = \\lambda z.\\, y_{\\text{free}} + z',
                    note: 'Every step a → b is justified by its own finite derivation tree. In Chapter 2, we generalize this into full Small-Step vs. Big-Step Operational Semantics!',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how everything in Chapter 1 snaps together right here:
              </p>
              <ol>
                <li>
                  <strong>AST structure</strong> tells us <code>(λx. x + 1) (2 + 3)</code> is a function-application node
                  whose left child is <code>λx. x + 1</code> and right child is <code>2 + 3</code>.
                </li>
                <li>
                  <strong>Horizontal-bar inference rules</strong> define the single-step relation <MathFormula tex="a \to b" />:
                  first <code>[E-App2]</code> builds a 2-level derivation tree using <code>[E-Add]</code> above the bar
                  to step <code>2 + 3</code> to <code>5</code>.
                </li>
                <li>
                  <strong>Capture-avoiding substitution</strong> then powers <code>[E-Beta]</code>: substituting{' '}
                  <code>[x := 5]</code> turns <code>(λx. x + 1) 5</code> into <code>5 + 1</code>, and one final{' '}
                  <code>[E-Add]</code> axiom yields <code>6</code>.
                </li>
              </ol>
              <p>
                Even better, when the argument contains a free variable that matches an inner binder—like{' '}
                <code>(λx. λy. x + y) y_free</code>—<code>[E-Beta]</code> automatically triggers α-renaming (
                <code>λy → λz</code>) so the result <code>λz. y_free + z</code> never captures <code>y_free</code>. You
                are now 100% ready for Chapter 2!
              </p>
            </>
          ),
          terms: ['Beta-Reduction (β-Reduction)', 'Capture-Avoiding Substitution', 'Derivation Tree'],
          references: [
            {
              label: 'Types and Programming Languages (TAPL), Ch. 5',
              authors: 'Pierce, B. C.',
              venue: 'MIT Press',
              year: 2002,
            },
          ],
        },
        {
          id: 'debruijn-indices-compiler-internals',
          title: 'De Bruijn Indices & Locally Nameless IRs in Real Compilers',
          subtitle:
            'Eliminating variable names inside Intermediate Representations (IRs) and proof kernels via binder-distance integers',
          tag: 'Internals & SOTA · Nameless IR',
          fragments: 2,
          takeaway:
            'De Bruijn indices replace variable names with binder-hop counts (0 = nearest λ), collapsing α-equivalence to O(n) equality and guiding 2024–2026 Locally Nameless kernels.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <DeBruijnTreeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>1. O(n) Structural α-Equality</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Under De Bruijn’s nameless syntax, <code>λx. λy. (x + y)</code> and <code>λa. λb. (a + b)</code>{' '}
                      compile to the identical tree <code>λ. λ. (1 + 0)</code>. Checking type or term equivalence
                      requires zero fresh-name generation!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Shifting Prevents Capture Automatically
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      When substituting a term <MathFormula tex="s" /> underneath a <MathFormula tex="\lambda." />,
                      shifting (<MathFormula tex="\uparrow^1" />) adds 1 to free indices in <MathFormula tex="s" /> so
                      they skip the new binder—making variable capture structurally impossible!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <Callout kind="research" title="2024–2026 SOTA: Locally Nameless & Production Proof/Compiler IRs">
                Pure De Bruijn indices make human debugging harder because the same free variable gets different numbers
                at different depths (<code>0</code> outside <code>λ</code>, <code>1</code> inside one <code>λ</code>).
                Modern systems use two cleaner refinements:
                <ul style={{ margin: '0.35rem 0 0', paddingLeft: '1.2rem' }}>
                  <li>
                    <strong>Locally Nameless Representation (Charguéraud 2012, Lean 4 / Rocq):</strong> Bound
                    variables use De Bruijn indices (<code>bvar 0</code>), while free variables keep unique identifiers
                    (<code>fvar id</code>). Substituting a closed term never needs index shifting at all, yet{' '}
                    <MathFormula tex="\equiv_\alpha" /> stays exact tree equality!
                  </li>
                  <li>
                    <strong>Unique-ID ASTs &amp; Static Single Assignment (SSA) IRs (LLVM / GHC Core):</strong>{' '}
                    Optimizing compilers tag every binder with a globally unique integer ID (<code>Unique</code> in GHC
                    Core, value IDs in LLVM/MLIR) or convert nested scopes into flat{' '}
                    <strong>Static Single Assignment (SSA)</strong> blocks, eliminating name shadowing completely.
                  </li>
                </ul>
              </Callout>
            </>
          ),
          terms: ['De Bruijn Index', 'Locally Nameless Representation'],
          references: [
            {
              label: 'Lambda Calculus Notation with Nameless Dummies',
              authors: 'de Bruijn, N. G.',
              venue: 'Indagationes Mathematicae, 34(5), pp. 381–392',
              year: 1972,
            },
            {
              label: 'The Locally Nameless Representation',
              authors: 'Charguéraud, A.',
              venue: 'Journal of Automated Reasoning, 49(3), pp. 363–408',
              year: 2012,
            },
          ],
        },
        {
          id: 'macro-hygiene-c-vs-rust-staff',
          title: 'Staff/Principal Application: Macro Hygiene (Rust macro_rules! vs. C #define)',
          subtitle:
            'Unhygienic text macros suffer the exact λ-calculus variable capture bug—solved in production via AST SyntaxContext marks',
          tag: 'Staff App · Macro Hygiene',
          fragments: 0,
          takeaway:
            'C’s #define performs naive token pasting and suffers variable capture when caller names collide with macro locals; Rust macro_rules! tags every identifier with a SyntaxContext to enforce capture-avoiding hygiene.',
          visual: (
            <CodeWalkthrough
              title="Macro Capture Hazard in C vs. Capture-Avoiding Hygiene in Rust"
              filename="macro_hygiene.rs"
              language="rust"
              code={HYGIENIC_MACROS_CODE}
              steps={[
                {
                  title: 'The C #define Variable Capture Bug',
                  lines: [1, 2, 3, 4],
                  tag: 'C Preprocessor Trap',
                  explanation:
                    'Because C’s preprocessor operates on raw text tokens before parsing or scoping, calling SWAP(tmp, x) produces "int tmp = tmp;". The macro’s internal tmp captures the caller’s tmp, silently losing the original value!',
                },
                {
                  title: 'Rust Macro Definition & Def-Site SyntaxContext',
                  lines: [7, 8, 9, 10, 11, 12],
                  tag: 'Rust Hygiene',
                  explanation:
                    'In Rust macro_rules!, the identifier "tmp" inside the macro template is stamped with the macro definition’s SyntaxContext (#macro), rather than being stored as a bare string.',
                },
                {
                  title: 'Call-Site Hygiene Preserves Both Scopes',
                  lines: [15, 16, 17],
                  tag: 'Zero Capture',
                  explanation:
                    'Tokens passed via $a and $b keep caller’s SyntaxContext (#call). During name resolution, rustc compares (Ident, SyntaxContext) pairs—so caller’s tmp and macro’s tmp never collide, yielding tmp == 20 and x == 10!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <Callout kind="production" title="From Kohlbecker (1986) to Matthew Flatt’s Sets of Scopes & rustc">
                Hygienic macros are literally <strong>capture-avoiding substitution lifted to compiler ASTs</strong>:
                <ul style={{ margin: '0.35rem 0 0', paddingLeft: '1.2rem' }}>
                  <li>
                    <strong>Kohlbecker et al. (1986):</strong> Introduced automatic timestamping/renaming on Scheme macro
                    expansions so macro-introduced binders cannot capture caller variables (and vice versa).
                  </li>
                  <li>
                    <strong>Flatt (2016) &ldquo;Binding as Sets of Scopes&rdquo;:</strong> Simplified hygiene in Racket
                    by attaching a set of scope tags to every identifier; name resolution picks the binding whose scope
                    set is the largest subset of the reference’s scopes.
                  </li>
                  <li>
                    <strong>Production Rust (<code>rustc</code>):</strong> Uses <code>SyntaxContext</code> hygiene
                    marks on <code>Ident</code> tokens—meaning <code>macro_rules!</code> is hygienic by default, while{' '}
                    <code>proc_macro</code> authors must explicitly choose <code>Span::mixed_site()</code> vs.{' '}
                    <code>Span::call_site()</code> to avoid breaking callers’ local variables!
                  </li>
                </ul>
              </Callout>
            </>
          ),
          terms: ['Hygienic Macro', 'SyntaxContext'],
          references: [
            {
              label: 'Hygienic Macro Expansion',
              authors: 'Kohlbecker, E., Friedman, D. P., Felleisen, M., & Duba, B.',
              venue: 'ACM Symposium on LISP and Functional Programming, pp. 151–161',
              year: 1986,
            },
            {
              label: 'Binding as Sets of Scopes',
              authors: 'Flatt, M.',
              venue: 'ACM POPL, pp. 705–717',
              year: 2016,
            },
          ],
        },
        {
          id: 'lab-substitution-alpha-hygiene',
          title: 'Interactive Lab: AST Tagging, Capture-Avoiding Substitution, De Bruijn & Hygiene',
          subtitle:
            'Predict → Observe → Explain across all four substitution & binding mechanisms',
          tag: 'Interactive Lab · Predict → Observe → Explain',
          fragments: 0,
          takeaway:
            'Every scoping bug—from broken FV(e) sets and naive substitution capture to C #define collisions—stems from ignoring binder structure; α-renaming, De Bruijn indices, and SyntaxContext marks solve it at the AST.',
          visual: <SubstitutionAlphaHygieneLab />,
          notes: (
            <>
              <p>
                Work through all four presets in <strong>Predict → Observe → Explain</strong> order:
              </p>
              <ol>
                <li>
                  <strong>AST Free vs. Bound Tagging:</strong> Verify how <code>FV(e)</code> stays scoped per binder
                  subtree on <code>(λx. x + y) + (λy. y + x)</code>.
                </li>
                <li>
                  <strong>Naive vs. Capture-Avoiding [x := y]:</strong> Watch the red capture edge form on{' '}
                  <code>λy. y + y</code>, then see α-renaming <code>λy → λz</code> isolate the free <code>y</code>.
                </li>
                <li>
                  <strong>De Bruijn Nameless Indices:</strong> See <code>λx. λy. (x + y)</code> and{' '}
                  <code>λa. λb. (a + b)</code> collapse into <code>λ. λ. (1 + 0)</code>.
                </li>
                <li>
                  <strong>Macro Hygiene (C vs. Rust):</strong> Compare C’s broken <code>int tmp = tmp</code> token
                  paste against Rust’s <code>SyntaxContext</code> marks.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-capture-debruijn-hygiene',
          title: 'Diagnostic Check: Capture-Avoiding Substitution, De Bruijn & Macro Hygiene',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.2.2',
          takeaway:
            'Capture-avoiding substitution α-renames colliding binders, De Bruijn indices measure hops to enclosing λs, and Rust macro_rules! uses SyntaxContext marks to prevent variable capture.',
          visual: (
            <CheckQuestion
              scenario="A compiler engineer evaluates (λy. x + y)[x := y], converts λa. λb. (b + a) to 0-indexed De Bruijn form, and writes a Rust swap!(tmp, x) macro declaring 'let tmp = $a;'."
              prompt="Which combination of outcomes is completely accurate?"
              options={[
                {
                  id: 'a',
                  label: 'Substitution yields λy. y + y; De Bruijn is λ. λ. (1 + 0); Rust swap! captures caller tmp',
                  detail: 'Text substitution and macro_rules! share C’s lexical capture behavior.',
                },
                {
                  id: 'b',
                  label: 'Substitution yields λz. y + z; De Bruijn is λ. λ. (1 + 0); Rust swap! fails to compile',
                  detail: 'In λa. λb. (b + a), b is at distance 1 from its binder.',
                },
                {
                  id: 'c',
                  label: 'Substitution yields λy. x + y; De Bruijn is λ. λ. (0 + 1); Rust swap! swaps safely',
                  detail: 'λy shadows x in (λy. x + y), leaving x untouched.',
                },
                {
                  id: 'd',
                  label: 'Substitution yields λz. y + z; De Bruijn is λ. λ. (0 + 1); Rust swap! swaps safely',
                  detail: 'α-renaming avoids capturing free y; inner b is 0 and outer a is 1; SyntaxContext isolates macro tmp.',
                },
              ]}
              correctId="d"
              explanation="1) In (λy. x + y)[x := y], y ≠ x and y ∈ FV(y), so capture-avoiding substitution α-renames λy to fresh λz before substituting x := y, producing λz. y + z. 2) In λa. λb. (b + a), the inner parameter b has 0 enclosing λs between it and λb (index 0), while outer a crosses λb (index 1), giving λ. λ. (0 + 1). 3) Rust macro_rules! tags internal 'let tmp' with the macro definition's SyntaxContext while keeping caller arguments in the call-site SyntaxContext, preventing capture!"
            />
          ),
          notes: (
            <p>
              Watch the operand order in Option B vs. Option D: in <code>λa. λb. (b + a)</code>, <code>b</code> is the{' '}
              <em>first</em> addend (inner binder = <code>0</code>) and <code>a</code> is the <em>second</em> addend
              (outer binder = <code>1</code>), so it encodes as <code>λ. λ. (0 + 1)</code>!
            </p>
          ),
        },
      ],
    },
  ],
};
