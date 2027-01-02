import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';

function HmThreeWallsSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Three programs rejected by Hindley-Milner that System F, Recursive Types, and Existential Types unlock"
    >
      {/* Box 1: Higher-Rank */}
      <rect x="12" y="10" width="256" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="26" y="32" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        1. Higher-Rank Callbacks
      </text>
      <text x="26" y="48" fontSize="9.1" fill="var(--text-muted)">
        ∀ inside a function parameter (Rank ≥ 2)
      </text>
      <rect x="24" y="60" width="232" height="64" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.2" />
      <text x="36" y="79" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        HM Rejects ✗:
      </text>
      <text x="36" y="96" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        (λf. (f 1, f true)) (λx. x)
      </text>
      <text x="36" y="113" fontSize="7.9" fill="var(--text-muted)">
        f forced to monotype Int ~ Bool clash
      </text>
      <rect x="24" y="134" width="232" height="70" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.3" />
      <text x="36" y="153" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        System F Unlocks ✓:
      </text>
      <text x="36" y="171" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        f : (∀α. α → α) → (Int × Bool)
      </text>
      <text x="36" y="189" fontSize="7.9" fill="var(--text-secondary)">
        Used in ST monad &amp; Rust `for&lt;'a&gt; Fn`
      </text>

      {/* Box 2: Recursive Types */}
      <rect x="282" y="10" width="256" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="296" y="32" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        2. Unwrapped Recursive Types
      </text>
      <text x="296" y="48" fontSize="9.1" fill="var(--text-muted)">
        Self-referential τ = μ α. τ without nominal tag
      </text>
      <rect x="294" y="60" width="232" height="64" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.2" />
      <text x="306" y="79" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        HM Occurs Check ✗:
      </text>
      <text x="306" y="96" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        λx. x x  ⇒  α₀ ~ α₀ → β₁
      </text>
      <text x="306" y="113" fontSize="7.9" fill="var(--text-muted)">
        Rejects cyclic trees &amp; unboxed streams
      </text>
      <rect x="294" y="134" width="232" height="70" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.3" />
      <text x="306" y="153" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        μ-Types Unlock ✓:
      </text>
      <text x="306" y="171" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        μ α. (α → β)  or  fold[List]
      </text>
      <text x="306" y="189" fontSize="7.9" fill="var(--text-secondary)">
        Models objects, lists, &amp; CBV Z combinator
      </text>

      {/* Box 3: Existential Collections */}
      <rect x="552" y="10" width="256" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="566" y="32" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        3. Heterogeneous Existentials
      </text>
      <text x="566" y="48" fontSize="9.1" fill="var(--text-muted)">
        Hiding diverse concrete states in one Vec
      </text>
      <rect x="564" y="60" width="232" height="64" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.2" />
      <text x="576" y="79" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        HM Uniform Element ✗:
      </text>
      <text x="576" y="96" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        [Circle(r), Rect(w, h)] : Vec ?
      </text>
      <text x="576" y="113" fontSize="7.9" fill="var(--text-muted)">
        ∀ must commit to one concrete T
      </text>
      <rect x="564" y="134" width="232" height="70" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.3" />
      <text x="576" y="153" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Existential ∃α Unlocks ✓:
      </text>
      <text x="576" y="171" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        Vec&lt;∃α. (α, α → Pixels)&gt;
      </text>
      <text x="576" y="189" fontSize="7.9" fill="var(--text-secondary)">
        Rust `Vec&lt;Box&lt;dyn Draw&gt;&gt;` &amp; closures!
      </text>
    </svg>
  );
}

function IsoVsEquiRecursiveSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Iso-recursive types requiring explicit fold and unfold versus equi-recursive types treating mu-alpha-tau as equal to its unrolling"
    >
      {/* Left: Iso-recursive */}
      <rect x="14" y="10" width="386" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11" fontWeight="700" fill="var(--accent)">
        A. Iso-Recursive Types (fold / unfold)
      </text>
      <text x="28" y="48" fontSize="9.2" fill="var(--text-muted)">
        Rust `struct` / Haskell `data` / OCaml algebraic types
      </text>

      <rect x="28" y="62" width="358" height="58" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.2" />
      <text x="40" y="81" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        μα. τ  ≇  [μα. τ / α] τ   (isomorphic ONLY!)
      </text>
      <text x="40" y="100" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        fold : [μα. τ / α]τ → μα. τ   |   unfold : μα. τ → [μα. τ / α]τ
      </text>

      <rect x="28" y="130" width="358" height="72" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="40" y="149" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Why Systems Languages Choose Iso-Recursive:
      </text>
      <text x="40" y="167" fontSize="8.3" fill="var(--text-secondary)">
        • Constructors (e.g. `Cons(h, t)`) act as zero-cost `fold` coercions
      </text>
      <text x="40" y="185" fontSize="8.3" fill="var(--text-secondary)">
        • Decidable type inference &amp; nominal wrapper safety (`struct List(Box&lt;...&gt;)`)
      </text>

      {/* Right: Equi-recursive */}
      <rect x="420" y="10" width="386" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="434" y="32" fontSize="11" fontWeight="700" fill="var(--warn)">
        B. Equi-Recursive Types (μα. τ ≡ [μα. τ / α]τ)
      </text>
      <text x="434" y="48" fontSize="9.2" fill="var(--text-muted)">
        TypeScript structural recursion / OCaml `-rectypes` / Go interfaces
      </text>

      <rect x="434" y="62" width="358" height="58" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.2" />
      <text x="446" y="81" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        μα. (1 + Int × α)  ===  1 + Int × (μα. 1 + Int × α)
      </text>
      <text x="446" y="100" fontSize="8.4" fill="var(--text-secondary)">
        No `fold` or `unfold` needed — infinite regular type trees!
      </text>

      <rect x="434" y="130" width="358" height="72" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="446" y="149" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Compiler Complexity Trap (Amadio–Cardelli):
      </text>
      <text x="446" y="167" fontSize="8.3" fill="var(--text-secondary)">
        • Type equality `τ₁ ≡ τ₂` requires coinductive cycle detection (visited set)
      </text>
      <text x="446" y="185" fontSize="8.3" fill="var(--text-secondary)">
        • Accepts bizarre accidental self-calls (`λx. x x` under `-rectypes`)!
      </text>
    </svg>
  );
}

