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

function SyntacticVsSemanticSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between syntactic Wright-Felleisen type checking which fails on unsafe blocks and semantic type soundness which proves unsafe implementations satisfy behavioral contracts"
    >
      <defs>
        <marker id="sem-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="sem-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="sem-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: Syntactic Soundness */}
      <rect x="12" y="10" width="388" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11.4" fontWeight="700" fill="var(--danger)">
        A. Syntactic Soundness (Wright–Felleisen 1994)
      </text>
      <text x="28" y="48" fontSize="9.2" fill="var(--text-muted)">
        Requires EVERY subterm in the AST to have a syntactic typing rule
      </text>

      <rect x="28" y="64" width="142" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.3" />
      <text x="99" y="83" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Safe Client Code
      </text>
      <text x="99" y="99" textAnchor="middle" fontSize="8.2" fill="var(--ok)">
        Γ ⊢ client : ()
      </text>

      <line x1="170" y1="86" x2="216" y2="86" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#sem-arr-warn)" />

      <rect x="222" y="64" width="162" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="303" y="83" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        unsafe &#123; *ptr = x &#125;
      </text>
      <text x="303" y="99" textAnchor="middle" fontSize="8.0" fill="var(--text-secondary)">
        No syntactic rule! ✗
      </text>

      <rect x="28" y="126" width="356" height="72" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="42" y="146" fontSize="9.0" fontWeight="700" fill="var(--danger)">
        Why Preservation Breaks:
      </text>
      <text x="42" y="164" fontSize="8.2" fill="var(--text-secondary)">
        • RefCell::borrow_mut returns &amp;mut T from shared &amp;self
      </text>
      <text x="42" y="180" fontSize="8.2" fill="var(--text-secondary)">
        • Mutex / Arc / Vec use raw *mut T &amp; atomics — ill-typed syntactically!
      </text>

      {/* Right: Semantic Soundness */}
      <rect x="420" y="10" width="388" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="436" y="32" fontSize="11.4" fontWeight="700" fill="var(--ok)">
        B. Semantic Soundness (Logical Relations ⟦τ⟧)
      </text>
      <text x="436" y="48" fontSize="9.2" fill="var(--text-muted)">
        Types denote behavioral contracts; syntax is just one way to prove ⊨
      </text>

      <rect x="436" y="64" width="150" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.3" />
      <text x="511" y="83" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Safe Client Code
      </text>
      <text x="511" y="99" textAnchor="middle" fontSize="8.0" fill="var(--ok)">
        Γ ⊢ e : τ ⇒ Γ ⊨ e : τ
      </text>

      <line x1="586" y1="86" x2="626" y2="86" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#sem-arr-ok)" />

      <rect x="632" y="64" width="160" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="712" y="83" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        unsafe Library
      </text>
      <text x="712" y="99" textAnchor="middle" fontSize="8.0" fill="var(--accent)">
        Prove ⊨ lib : τ_lib once!
      </text>

      <rect x="436" y="126" width="356" height="72" rx="7" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.2" />
      <text x="450" y="146" fontSize="9.0" fontWeight="700" fill="var(--ok)">
        Compositional Open-World Theorem:
      </text>
      <text x="450" y="164" fontSize="8.2" fill="var(--text-secondary)">
        • Safe code is automatically semantically sound (FTLR)
      </text>
      <text x="450" y="180" fontSize="8.2" fill="var(--text-secondary)">
        • Verified unsafe libs satisfy ⟦τ⟧ ⇒ client + lib never goes wrong!
      </text>
    </svg>
  );
}

function StepIndexStratificationSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Step-indexed stratification showing how each heap dereference or recursive unfold consumes one step from budget k to k-1 via the later modality"
    >
      <defs>
        <marker id="step-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="step-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="12" y="10" width="796" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="28" y="32" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Step-Indexed Stratification: Breaking Circularity via Later Modality ▷ (k → k − 1)
      </text>
      <text x="28" y="48" fontSize="8.9" fill="var(--text-muted)">
        Because reading a mutable heap ref or unfolding μ-types takes ≥ 1 operational step, V_k⟦τ⟧ only inspects V_{'{k-1}'}⟦τ⟧!
      </text>

      {/* Tier k = 3 */}
      <rect x="28" y="66" width="170" height="84" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="113" y="86" textAnchor="middle" fontSize="10.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Level k = 3
      </text>
      <text x="113" y="104" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        r ∈ V₃⟦Ref&lt;()→()&gt;⟧
      </text>
      <text x="113" y="122" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        Heap invariant requires
      </text>
      <text x="113" y="136" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        ▷V₃ = V₂⟦()→()⟧
      </text>

      <line x1="198" y1="108" x2="236" y2="108" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#step-arr)" />
      <text x="217" y="96" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--accent)">
        !r (1 step)
      </text>

      {/* Tier k = 2 */}
      <rect x="242" y="66" width="170" height="84" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="327" y="86" textAnchor="middle" fontSize="10.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Level k = 2
      </text>
      <text x="327" y="104" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        fn ∈ V₂⟦() → ()⟧
      </text>
      <text x="327" y="122" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        Calls (!r)() inside body
      </text>
      <text x="327" y="136" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        needs only V₁
      </text>

      <line x1="412" y1="108" x2="450" y2="108" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#step-arr)" />
      <text x="431" y="96" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--accent)">
        call (1 step)
      </text>

      {/* Tier k = 1 */}
      <rect x="456" y="66" width="160" height="84" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="536" y="86" textAnchor="middle" fontSize="10.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Level k = 1
      </text>
      <text x="536" y="104" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        !r ∈ V₁⟦() → ()⟧
      </text>
      <text x="536" y="122" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        One step left to execute
      </text>
      <text x="536" y="136" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        unfolds to k = 0
      </text>

      <line x1="616" y1="108" x2="650" y2="108" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#step-arr-ok)" />
      <text x="633" y="96" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--ok)">
        1 step
      </text>

      {/* Base k = 0 */}
      <rect x="656" y="66" width="136" height="84" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="724" y="86" textAnchor="middle" fontSize="10.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Base k = 0
      </text>
      <text x="724" y="104" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        V₀⟦τ⟧ = Val
      </text>
      <text x="724" y="122" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        0 steps remaining
      </text>
      <text x="724" y="136" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--ok)">
        Trivially Safe! ✓
      </text>

      {/* Bottom invariant strip */}
      <rect x="28" y="164" width="764" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1" />
      <text x="410" y="184" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Downward Closure: k′ ≤ k ⇒ V_k⟦τ⟧ ⊆ V_{'{k′}'}⟦τ⟧  |  Soundness: ∀k ∈ ℕ, e ∈ E_k⟦τ⟧ ⇒ never stuck in ≤ k steps!
      </text>
    </svg>
  );
}