export const systemFParametricityAndRecursiveTypesTopic: Topic = {
  id: 'system-f-parametricity-and-recursive-types',
  number: '5.1',
  title: 'System F, Parametricity, Recursive Types & Existentials',
  summary:
    'See where Hindley–Milner (Chapter 4) hits its expressiveness ceiling, formalize explicit System F (Λα. e) with Strong Normalization and Girard–Reynolds binary logical relations, contrast iso-recursive vs. equi-recursive types, and package heterogeneous closures with existential types (∃α. τ).',
  status: 'ready',
  sections: [
    {
      id: 'explicit-system-f-parametricity',
      number: '5.1.1',
      title: 'Breaking HM’s Ceiling: Explicit System F, Strong Normalization & Parametricity',
      depth: 'concept',
      summary:
        'Why HM rejects higher-rank callbacks, unwrapped recursion, and heterogeneous collections, and how System F provides impredicative ∀α, Curry–Howard proofs, Strong Normalization, and binary logical relations.',
      prerequisites: [
        'Chapter 4: Type Soundness, Subtyping & Hindley–Milner Algorithm W (plsem-02-types-hm)',
      ],
      terms: [
        'System F (Polymorphic λ-Calculus)',
        'Impredicative Polymorphism',
        'Strong Normalization',
        'Curry–Howard Isomorphism',
        'Binary Logical Relations',
      ],
      slides: [
        {
          id: 'why-hm-rejects-higher-rank-rec-existential',
          title: 'Three Expressiveness Walls of Hindley–Milner (Let-Polymorphism)',
          subtitle: 'Why real systems languages need higher-rank ∀, μ-recursion, and ∃-existentials beyond Ch 4',
          tag: 'Concept · Beyond HM',
          fragments: 2,
          takeaway:
            'Hindley–Milner keeps inference decidable by confining ∀ to top-level let-schemes, forbidding cyclic types (occurs check), and lacking existential hiding—blocking higher-rank callbacks, structural recursion, and heterogeneous Vec<Box<dyn Trait>>.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div
                className="panel-box"
                style={{ background: 'var(--bg-subtle)', borderColor: 'var(--accent-border)' }}
              >
                <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                  Start Here · Vocabulary Primer (Three Quantifiers Beyond HM)
                </div>
                <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.52 }}>
                  Chapter 4’s Hindley–Milner (HM) infers types like <code>∀α. α → α</code> automatically by restricting
                  where quantifiers appear. To go further, read three symbols like English:{' '}
                  <strong>∀α. τ</strong> = <em>&ldquo;for every type α (caller picks)&rdquo;</em>;{' '}
                  <strong>μα. τ</strong> = <em>&ldquo;a recursive type α that contains itself&rdquo;</em> (like a linked
                  list); <strong>∃α. τ</strong> = <em>&ldquo;there exists a secret type α (implementer picks)&rdquo;</em>{' '}
                  (like Rust’s <code>dyn Trait</code>). <strong>Higher-rank</strong> means a <code>∀</code> sits{' '}
                  <em>inside</em> a function parameter’s type!
                </p>
              </div>
              <HmThreeWallsSvg />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Why Higher-Rank Types Matter in Production</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In Haskell’s <code>ST</code> monad (<code>runST :: (∀s. ST s a) -&gt; a</code>) or Rust’s{' '}
                      <code>for&lt;'a&gt; Fn(&amp;'a T)</code> (Higher-Ranked Trait Bounds, HRTB), the caller passes a
                      polymorphic callback that the callee instantiates with a fresh, un-escapable scope token! Rank-1
                      HM cannot express a parameter that stays polymorphic <em>inside</em> a function body.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Universal ∀ vs. Existential ∃ Duality
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      With <strong>Universal</strong> <MathFormula tex="\forall\alpha.\; \tau" />, the{' '}
                      <em>caller</em> picks <MathFormula tex="\alpha" /> and the <em>implementer</em> works for all
                      types. With <strong>Existential</strong> <MathFormula tex="\exists\alpha.\; \tau" />, the{' '}
                      <em>implementer</em> picks a secret <MathFormula tex="\alpha" /> and the <em>caller</em> treats it
                      opaquely—letting <code>Circle</code> and <code>Rect</code> live inside one{' '}
                      <code>Vec&lt;Box&lt;dyn Draw&gt;&gt;</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk left-to-right across the three walls in the diagram above to see where Chapter 4’s Hindley–Milner
                (Algorithm W) intentionally stops so type inference stays decidable:
              </p>
              <ol>
                <li>
                  <strong>Wall 1 — Higher-Rank Polymorphism (∀ inside parameters):</strong> HM only allows{' '}
                  <code>∀</code> at the very outside of a <code>let</code>-binding. A callback parameter like{' '}
                  <code>(∀α. α → α) → (Int × Bool)</code> requires System F.
                </li>
                <li>
                  <strong>Wall 2 — Recursive Types (μα. τ):</strong> HM’s occurs check rejects cyclic equations like{' '}
                  <code>α ~ α → β</code>, so self-referential structures need explicit <code>μα. τ</code> types (with{' '}
                  <code>fold</code>/<code>unfold</code> or nominal <code>struct</code> wrappers).
                </li>
                <li>
                  <strong>Wall 3 — Existential Hiding (∃α. τ):</strong> Storing mixed concrete types inside a single
                  collection (like <code>Vec&lt;Box&lt;dyn Draw&gt;&gt;</code>) requires hiding each item’s private type
                  behind an existential package <code>∃α. (state : α, draw : α → ())</code>.
                </li>
              </ol>
            </>
          ),
          terms: ['System F (Polymorphic λ-Calculus)', 'Impredicative Polymorphism'],
        },
        {
          id: 'explicit-system-f-normalization-curry-howard',
          title: 'Explicit System F (Λα. e), Strong Normalization & Curry–Howard',
          subtitle: 'Impredicative type abstraction, second-order logic proofs, and why every System F program terminates',
          tag: 'Concept · System F Core',
          fragments: 0,
          takeaway:
            'System F adds explicit type abstraction (Λα. e) and type application (e [τ]), corresponds via Curry–Howard to Second-Order Intuitionistic Logic, and satisfies Girard’s Strong Normalization theorem (every well-typed term terminates).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Explicit System F Typing Rules (Church-Style) & Curry–Howard Correspondence"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'T-TyAbs (Type Abstraction / Universal Introduction ∀I)',
                    tex: '\\frac{\\Delta,\\, \\alpha \\;;\\; \\Gamma \\vdash e : \\tau}{\\Delta \\;;\\; \\Gamma \\vdash (\\Lambda\\alpha.\\; e) : \\forall\\alpha.\\; \\tau}',
                    note: 'α is added to type-variable context Δ (α ∉ ftv(Γ)). Under Curry–Howard, proving P(α) for an arbitrary fresh α proves ∀α. P(α)!',
                  },
                  {
                    label: 'T-TyApp (Type Application / Universal Elimination ∀E)',
                    tex: '\\frac{\\Delta \\;;\\; \\Gamma \\vdash e : \\forall\\alpha.\\; \\tau_1 \\qquad \\Delta \\vdash \\tau_2 \\;\\text{well-formed}}{\\Delta \\;;\\; \\Gamma \\vdash e\\,[\\tau_2] : [\\tau_2 / \\alpha]\\,\\tau_1}',
                    note: 'Impredicativity: τ₂ can ITSELF contain ∀ quantifiers (e.g., id [∀β. β → β])! This self-referential power lets System F encode Church numerals and pairs.',
                  },
                  {
                    label: 'β-Reduction for Types & Erasure Semantics',
                    tex: '(\\Lambda\\alpha.\\; e)\\,[\\tau] \\;\\longrightarrow_\\beta\\; [\\tau / \\alpha]\\,e',
                    note: 'In erased (Curry-style) execution, Λα and [τ] carry zero runtime bits—programs execute identical machine code regardless of τ.',
                  },
                  {
                    label: 'Girard’s Strong Normalization Theorem (1972)',
                    tex: '\\emptyset \\;;\\; \\emptyset \\vdash e : \\tau \\;\\implies\\; \\text{EVERY } \\beta\\text{-reduction path from } e \\text{ terminates in finite steps!}',
                    note: 'Proved via reducibility candidates (logical predicates). Consequence: System F CANNOT type Y or Ω—every function is total (and Curry–Howard logic is consistent)!',
                  },
                ]}
              />

              <Callout kind="invariant" title="Encoding Booleans, Pairs & Numerals Inside System F">
                Notice a remarkable connection back to Chapter 3: Church’s encodings are <em>all</em> typable in pure
                System F without built-in types! For example, <MathFormula tex="\text{CBool} := \forall\alpha.\; \alpha \to \alpha \to \alpha" />,{' '}
                <MathFormula tex="\text{CNat} := \forall\alpha.\; (\alpha \to \alpha) \to \alpha \to \alpha" />, and{' '}
                <MathFormula tex="\tau_1 \times \tau_2 := \forall\alpha.\; (\tau_1 \to \tau_2 \to \alpha) \to \alpha" />.
                Only unbounded recursion (<MathFormula tex="Y" />) is excluded by Strong Normalization!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Jean-Yves Girard (1972) invented System F independently in proof theory to prove the consistency of
                second-order arithmetic, and John Reynolds (1974) rediscovered it in computer science as the{' '}
                <strong>polymorphic <MathFormula tex="\lambda" />-calculus</strong>.
              </p>
              <p>
                Why did Girard’s proof of Strong Normalization require a brand-new technique (<em>reducibility candidates</em>,
                the ancestor of logical relations)? Because System F is <strong>impredicative</strong>: instantiating{' '}
                <MathFormula tex="(\forall \alpha.\; \alpha \to \alpha)" /> with <MathFormula tex="[\forall \alpha.\; \alpha \to \alpha]" />{' '}
                creates a type that is <em>syntactically larger</em> than the original type, defeating simple structural
                induction on types!
              </p>
            </>
          ),
          terms: ['Strong Normalization', 'Curry–Howard Isomorphism', 'Impredicative Polymorphism'],
          references: [
            {
              label: 'Interprétation fonctionnelle et élimination des coupures de l’arithmétique d’ordre supérieur',
              authors: 'Girard, J.-Y.',
              venue: 'PhD Thesis, Université Paris VII',
              year: 1972,
            },
            {
              label: 'Towards a Theory of Type Structure',
              authors: 'Reynolds, J. C.',
              venue: 'Programming Symposium (LNCS 19), pp. 408–425',
              year: 1974,
            },
          ],
        },
        {
          id: 'binary-logical-relations-parametricity',
          title: 'Girard–Reynolds Parametricity via Binary Logical Relations',
          subtitle: 'Proving "Theorems for Free!" rigorously: why ∀α. τ functions preserve arbitrary relations between representations',
          tag: 'Concept · Logical Relations',
          fragments: 2,
          takeaway:
            'Reynolds’ Parametricity Theorem states that any well-typed polymorphic expression maps related inputs (v₁, v₂) ∈ R to related outputs—turning type signatures into algebraic laws via Binary Logical Relations.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Binary Logical Relation ⟦τ⟧_ρ ⊆ Val × Val & Free Theorems"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Relational Interpretation at Type Variable α & Arrow τ₁ → τ₂',
                    tex: '(v_1, v_2) \\in \\mathcal{V}\\llbracket \\alpha \\rrbracket_\\eta \\iff (v_1, v_2) \\in \\eta(\\alpha) \\qquad (f_1, f_2) \\in \\mathcal{V}\\llbracket \\tau_1 \\to \\tau_2 \\rrbracket_\\eta \\iff \\forall (a_1, a_2) \\in \\mathcal{V}\\llbracket \\tau_1 \\rrbracket_\\eta.\\; (f_1\\,a_1, f_2\\,a_2) \\in \\mathcal{E}\\llbracket \\tau_2 \\rrbracket_\\eta',
                    note: 'η maps each type variable α to ANY chosen binary relation R ⊆ Val × Val (often the graph of a function h : A → B!).',
                  },
                  {
                    label: '2. Relational Interpretation at Universal ∀α. τ',
                    tex: '(e_1, e_2) \\in \\mathcal{V}\\llbracket \\forall\\alpha.\\; \\tau \\rrbracket_\\eta \\;\\iff\\; \\forall A, B.\\; \\forall R \\subseteq A \\times B.\\; (e_1\\,[A],\\; e_2\\,[B]) \\in \\mathcal{E}\\llbracket \\tau \\rrbracket_{\\eta[\\alpha \\mapsto R]}',
                    note: 'A polymorphic term must behave coherently across EVERY possible relation R between any two concrete types A and B.',
                  },
                  {
                    label: '3. Fundamental Theorem of Logical Relations (Reynolds 1983)',
                    tex: '\\vdash e : \\tau \\;\\implies\\; (e, e) \\in \\mathcal{E}\\llbracket \\tau \\rrbracket_\\emptyset \\quad\\text{(every well-typed term is related to ITSELF!)}',
                    note: 'Plug in R = {(a, h(a)) | a ∈ A} (the graph of an arbitrary function h : A → B) to obtain Wadler’s "Theorems for Free!" automatically!',
                  },
                ]}
              />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>Example 1: f : ∀α. α → α ⇒ f = id</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Pick any concrete value <MathFormula tex="x \in A" /> and choose the singleton relation{' '}
                      <MathFormula tex="R = \{(x, x)\}" />. By the Fundamental Theorem,{' '}
                      <MathFormula tex="(f\,[A]\,x,\; f\,[A]\,x) \in R" />—which forces{' '}
                      <MathFormula tex="f\,[A]\,x = x" />! Zero other implementations exist in pure System F.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Example 2: Representation Independence
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Pick <MathFormula tex="R" /> relating <code>Cartesian(x, y)</code> to <code>Polar(r, θ)</code>{' '}
                      representing the same 2D point. Parametricity guarantees no polymorphic client can tell which
                      internal representation a module uses—mathematically proving refactoring safety!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how <strong>Binary Logical Relations</strong> solve problems that syntactic Progress &amp;
                Preservation alone cannot touch! In Chapter 4 we noted <strong>RustBelt</strong> (Jung et al., POPL 2018)
                proves Rust’s <code>unsafe</code> standard library sound; under the hood, Iris and RustBelt use{' '}
                <em>step-indexed unary/binary logical relations</em> descended directly from Girard–Reynolds!
              </p>
            </>
          ),
          terms: ['Binary Logical Relations', 'Parametricity (Theorems for Free)'],
        },
        {
          id: 'check-system-f-parametricity',
          title: 'Diagnostic Check: System F, Normalization & Parametricity',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.1.1',
          takeaway:
            'System F types higher-rank callbacks and Church encodings via impredicative ∀α, enforces Strong Normalization (forbidding Y), and proves representation independence via binary logical relations.',
          visual: (
            <CheckQuestion
              scenario="Consider a pure System F function g : ∀α. (α → α) → α → α (the exact type of Church numerals)."
              prompt="Using Girard–Reynolds Parametricity and Strong Normalization, what can we conclude about g without reading its body?"
              options={[
                {
                  id: 'a',
                  label: 'g MUST terminate and behave identically to some Church numeral c_n (applying f n times to x)',
                  detail: 'Pick R = {(k, f^k(x)) | k ∈ ℕ} between ℕ and α: Strong Normalization forces a finite n, and R forces g [α] f x = f^n(x).',
                },
                {
                  id: 'b',
                  label: 'g can loop forever via self-application or inspect α with typeof(α) at runtime',
                  detail: 'System F allows arbitrary fixed-point combinators like Y.',
                },
                {
                  id: 'c',
                  label: 'g can only be called once, because Hindley–Milner forbids calling g on both Int and Bool',
                  detail: 'Polymorphic parameters in System F remain Rank-1.',
                },
                {
                  id: 'd',
                  label: 'g must box every element on the heap because System F forbids type erasure',
                  detail: 'Impredicative ∀ requires runtime dictionary passing.',
                },
              ]}
              correctId="a"
              explanation="By Girard’s Strong Normalization theorem, g always terminates in pure System F (no Y combinator exists). By Reynolds’ Parametricity with relation R = {(n, f^n(x))}, evaluating g [ℕ] (+1) 0 yields some finite integer n, and parametricity forces g [A] f x = f^n(x) for every type A!"
            />
          ),
          notes: (
            <>
              <p>
                Under Curry–Howard, <MathFormula tex="\forall\alpha.\; (\alpha \to \alpha) \to \alpha \to \alpha" /> is
                literally the Church representation of Peano natural numbers in second-order logic!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'recursive-types-existentials-closure-conv',
      number: '5.1.2',
      title: 'Iso/Equi-Recursive Types (μα.τ), Existentials (∃α.τ) & Closure Conversion',
      depth: 'mechanism',
      summary:
        'Compare iso-recursive (fold/unfold) vs. equi-recursive (μα. τ ≡ [μα.τ/α]τ) type systems, formalize existential pack/unpack with Skolem escape checks, and see how compilers implement closures via Minamide–Morrisett–Harper Typed Closure Conversion.',
      prerequisites: ['Section 5.1.1 (Explicit System F & Logical Relations)'],
      terms: [
        'Iso-Recursive Type (fold/unfold)',
        'Equi-Recursive Type (μα.τ)',
        'Existential Type (∃α.τ)',
        'Skolem Escape Check',
        'Typed Closure Conversion',
      ],
      slides: [
        {
          id: 'iso-vs-equi-recursive-types',
          title: 'Iso-Recursive (fold/unfold) vs. Equi-Recursive (μα. τ) Types',
          subtitle: 'Restoring recursive data structures and CBV fixed-point combinators safely on top of System F',
          tag: 'Mechanism · Recursive Types',
          fragments: 2,
          takeaway:
            'Iso-recursive types separate μα. τ from its unrolling [μα. τ/α]τ via explicit fold/unfold coercions (used by Rust, Haskell, OCaml ADTs), whereas equi-recursive types treat them as equal infinite trees (TypeScript, OCaml -rectypes).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <IsoVsEquiRecursiveSvg />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Typing Self-Application with Rec&lt;A&gt;</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Define iso-recursive <MathFormula tex="\text{Self}(B) := \mu\alpha.\; (\alpha \to B)" />. Now{' '}
                      <code>λx: Self(B). (unfold x) x</code> typechecks cleanly! In Rust, this is literally{' '}
                      <code>struct Rec&lt;'a, B&gt;(&amp;'a dyn Fn(&amp;Rec&lt;'a, B&gt;) -&gt; B)</code>—breaking
                      Strong Normalization deliberately when recursion is desired.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Equi-Recursive Trap: Contractive Guarding
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In equi-recursive systems, <MathFormula tex="\mu\alpha.\; \alpha" /> is nonsensical (infinite empty
                      alias!). Compilers must enforce <strong>contractiveness</strong>: every recursive reference{' '}
                      <MathFormula tex="\alpha" /> must sit under a type constructor like <code>→</code> or{' '}
                      <code>×</code>, and subtyping uses Amadio–Cardelli coinductive algorithms.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why almost every modern statically typed systems language (Rust, Swift, Haskell, OCaml by default)
                chooses <strong>iso-recursive</strong> types via nominal <code>struct</code> / <code>enum</code> /{' '}
                <code>data</code> declarations: pattern matching on <code>Cons(h, t)</code> performs <code>unfold</code>{' '}
                and constructing <code>Cons(h, t)</code> performs <code>fold</code> invisibly, with zero extra runtime
                instructions, while keeping type inference fast and preventing accidental infinite-type bugs like{' '}
                <code>fn f(x) &#123; f(x)(x) &#125;</code>!
              </p>
            </>
          ),
          terms: ['Iso-Recursive Type (fold/unfold)', 'Equi-Recursive Type (μα.τ)'],
          references: [
            {
              label: 'Subtyping Recursive Types',
              authors: 'Amadio, R. M. & Cardelli, L.',
              venue: 'ACM TOPLAS, 15(4), pp. 575–631',
              year: 1993,
            },
          ],
        },
        {
          id: 'existential-types-and-closure-conversion',
          title: 'Existential Types (∃α. τ) & Typed Closure Conversion (MMH 1996)',
          subtitle: 'Information hiding, Skolem scope-escape checks, and compiling polymorphic closures without losing types',
          tag: 'Mechanism · Existentials & Closures',
          fragments: 0,
          takeaway:
            'Existential types (pack / unpack) hide a concrete representation α behind an abstract interface, enforcing α ∉ ftv(τ_body) against Skolem escape—which is also how Typed Closure Conversion gives closures with different environments a single function type.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Existential Typing Rules & Encoding via ∀ (System F)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'T-Pack (Introduction: Hide Witness Type τ_rep)',
                    tex: '\\frac{\\Delta \\;;\\; \\Gamma \\vdash e : [\\tau_{\\text{rep}} / \\alpha]\\,\\tau}{\\Delta \\;;\\; \\Gamma \\vdash (\\mathbf{pack}\\; \\langle \\tau_{\\text{rep}},\\, e \\rangle \\;\\mathbf{as}\\; \\exists\\alpha.\\; \\tau) : \\exists\\alpha.\\; \\tau}',
                    note: 'Two packages pack⟨Int, ...⟩ and pack⟨String, ...⟩ share the exact same type ∃α. τ so they fit inside one homogeneous Vec!',
                  },
                  {
                    label: 'T-Unpack (Elimination + Skolem Escape Guard)',
                    tex: '\\frac{\\Delta \\;;\\; \\Gamma \\vdash e_1 : \\exists\\alpha.\\; \\tau_1 \\qquad \\Delta,\\, \\alpha \\;;\\; \\Gamma,\\, x : \\tau_1 \\vdash e_2 : \\tau_2 \\qquad \\alpha \\notin \\mathrm{ftv}(\\tau_2)}{\\Delta \\;;\\; \\Gamma \\vdash (\\mathbf{unpack}\\; \\langle \\alpha,\\, x \\rangle = e_1 \\;\\mathbf{in}\\; e_2) : \\tau_2}',
                    note: 'The side condition α ∉ ftv(τ₂) is the Skolem Escape Check: you can pass x to operations inside τ₁, but you cannot return a raw α out of unpack!',
                  },
                  {
                    label: 'Typed Closure Conversion (Minamide–Morrisett–Harper, POPL 1996)',
                    tex: '\\llbracket A \\to B \\rrbracket_{\\text{cc}} \\;=\\; \\exists\\,\\mathrm{Env}.\\; \\big(\\,\\mathrm{Env} \\;\\times\\; ((\\mathrm{Env} \\times \\llbracket A \\rrbracket_{\\text{cc}}) \\to \\llbracket B \\rrbracket_{\\text{cc}})\\,\\big)',
                    note: 'Recall Ch 2 closures: λx. x + y captures y:Int (Env=Int), whereas λx. x + 1 captures nothing (Env=Unit). Existential ∃Env hides the environment layout so both have the SAME function type!',
                  },
                ]}
              />

              <StateTrace
                title="Comparing Two Closures of Type (Int → Int) After Typed Closure Conversion"
                columns={['Source Closure', 'Captured Free Vars', 'Existential Package ∃Env. (Env × Code)']}
                steps={[
                  {
                    label: 'Closure 1',
                    summary: 'f₁ = λx:Int. x + y (free variable y : Int in scope).',
                    state: {
                      Env_Type: 'τ_rep = Int',
                      Env_Value: 'env₁ = (y)',
                      Code_Ptr: 'λ(e:Int, x:Int). x + e',
                    },
                  },
                  {
                    label: 'Closure 2',
                    summary: 'f₂ = λx:Int. x + a + b (free variables a:Int, b:Int).',
                    state: {
                      Env_Type: 'τ_rep = Int × Int',
                      Env_Value: 'env₂ = (a, b)',
                      Code_Ptr: 'λ(e:Int×Int, x:Int). x + e.0 + e.1',
                    },
                  },
                  {
                    label: 'Call Site',
                    summary: 'Caller receives ANY c : ∃Env. (Env × ((Env × Int) → Int)), unpacks ⟨α, (env, code)⟩, calls code(env, 5).',
                    status: 'ok',
                    state: {
                      Env_Type: 'abstract Skolem α',
                      Env_Value: 'env : α',
                      Code_Ptr: 'code(env, 5) : Int  (α ∉ ftv(Int) ✓)',
                    },
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how <strong>Typed Closure Conversion</strong> (Minamide, Morrisett, &amp; Harper, POPL 1996) unifies
                Chapter 2 (Closures &amp; Upvalues) with Type Theory! Earlier compilers threw away all types right before
                closure conversion because two functions of type <code>Int → Int</code> might capture completely
                different stack/heap environments. By packing the environment inside an <strong>existential type</strong>{' '}
                <MathFormula tex="\exists\text{Env}" />, Typed Assembly Language (TAL) and modern IRs (like Rust’s MIR
                and GHC Core) remain 100% type-checked all the way down to machine registers!
              </p>
              <Callout kind="production" title="Rust `dyn Trait` Fat Pointers Are Existential Packages">
                Look at a Rust trait object <code>&amp;dyn Fn(i32) -&gt; i32</code> (Chapter 7): its two machine words
                are <code>(data_ptr, vtable_ptr)</code>. That is literally an existential package{' '}
                <MathFormula tex="\exists\,\text{Env}.\; (\text{\&amp;Env} \times \text{VTable}(\text{Env}))" />!
              </Callout>
            </>
          ),
          terms: ['Existential Type (∃α.τ)', 'Skolem Escape Check', 'Typed Closure Conversion'],
          references: [
            {
              label: 'Typed Closure Conversion',
              authors: 'Minamide, Y., Morrisett, G., & Harper, R.',
              venue: 'POPL 1996, pp. 271–283',
              year: 1996,
            },
          ],
        },
        {
          id: 'check-iso-equi-existential',
          title: 'Diagnostic Check: Recursive Types & Existential Skolem Escape',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.1.2',
          takeaway:
            'Existential unpack enforces α ∉ ftv(τ_body) so private representation types never escape, while Typed Closure Conversion uses ∃Env to give closures with different free variables one shared type.',
          visual: (
            <CheckQuestion
              scenario="A language supports existential packages `pkg : ∃α. { state: α, step: α → (Int × α) }`. A developer writes `let leaked = unpack ⟨α, obj⟩ = pkg in obj.state`."
              prompt="Why MUST the type checker reject `leaked`, and what would break if it were allowed?"
              options={[
                {
                  id: 'a',
                  label: 'Because existential types are equi-recursive and loop forever during unification',
                  detail: 'Existential unpacking causes infinite coinductive expansions.',
                },
                {
                  id: 'b',
                  label: 'Because unpack allocates on the heap and cannot return primitive integers',
                  detail: 'Only boxed pointers can cross unpack boundaries.',
                },
                {
                  id: 'c',
                  label: 'Because System F forbids returning any struct field from a function',
                  detail: 'Record projections violate Girard’s Strong Normalization.',
                },
                {
                  id: 'd',
                  label: 'Because α ∈ ftv(α) violates T-Unpack’s α ∉ ftv(τ_body) guard—leaking state outside lets callers mix incompatible concrete witnesses from two different packages',
                  detail: 'If pkg₁ packs Int and pkg₂ packs String, escaping α would let code pass Int into String’s step function (unsound!).',
                },
              ]}
              correctId="d"
              explanation="Rule T-Unpack binds α as a fresh Skolem type variable scoped strictly to the body of unpack, requiring α ∉ ftv(τ_body). If `obj.state : α` escaped, there is no valid type τ₂ independent of α to give `leaked`—and worse, mixing fields from two different existential packages of the same ∃α type would cause type confusion (unsoundness)!"
            />
          ),
          notes: (
            <>
              <p>
                Notice that inside <code>unpack</code>, returning <code>let (_, n) = obj.step(obj.state) in n</code>{' '}
                has body type <code>Int</code> (<MathFormula tex="\alpha \notin \text{ftv}(\text{Int})" />), which passes
                cleanly!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