export const semanticSoundnessAndLogicalRelationsTopic: Topic = {
  id: 'semantic-soundness-logical-relations',
  number: '6.1',
  title: 'Semantic Type Soundness & Step-Indexed Logical Relations',
  summary:
    'Why syntactic Wright–Felleisen Progress & Preservation breaks at unsafe primitives (RefCell, Mutex, Arc, FFI), how Tait/Reynolds Logical Relations define types as behavioral contracts ⟦τ⟧, how Appel–McAllester step-indexing and the ▷ later modality break recursive/heap circularity, and how Binary Logical Relations prove contextual equivalence across unsafe optimizations.',
  status: 'ready',
  sections: [
    {
      id: 'syntactic-vs-semantic-soundness-sec',
      number: '6.1.1',
      title: 'Why Syntactic Soundness Breaks on Unsafe Primitives',
      depth: 'concept',
      summary:
        'Understand the fundamental ceiling of Wright–Felleisen syntactic Progress & Preservation when safe code calls libraries implemented with raw pointers, atomics, or FFI—and why semantic typing (⊨ e : τ) reframes types as behavioral contracts.',
      prerequisites: [
        'Chapter 4: Progress & Preservation Type Soundness (plsem-02-types-hm)',
        'Chapter 5: System F & Binary Logical Relations basics (plsem-07-system-f-dependent)',
      ],
      terms: [
        'Syntactic Type Soundness',
        'Semantic Type Soundness',
        'Interior Mutability',
        'Soundness Boundary',
        'Semantic Typing Judgment (⊨)',
      ],
      slides: [
        {
          id: 'why-wright-felleisen-breaks',
          title: 'Where Wright–Felleisen Syntactic Soundness Breaks Down',
          subtitle: 'Syntactic Preservation assumes every subexpression in the entire program obeys AST typing rules—an assumption violated by RefCell, Mutex, Arc, and FFI',
          tag: 'Concept · Soundness Gap',
          fragments: 2,
          takeaway:
            'Syntactic Progress & Preservation can only prove closed, purely safe languages sound; whenever safe abstractions encapsulate unsafe raw pointers or atomics, we need Semantic Type Soundness.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div
                className="panel-box"
                style={{ background: 'var(--bg-subtle)', borderColor: 'var(--accent-border)' }}
              >
                <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                  Start Here · Vocabulary Primer (Open-World Type Safety)
                </div>
                <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.52 }}>
                  In Chapter 4, <MathFormula tex="\Gamma \vdash e : \tau" /> (syntactic typing) checked every line of a
                  program using fixed AST rules. Real systems call <strong>unsafe</strong> code (raw pointers bypassing
                  borrow checks) and <strong>FFI</strong> (Foreign Function Interface calls to C/asm), plus primitives
                  like <code>RefCell&lt;T&gt;</code> that enforce borrowing at runtime instead of compile time.{' '}
                  <strong>Semantic typing</strong> (<MathFormula tex="\models e : \tau" />) defines a{' '}
                  <strong>behavioral contract</strong> <MathFormula tex="\llbracket \tau \rrbracket" />: an unsafe
                  library is sound if its observable behavior obeys that contract for every safe caller!
                </p>
              </div>
              <SyntacticVsSemanticSvg />

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      1. Syntactic Typing (⊢ e : τ) Is Closed-World
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In Chapter 4, Wright–Felleisen soundness checked{' '}
                      <MathFormula tex="\vdash e : \tau" /> by structural induction on the AST:{' '}
                      <code>Ref&lt;T&gt;</code> had explicit syntactic rules <code>T-Ref</code> and{' '}
                      <code>T-Deref</code>. That breaks the instant <code>e</code> links against{' '}
                      <code>RefCell&lt;T&gt;</code>, <code>Mutex&lt;T&gt;</code>, <code>Vec&lt;T&gt;</code>, or C FFI
                      whose bodies cast <code>*mut T</code> and bypass AST borrowing rules!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Semantic Typing (⊨ e : τ) Is Open-World
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Instead of asking &ldquo;Does <code>e</code> follow syntactic AST rules?&rdquo;, semantic soundness
                      defines a <strong>behavioral contract</strong> <MathFormula tex="\llbracket \tau \rrbracket" /> for
                      every type <MathFormula tex="\tau" />. An <code>unsafe</code> library is sound if its observable
                      behavior satisfies <MathFormula tex="\models \text{lib} : \tau_{\text{lib}}" />, composing
                      seamlessly with all safe code!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk left-to-right across the diagram above to see why real languages outgrow syntactic soundness proofs:
              </p>
              <ol>
                <li>
                  <strong>Left (Syntactic Proof, ⊢):</strong> Every subexpression—including library internals—must match
                  a syntactic typing rule. As soon as safe client code calls <code>unsafe &#123; *ptr = x &#125;</code>{' '}
                  or a C FFI function, there is no syntactic rule for that AST node, so Progress &amp; Preservation stops.
                </li>
                <li>
                  <strong>Right (Semantic Proof, ⊨):</strong> Instead of checking AST syntax globally, we assign each
                  type a behavioral contract <MathFormula tex="\llbracket \tau \rrbracket" />. Safe Rust uses the borrow
                  checker to auto-generate a proof of <MathFormula tex="\models \text{client} : \tau" />, while{' '}
                  <code>unsafe</code> Rust (and Iris/RustBelt) proves <MathFormula tex="\models \text{lib} : \tau_{\text{lib}}" />{' '}
                  manually—and both proofs compose seamlessly!
                </li>
              </ol>
            </>
          ),
          terms: ['Syntactic Type Soundness', 'Semantic Type Soundness', 'Semantic Typing Judgment (⊨)'],
          references: [
            {
              label: 'A Syntactic Approach to Type Soundness',
              authors: 'Wright, A. K. & Felleisen, M.',
              venue: 'Information and Computation, 115(1), pp. 38–94',
              year: 1994,
            },
            {
              label: 'RustBelt: Securing the Foundations of the Rust Programming Language',
              authors: 'Jung, R., Jourdan, J.-H., Krebbers, R. & Dreyer, D.',
              venue: 'ACM POPL (PACMPL 2), Article 66',
              year: 2018,
            },
          ],
        },
        {
          id: 'worked-example-refcell-boundary',
          title: 'Worked Example: Why Syntactic Preservation Fails on RefCell<T>',
          subtitle: 'Tracing &RefCell<i32> → &mut i32 at a tiny hand-traceable boundary',
          tag: 'Concept · Hand-Traceable Example',
          fragments: 2,
          takeaway:
            'A tiny 10-line wrapper like RefCell::borrow_mut(&self) produces an exclusive &mut T from a shared &self—syntactically illegal without UnsafeCell, yet semantically sound via a runtime borrow counter.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Why Syntactic Type Rules Cannot Justify RefCell::borrow_mut"
                language="rust"
                code={`struct MyRefCell<T> {
    state: Cell<isize>,      // 0 = free, >0 = shared readers, -1 = mut writer
    value: UnsafeCell<T>,    // raw interior mutability opt-out
}
impl<T> MyRefCell<T> {
    pub fn borrow_mut(&self) -> &mut T {
        assert_eq!(self.state.get(), 0); // runtime exclusivity check
        self.state.set(-1);
        unsafe { &mut *self.value.get() } // ILL-TYPED under syntactic &T rules!
    }
}`}
                steps={[
                  {
                    lines: [1, 2, 3, 4],
                    title: '1. Wrapper State Layout',
                    explanation:
                      '`MyRefCell<T>` pairs an interior-mutable `state` counter with `UnsafeCell<T>` (telling LLVM not to assume `&MyRefCell<T>` is immutable).',
                  },
                  {
                    lines: [6, 7, 8],
                    title: '2. Dynamic Invariant Check',
                    explanation:
                      '`borrow_mut(&self)` only receives a shared reference `&self`, yet checks `state == 0` at runtime and marks `state = -1` before exposing `T`.',
                  },
                  {
                    lines: [9],
                    title: '3. Syntactic Soundness Breaks Here',
                    explanation:
                      'Casting `*mut T` (from `UnsafeCell::get()`) to `&mut T` has NO syntactic typing rule in Wright–Felleisen Preservation—only a semantic invariant relating `state == 0` to unique ownership proves it cannot alias!',
                  },
                ]}
              />

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1}>
                  <Callout kind="invariant" title="Building on Types, Not Redoing Separation Logic Basics">
                    If you saw basic heap separation (<MathFormula tex="P * Q" />) in Formal Verification, here we lift
                    that idea to <strong>type interpretation</strong>: every Rust type <MathFormula tex="\tau" /> maps to
                    a semantic contract <MathFormula tex="\llbracket \tau \rrbracket" /> describing what resources a value
                    of type <MathFormula tex="\tau" /> owns and what invariants it promises callers!
                  </Callout>
                </Fragment>

                <Fragment index={2}>
                  <Callout kind="pitfall" title="The Soundness Boundary Obligation">
                    Notice that <code>borrow_mut</code> is a <strong>safe</strong> <code>pub fn</code>! That means its
                    module boundary promises callers can pass <em>any</em> well-typed context and never cause Undefined
                    Behavior—even if they call <code>borrow_mut()</code> twice in a row (which must panic, never alias).
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice what happens in the worked example if someone forgets <code>assert_eq!(self.state.get(), 0)</code>{' '}
                (or omits restoring <code>state = 0</code> on <code>Drop</code>): the Rust compiler still accepts the{' '}
                <code>unsafe</code> block without complaint, yet two safe callers calling <code>borrow_mut()</code>{' '}
                obtain two aliasing <code>&amp;mut T</code> references—violating LLVM <code>noalias</code> and causing
                silent memory corruption!
              </p>
            </>
          ),
          terms: ['Interior Mutability', 'Soundness Boundary'],
        },
        {
          id: 'check-syntactic-vs-semantic',
          title: 'Diagnostic Check: Syntactic vs. Semantic Type Soundness',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.1.1',
          fragments: 0,
          takeaway:
            'Syntactic Preservation fails on mixed safe/unsafe programs because raw pointer dereferences and interior mutability lack closed-world AST rules; semantic soundness verifies that unsafe libraries fulfill the behavioral contract ⟦τ⟧.',
          visual: (
            <CheckQuestion
              scenario="A language runtime implements `Mutex<T>` and `Arc<T>` using raw `*mut T` pointers and atomic CAS inside `unsafe` blocks, exposing safe `pub fn` APIs to application code."
              prompt="Why cannot standard Wright–Felleisen Progress & Preservation prove the combined application + standard library sound?"
              options={[
                {
                  id: 'a',
                  label: 'Because Wright–Felleisen Preservation only works on dynamically typed languages like Python',
                  detail: 'Wright–Felleisen applies to statically typed languages, just not unsafe sub-languages.',
                },
                {
                  id: 'b',
                  label: 'Because syntactic Preservation requires every subterm to obey syntactic AST rules, whereas unsafe blocks perform raw pointer/atomic operations whose safety depends on runtime invariants',
                  detail: 'Raw pointer casts and atomics fall outside safe syntactic rules; semantic typing bridges the gap.',
                },
                {
                  id: 'c',
                  label: 'Because Progress & Preservation forbids functions from returning values on the heap',
                  detail: 'Syntactic soundness handles ML-style `ref` heaps easily when all expressions are safe.',
                },
                {
                  id: 'd',
                  label: 'Because unsafe blocks automatically turn off type checking across all safe callers in the program',
                  detail: 'Safe callers remain syntactically typechecked; only the unsafe implementation opts out.',
                },
              ]}
              correctId="b"
              explanation="Wright–Felleisen syntactic soundness proves Progress and Preservation by induction over syntactic typing rules. The moment `Mutex<T>` or `Arc<T>` steps outside safe AST rules using raw `*mut T` pointers and atomic reference counts, syntactic Preservation has no rule to apply—requiring Semantic Type Soundness (⊨) to verify that the unsafe internals uphold the behavioral invariant ⟦τ⟧ expected by safe callers."
            />
          ),
          notes: (
            <>
              <p>
                Syntactic soundness works beautifully for pure ML or System F (Chapters 4–5). It hits a wall the moment a
                systems language lets library authors implement safe abstractions via <code>unsafe</code> primitives.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'logical-relations-step-indexing-sec',
      number: '6.1.2',
      title: 'Tait/Reynolds Logical Relations & Step-Indexed Logical Relations',
      depth: 'mechanism',
      summary:
        'Defining semantic typing via value/expression relations (V⟦τ⟧, E⟦τ⟧), hitting the recursive-type and higher-order heap circularity wall (Landin’s knot), and solving it with Appel–McAllester step-indexing, downward closure, the ▷ later modality, and the Fundamental Theorem of Semantic Soundness.',
      prerequisites: ['Section 6.1.1 (Semantic Typing vs. Syntactic Soundness)'],
      terms: [
        'Logical Relations (Tait / Reynolds)',
        'Value & Expression Relations (V⟦τ⟧ / E⟦τ⟧)',
        "Landin's Knot",
        'Step-Indexed Logical Relations',
        'Later Modality (▷)',
        'Fundamental Theorem of Logical Relations (FTLR)',
      ],
      slides: [
        {
          id: 'tait-reynolds-unary-logical-relations',
          title: 'Tait (1967) & Reynolds (1983) Logical Relations as Semantic Types',
          subtitle: 'Interpreting every type τ as a pair of behavioral predicates (V⟦τ⟧ on values, E⟦τ⟧ on expressions)',
          tag: 'Foundation · Logical Relations',
          fragments: 0,
          takeaway:
            'A logical relation defines semantic typing by induction on the type τ rather than syntax: V⟦τ₁ → τ₂⟧ contains functions that map valid V⟦τ₁⟧ inputs to safe E⟦τ₂⟧ computations.',
          visual: (
            <Derivation
              title="Unary Logical Relation for Semantic Type Soundness (Tait / Reynolds)"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Base Value Relation V⟦Bool⟧ and V⟦Int⟧',
                  tex: '\\mathcal{V}\\llbracket \\text{Int} \\rrbracket = \\{ n \\in \\mathbb{Z} \\}, \\qquad \\mathcal{V}\\llbracket \\text{Bool} \\rrbracket = \\{\\text{true}, \\text{false}\\}',
                  note: 'At base types, the semantic contract matches canonical values directly.',
                },
                {
                  label: '2. Arrow Value Relation V⟦τ₁ → τ₂⟧ (Behavioral Contract!)',
                  tex: '\\mathcal{V}\\llbracket \\tau_1 \\to \\tau_2 \\rrbracket = \\{ v \\mid \\forall a \\in \\mathcal{V}\\llbracket \\tau_1 \\rrbracket.\\; v\\,a \\in \\mathcal{E}\\llbracket \\tau_2 \\rrbracket \\}',
                  note: 'Notice: we do NOT ask whether v was written in safe syntax—ANY function (even unsafe/FFI) that maps valid τ₁ inputs to safe τ₂ computations belongs to V⟦τ₁ → τ₂⟧!',
                },
                {
                  label: '3. Expression Relation E⟦τ⟧ (Safety Under Evaluation)',
                  tex: 'e \\in \\mathcal{E}\\llbracket \\tau \\rrbracket \\iff \\forall e\'.\\; e \\to^* e\' \\implies (e\' \\in \\mathcal{V}\\llbracket \\tau \\rrbracket \\;\\lor\\; \\exists e\'\'.\\; e\' \\to e\'\')',
                  note: 'An expression is semantically in τ if it never gets stuck along any reduction path and, if it finishes at a value, that value satisfies V⟦τ⟧.',
                },
                {
                  label: '4. Semantic Typing Judgment Γ ⊨ e : τ',
                  tex: '\\Gamma \\models e : \\tau \\;\\iff\\; \\forall \\gamma \\in \\mathcal{G}\\llbracket \\Gamma \\rrbracket.\\; e[\\gamma] \\in \\mathcal{E}\\llbracket \\tau \\rrbracket',
                  note: 'Closing e with any substitution γ satisfying every binding x : τᵢ in Γ yields a safe computation in E⟦τ⟧!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                William Tait introduced this proof technique in 1967 to prove Strong Normalization for System T (Gödel’s
                dialectica), and John Reynolds extended it to binary relations for System F parametricity in 1983 (recall
                Chapter 5!). Here we use the <strong>unary</strong> form of logical relations to prove type soundness
                even when parts of a program cannot be syntactically typechecked.
              </p>
            </>
          ),
          terms: [
            'Logical Relations (Tait / Reynolds)',
            'Value & Expression Relations (V⟦τ⟧ / E⟦τ⟧)',
            'Semantic Typing Judgment (⊨)',
          ],
          references: [
            {
              label: 'Intensional Interpretations of Functionals of Finite Type I',
              authors: 'Tait, W. W.',
              venue: 'Journal of Symbolic Logic, 32(2), pp. 198–212',
              year: 1967,
            },
            {
              label: 'Types, Abstraction and Parametric Polymorphism',
              authors: 'Reynolds, J. C.',
              venue: 'IFIP Congress, pp. 513–523',
              year: 1983,
            },
          ],
        },
        {
          id: 'circularity-wall-landins-knot',
          title: 'The Circularity Wall: Recursive Types (μα. τ) & Mutable Heap Refs',
          subtitle: "Why naive structural induction on τ collapses on Ref<τ> and Landin's knot",
          tag: 'Foundation · Circularity Problem',
          fragments: 2,
          takeaway:
            'In languages with recursive types (μα. τ) or higher-order mutable references (Ref<τ>), defining V⟦τ⟧ by naive structural induction on τ fails because τ unfolds to a larger type or self-referential heap state.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      Failure 1: Recursive Types <MathFormula tex="\mu\alpha.\,\tau" />
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If we try to define{' '}
                      <MathFormula tex="\mathcal{V}\llbracket \mu\alpha.\,\tau \rrbracket = \{\text{fold}(v) \mid v \in \mathcal{V}\llbracket \tau[\mu\alpha.\,\tau / \alpha] \rrbracket\}" />
                      , the right-hand side is syntactically <em>larger</em> than <MathFormula tex="\mu\alpha.\,\tau" />!
                      Structural induction on <MathFormula tex="\tau" /> is ill-founded (non-terminating).
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      Failure 2: Higher-Order Heap (Landin’s Knot)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Allocate <code>r : Ref&lt;() → ()&gt;</code> and backpatch <code>*r := λ_. (!r)()</code>! To know
                      whether heap cell <code>ℓ</code> satisfies <MathFormula tex="\mathcal{V}\llbracket \text{Ref}\langle\tau\rangle\rrbracket" />,
                      its stored value needs <MathFormula tex="\mathcal{V}\llbracket \tau\rrbracket" />—which depends on
                      the entire typed heap invariant itself (a non-monotonic cyclic set equation)!
                    </p>
                  </div>
                </Fragment>
              </div>

              <Callout kind="invariant" title="Why Set Theory Rejects Naive Heap Worlds">
                Attempting to solve <MathFormula tex="\text{World} \cong \text{Loc} \rightharpoonup \mathcal{P}(\text{Val} \times \text{World})" />{' '}
                runs straight into Cantor’s cardinality paradox (<MathFormula tex="|W| < |\mathcal{P}(W)|" />)! Unlike
                domain theory’s <MathFormula tex="D_\infty" /> (Chapter 3), syntactic operational semantics needs a clean
                inductive metric—which Appel &amp; McAllester (2001) discovered in <strong>step-indexing</strong>.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how <strong>Landin’s Knot</strong> lets you build arbitrary non-terminating recursion{' '}
                <em>without</em> any <code>rec</code> keyword or <code>fix</code> combinator, using only mutable heap
                references! Trace the circularity: to prove that heap cell <code>ℓ</code> stores a safe function{' '}
                <code>() → ()</code>, we need the body <code>(!r)()</code> to be safe—which dereferences <code>ℓ</code>{' '}
                again!
              </p>
              <p>
                That proves why Tait’s original normalization proof (structural induction on type size alone) cannot
                work directly once a language has recursive types (<MathFormula tex="\mu\alpha.\,\tau" />) or
                higher-order mutable references. The next slide breaks the cycle with a decreasing step counter{' '}
                <MathFormula tex="k \in \mathbb{N}" />.
              </p>
            </>
          ),
          terms: ["Landin's Knot", 'Recursive Type (μα. τ)'],
        },
        {
          id: 'step-indexed-logical-relations-later',
          title: 'Step-Indexed Logical Relations (Appel–McAllester 2001) & ▷ Later Modality',
          subtitle: 'Stratifying semantic contracts by remaining execution steps k ∈ ℕ so heap reads and unfolds strictly decrease k',
          tag: 'Mechanism · Step-Indexing & FTLR',
          fragments: 0,
          takeaway:
            'Indexing V_k⟦τ⟧ by step budget k ∈ ℕ and guarding recursive/heap definitions with the ▷ (later) modality makes V_k⟦τ⟧ well-founded by lexicographic induction on (k, size(τ)), unlocking the Fundamental Theorem of Semantic Soundness.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <StepIndexStratificationSvg />

              <Derivation
                title="Step-Indexed Value/Expression Relations, Later (▷) & Fundamental Theorem"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Step-Indexed Expressions & Downward Closure',
                    tex: '(h, e) \\in \\mathcal{E}_k\\llbracket \\tau \\rrbracket \\iff \\forall j < k.\\; (h, e) \\to^j (h\', e\') \\implies (e\' \\in \\mathcal{V}_{k-j}\\llbracket \\tau \\rrbracket \\;\\lor\\; \\exists h\'\', e\'\'.\\; (h\', e\') \\to (h\'\', e\'\'))',
                    note: 'Downward closure holds everywhere: k′ ≤ k ⇒ V_k⟦τ⟧ ⊆ V_{k′}⟦τ⟧. At k = 0, every value vacuously satisfies V₀⟦τ⟧.',
                  },
                  {
                    label: '2. The Later Modality (▷ P) Breaks Circularity',
                    tex: '(\\triangleright P)(k) \\;\\triangleq\\; (k = 0 \\;\\lor\\; P(k - 1)), \\qquad \\mathcal{V}_k\\llbracket \\mu\\alpha.\\,\\tau \\rrbracket = \\{\\text{fold}(v) \\mid v \\in (\\triangleright \\mathcal{V}\\llbracket \\tau[\\mu\\alpha.\\,\\tau/\\alpha] \\rrbracket)_k\\}',
                    note: 'Unfolding fold(v) or dereferencing a heap cell !ℓ consumes 1 operational step, so at step k we only ever query V_{k-1}!',
                  },
                  {
                    label: '3. Compatibility Lemmas (Per Typing Rule)',
                    tex: '\\Gamma \\models e_1 : \\tau_1 \\to \\tau_2 \\;\\land\\; \\Gamma \\models e_2 : \\tau_1 \\;\\implies\\; \\Gamma \\models e_1\\,e_2 : \\tau_2',
                    note: 'Prove one compositional Compatibility Lemma per syntactic rule (T-Var, T-Lam, T-App, T-Unfold, T-Deref).',
                  },
                  {
                    label: '4. Fundamental Theorem of Semantic Soundness (FTLR)',
                    tex: '\\Gamma \\vdash e : \\tau \\;\\implies\\; \\Gamma \\models e : \\tau \\qquad (\\text{and } \\emptyset \\models e : \\tau \\implies \\forall k \\in \\mathbb{N},\\; e \\text{ never stuck in } \\le k \\text{ steps!})',
                    note: 'Combine FTLR for safe client code with manual semantic proofs (⊨ lib : τ_lib) for unsafe libraries to prove the whole program safe!',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the step-index stratification diagram above from top (<MathFormula tex="k = 3" />) down to
                bottom (<MathFormula tex="k = 0" />). Think of <MathFormula tex="k" /> as a fuel budget of execution
                steps remaining: at <MathFormula tex="k = 0" />, the program has zero steps left to crash, so{' '}
                <MathFormula tex="\mathcal{V}_0\llbracket\tau\rrbracket" /> holds trivially for every value.
              </p>
              <p>
                That unlocks a clean <strong>lexicographic induction order</strong> <code>(k, size(τ))</code>: at arrow
                types <MathFormula tex="\tau_1 \to \tau_2" />, <MathFormula tex="k" /> stays the same (or drops on
                application) while <MathFormula tex="\text{size}(\tau)" /> shrinks; at recursive types{' '}
                <MathFormula tex="\mu\alpha.\,\tau" /> and mutable heap references <MathFormula tex="\text{Ref}\langle\tau\rangle" />,{' '}
                <MathFormula tex="k" /> strictly drops to <MathFormula tex="k - 1" /> via the later modality{' '}
                <MathFormula tex="\triangleright" />—making the definition strictly well-founded!
              </p>
            </>
          ),
          terms: [
            'Step-Indexed Logical Relations',
            'Later Modality (▷)',
            'Fundamental Theorem of Logical Relations (FTLR)',
          ],
          references: [
            {
              label: 'An Indexed Model of Recursive Types for Foundational Proof-Carrying Code',
              authors: 'Appel, A. W. & McAllester, D.',
              venue: 'ACM TOPLAS, 23(5), pp. 657–683',
              year: 2001,
            },
            {
              label: 'Semantics of Types for Mutable State (PhD Thesis / ESOP 2006)',
              authors: 'Ahmed, A.',
              venue: 'Princeton University / ESOP 2006, LNCS 3924',
              year: 2006,
            },
          ],
        },
        {
          id: 'trace-landins-knot-steps',
          title: "Step-by-Step Trace: Step-Index k Consuming Landin's Knot",
          subtitle: 'Watch k decrement across allocation, backpatching, and self-referential call (!r)()',
          tag: 'Mechanism · Execution Trace',
          fragments: 0,
          takeaway:
            'Every heap dereference (!r) spends 1 step from the remaining budget k, shifting the required semantic proof obligation from V_k down to V_{k-1} until base case k = 0.',
          visual: (
            <StateTrace
              title="Tracing `*r := λ_. (!r)(); (!r)()` Under Step Budget k = 3"
              columns={['Semantic Property', 'Current Value / Contract', 'Step Transition']}
              steps={[
                {
                  label: 'Init (k = 3)',
                  summary: 'Allocate `r : Ref<() → ()>` initialized with dummy `λ_. ()` under step budget k = 3.',
                  status: 'normal',
                  state: {
                    'Step Budget k': '3',
                    'Heap Cell r': 'loc ℓ ↦ λ_. ()',
                    'Heap Invariant Φ(ℓ)': '▷V₃⟦() → ()⟧ = V₂⟦() → ()⟧',
                    'Safety Status': 'Initialized (safe for ≤ 3 steps)',
                  },
                },
                {
                  label: 'Backpatch (k = 2)',
                  summary: 'Write `*r := λ_. (!r)()`. Storing the closure needs V₁ inside Φ(ℓ) after 1 write step.',
                  status: 'normal',
                  state: {
                    'Step Budget k': '2',
                    'Heap Cell r': 'loc ℓ ↦ λ_. (!r)()',
                    'Heap Invariant Φ(ℓ)': '▷V₂⟦() → ()⟧ = V₁⟦() → ()⟧',
                    'Safety Status': 'Closure body checks !r at k − 1 = 1 ✓',
                  },
                },
                {
                  label: 'Outer Call & Deref (k = 1)',
                  summary: 'Evaluate `(!r)()`! Reading `!r` consumes 1 step (2 → 1) and returns closure valid in V₁.',
                  status: 'ok',
                  state: {
                    'Step Budget k': '1',
                    'Heap Cell r': 'loc ℓ ↦ λ_. (!r)()',
                    'Heap Invariant Φ(ℓ)': 'Closure valid in V₁⟦() → ()⟧',
                    'Safety Status': 'β-reduction steps to inner (!r)() at k = 0',
                  },
                },
                {
                  label: 'Base Case (k = 0)',
                  summary: 'Budget reaches k = 0! By definition E₀⟦()⟧ accepts any term with 0 steps left.',
                  status: 'ok',
                  state: {
                    'Step Budget k': '0',
                    'Heap Cell r': 'loc ℓ ↦ λ_. (!r)()',
                    'Heap Invariant Φ(ℓ)': 'V₀⟦() → ()⟧ = Val (trivially holds)',
                    'Safety Status': 'Never got stuck in ≤ 3 steps (holds ∀k ∈ ℕ!) ✓',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Wait—what if <code>(!r)()</code> runs forever? That is totally fine! Remember from Chapter 4: type
                soundness proves <strong>partial correctness / safety</strong> (&ldquo;never gets stuck&rdquo;), not
                termination. Proving <MathFormula tex="\forall k \in \mathbb{N}.\;(h, e) \in \mathcal{E}_k\llbracket \tau \rrbracket" />{' '}
                means there is <em>no finite execution trace</em> of any length <MathFormula tex="k" /> that reaches a
                stuck state!
              </p>
            </>
          ),
          terms: ['Step-Indexed Logical Relations', "Landin's Knot"],
        },
        {
          id: 'check-step-indexing-later',
          title: 'Diagnostic Check: Step-Indexing & The Later Modality (▷)',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.1.2',
          fragments: 0,
          takeaway:
            'Step-indexing pairs remaining execution steps k with the ▷ (later) modality so recursive type unfolds and mutable heap lookups strictly drop k to k−1, eliminating circular definitions.',
          visual: (
            <CheckQuestion
              scenario="A proof engineer tries to define a unary logical relation V⟦μα. τ⟧ without step-indexing or domain theory, setting V⟦μα. τ⟧ = { fold(v) | v ∈ V⟦τ[μα. τ / α]⟧ }."
              prompt="Why does this naive definition fail mathematically, and how do Appel–McAllester step-indexing and ▷ fix it?"
              options={[
                {
                  id: 'a',
                  label: 'Because fold(v) is only valid in dynamically typed languages without generics',
                  detail: 'Iso-recursive fold/unfold is specifically a statically typed construct (Ch 5).',
                },
                {
                  id: 'b',
                  label: 'Because τ[μα. τ / α] always reduces the number of AST nodes, making the relation empty',
                  detail: 'Unfolding increases AST size rather than shrinking it.',
                },
                {
                  id: 'c',
                  label: 'Because τ[μα. τ / α] can be syntactically larger than μα. τ (non-well-founded induction); indexing V_k by step budget k and guarding unfolding with ▷ forces V_k⟦μα. τ⟧ to depend only on V_{k-1}, terminating at k = 0',
                  detail: 'Decreasing step index k → k−1 makes the relation well-founded by induction on k.',
                },
                {
                  id: 'd',
                  label: 'Because step-indexing forces all well-typed recursive programs to terminate in k steps',
                  detail: 'Quantifying ∀k ∈ ℕ allows infinite non-stuck runs, not bounded termination.',
                },
              ]}
              correctId="c"
              explanation="Unfolding μα. τ substitutes μα. τ back into τ, producing a larger type—so structural induction on τ fails to terminate. Step-indexing resolves this by stratifying V_k⟦τ⟧ over step counts k ∈ ℕ and inserting the later modality ▷ (which shifts k to k − 1 whenever unfold or heap dereference takes a step), yielding a well-founded lexicographic induction on (k, size(τ)) with base case k = 0."
            />
          ),
          notes: (
            <>
              <p>
                In Iris (Jung et al., JFP 2018), the step-index <MathFormula tex="k" /> is internalized abstractly as the{' '}
                <strong>later modality</strong> <MathFormula tex="\triangleright P" /> via Löb induction (
                <MathFormula tex="(\triangleright P \to P) \to P" />), so verification engineers rarely manipulate raw{' '}
                <code>k</code> indices manually!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'contextual-equivalence-parametricity-sec',
      number: '6.1.3',
      title: 'Contextual Equivalence & Stateful Parametricity "Free Theorems"',
      depth: 'internals',
      summary:
        'Lifting unary safety to Binary Step-Indexed Logical Relations to prove Contextual Equivalence (e₁ ≈_ctx e₂) and Representation Independence across unsafe mutable implementations and concurrency.',
      prerequisites: ['Section 6.1.2 (Step-Indexed Logical Relations)', 'Chapter 5 (Girard–Reynolds Parametricity)'],
      terms: [
        'Contextual Equivalence (≈_ctx)',
        'Binary Step-Indexed Logical Relations',
        'Representation Independence',
        'Logically Related Implementations',
      ],
      slides: [
        {
          id: 'contextual-equivalence-binary-relations',
          title: 'Contextual Equivalence & Binary Step-Indexed Logical Relations',
          subtitle: 'Proving two modules indistinguishable to EVERY possible safe caller—even when one uses raw pointers internally',
          tag: 'Internals · Contextual Equivalence',
          fragments: 0,
          takeaway:
            'Two expressions are contextually equivalent (e₁ ≈_ctx e₂) iff no well-typed context C[·] can tell them apart; Binary Step-Indexed Logical Relations prove ≈_ctx even across stateful, unsafe, and concurrent optimizations.',
          visual: (
            <Derivation
              title="From Binary Step-Indexed Logical Relations to Contextual Equivalence"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Contextual Equivalence (e₁ ≈_ctx e₂ : τ)',
                  tex: '\\Gamma \\vdash e_1 \\approx_{\\text{ctx}} e_2 : \\tau \\iff \\forall C : (\\Gamma \\vdash \\tau) \\Rightarrow (\\emptyset \\vdash \\text{Int}).\\; \\bigl(C[e_1] \\Downarrow n \\iff C[e_2] \\Downarrow n\\bigr)',
                  note: 'Quantifying over ALL program contexts C[·] directly is intractable—how could you enumerate every possible client program?',
                },
                {
                  label: '2. Binary Step-Indexed Relation (v₁, v₂) ∈ V_k⟦τ⟧',
                  tex: '(e_1, e_2) \\in \\mathcal{E}_k\\llbracket \\tau \\rrbracket \\iff \\forall j < k.\\; e_1 \\to^j v_1 \\implies \\exists v_2.\\; e_2 \\to^* v_2 \\land (v_1, v_2) \\in \\mathcal{V}_{k-j}\\llbracket \\tau \\rrbracket',
                  note: 'Refinement in both directions (e₁ ≈_log e₂) pairs two programs and maintains a binary heap invariant relating their private internal states!',
                },
                {
                  label: '3. Soundness of Binary Logical Relation (Congruence + Adequacy)',
                  tex: '(\\Gamma \\models e_1 \\approx_{\\text{log}} e_2 : \\tau) \\;\\implies\\; (\\Gamma \\vdash e_1 \\approx_{\\text{ctx}} e_2 : \\tau)',
                  note: 'By Congruence (binary FTLR), wrapping logically related e₁, e₂ in ANY well-typed context C[·] yields (C[e₁], C[e₂]) ∈ E_k⟦Int⟧; Adequacy extracts identical observable outputs!',
                },
                {
                  label: '4. Stateful Parametricity & Representation Independence',
                  tex: '\\text{Exists } \\exists \\alpha.\\; \\tau \\text{ with } R \\subseteq \\text{State}_1 \\times \\text{State}_2 \\implies \\text{Client}(C_1) \\approx_{\\text{ctx}} \\text{Client}(C_2)',
                  note: 'Extends Wadler’s "free theorems" (Ch 5) to mutable/unsafe libraries: clients cannot distinguish a safe Vec queue from an unsafe ring buffer if R stays invariant!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice why this matters in real systems engineering: suppose you optimize a bottleneck library from a
                simple, obviously correct <code>VecDeque</code> or coarse-locked map to an <code>unsafe</code> lock-free
                ring buffer or custom slab allocator. Binary step-indexed logical relations give you the exact formal
                meaning of &ldquo;this optimization preserves observational equivalence for every possible caller.&rdquo;
              </p>
            </>
          ),
          terms: [
            'Contextual Equivalence (≈_ctx)',
            'Binary Step-Indexed Logical Relations',
            'Representation Independence',
          ],
          references: [
            {
              label: 'State-Dependent Representation Independence',
              authors: 'Ahmed, A., Dreyer, D. & Rossberg, A.',
              venue: 'ACM POPL, pp. 340–353',
              year: 2009,
            },
          ],
        },
        {
          id: 'representation-independence-ring-buffer',
          title: 'Worked Example: Proving an Unsafe Ring Buffer Equivalent to a Safe Queue',
          subtitle: 'Relating private raw MaybeUninit memory to a pure logical sequence via binary invariants',
          tag: 'Internals · Representation Independence',
          fragments: 2,
          takeaway:
            'Binary logical relations prove representation independence by exhibiting an invariant R linking the safe implementation’s abstract sequence to the unsafe ring buffer’s raw pointer offsets.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Abstract Queue Interface: Safe Vec vs. Unsafe Circular MaybeUninit Buffer"
                language="rust"
                code={`// Implementation A (Reference): safe Vec<i32>
struct SafeQueue { items: Vec<i32> }

// Implementation B (Optimized): unsafe circular buffer
struct RingQueue {
    buf: *mut MaybeUninit<i32>,
    cap: usize, head: usize, len: usize,
}
// Binary Invariant R(A, B):
//   A.items.len() == B.len  AND  ∀i ∈ [0..B.len):
//     A.items[i] == B.buf[(B.head + i) % B.cap].assume_init_read()`}
                steps={[
                  {
                    lines: [1, 2],
                    title: '1. Reference Model (SafeQueue)',
                    explanation:
                      '`SafeQueue` maintains a plain contiguous `Vec<i32>`—slow `remove(0)` shifts `O(N)` elements, yet its semantics are trivial.',
                  },
                  {
                    lines: [4, 5, 6, 7, 8],
                    title: '2. Optimized Unsafe Implementation (RingQueue)',
                    explanation:
                      '`RingQueue` stores raw `*mut MaybeUninit<i32>` slots with wraparound `(head + i) % cap`, achieving `O(1)` push/pop without initializing unused slots.',
                  },
                  {
                    lines: [9, 10, 11],
                    title: '3. Binary Coupling Invariant R(A, B)',
                    explanation:
                      'Prove `push` and `pop` preserve `R(A, B)` and return equal `Option<i32>` values. Because `buf`, `head`, `len` are private (existentially hidden), NO safe client can distinguish `RingQueue` from `SafeQueue`!',
                  },
                ]}
              />

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1}>
                  <Callout kind="invariant" title="Free Theorems Survive Unsafe State—If Encapsulated">
                    In Chapter 5, pure System F gave &ldquo;theorems for free&rdquo; via parametricity. In Rust or
                    OCaml, private mutable state breaks naive equational laws <em>unless</em> the module keeps its
                    internal pointers behind an existential/module boundary and preserves the binary invariant{' '}
                    <MathFormula tex="R" /> across every public method!
                  </Callout>
                </Fragment>

                <Fragment index={2}>
                  <Callout kind="pitfall" title="When Representation Independence Breaks">
                    If <code>RingQueue</code> accidentally exposes <code>pub buf: *mut ...</code>, forgets to mark{' '}
                    <code>Drop</code> for unpopped initialized slots, or leaks uninitialized <code>MaybeUninit</code>{' '}
                    bytes on out-of-bounds panic, the binary invariant <MathFormula tex="R" /> breaks and contexts{' '}
                    <code>C[·]</code> can observe UB or divergence!
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three code blocks above alongside the binary coupling invariant{' '}
                <MathFormula tex="R(A, B)" />: <code>SafeQueue</code> stores elements contiguously at index{' '}
                <code>0..len</code>, while <code>RingQueue</code> wraps around a raw{' '}
                <code>*mut MaybeUninit&lt;i32&gt;</code> buffer starting at <code>head</code>. As long as every public
                method preserves <code>R(A, B)</code>—meaning <code>A.items[i] == B.buf[(B.head + i) % B.cap]</code>{' '}
                for all live indices <code>i</code>—and keeps <code>buf</code> private, no safe caller can tell the two
                implementations apart.
              </p>
              <p>
                Notice how Binary Logical Relations unify compiler optimization correctness (Chapter 3’s Alive2
                refinement!), API refactoring safety, and <code>unsafe</code> library encapsulation under one formal
                umbrella.
              </p>
            </>
          ),
          terms: ['Representation Independence', 'Contextual Equivalence (≈_ctx)'],
        },
        {
          id: 'check-contextual-equivalence',
          title: 'Diagnostic Check: Binary Logical Relations & Contextual Equivalence',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.1.3',
          fragments: 0,
          takeaway:
            'Binary step-indexed logical relations prove contextual equivalence across every safe client context C[·] by coupling the two implementations’ private states under an invariant R preserved by every public operation.',
          visual: (
            <CheckQuestion
              scenario="An engineering team replaces an internal `Vec<i32>` queue with an `unsafe` circular `MaybeUninit<i32>` ring buffer behind a private module boundary (same public `push`/`pop` signatures)."
              prompt="How do Binary Step-Indexed Logical Relations establish that no safe Rust caller C[·] can distinguish the optimized ring buffer from the reference Vec queue?"
              options={[
                {
                  id: 'a',
                  label: 'By showing every public method preserves a binary invariant R coupling the abstract Vec elements to the initialized circular buffer slots, then applying Congruence + Adequacy',
                  detail: 'Once public methods preserve R, Congruence lifts equivalence to all safe contexts C[·].',
                },
                {
                  id: 'b',
                  label: 'By exhaustively enumerating and running every possible safe caller program C[·] in Miri',
                  detail: 'There are infinitely many caller contexts C[·]; Miri can only test finite executions.',
                },
                {
                  id: 'c',
                  label: 'By proving both implementations execute the exact same assembly instructions at runtime',
                  detail: 'Contextual equivalence compares observable behavior, not identical instruction sequences.',
                },
                {
                  id: 'd',
                  label: 'By using Wright–Felleisen syntactic Preservation on the unsafe MaybeUninit pointer offsets',
                  detail: 'Syntactic Preservation lacks rules for raw MaybeUninit pointer arithmetic.',
                },
              ]}
              correctId="a"
              explanation="Quantifying directly over all syntactic contexts C[·] is impossible. Instead, binary step-indexed logical relations define a relation R coupling the two modules' private representations (mapping Vec items[i] to buf[(head + i) % cap]) and prove each public operation preserves R and yields identical observable results. By Congruence (binary FTLR) and Adequacy, every safe client C[·] behaves identically!"
            />
          ),
          notes: (
            <>
              <p>
                This wraps up Topic 6.1: we now have the exact mathematical machinery—step-indexed unary &amp; binary
                logical relations with the <code>▷</code> later modality—needed to understand <strong>RustBelt</strong>{' '}
                and modern Rust verification in Topic 6.2!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
