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
import { HindleyMilnerTypeLab } from './labs/HindleyMilnerTypeLab';

function PolymorphismTaxonomySvg() {
  const cols = [
    {
      title: '1. Ad-hoc Polymorphism',
      sub: 'Overloading · Typeclasses · Rust Traits',
      sig: 'add : Num a ⇒ a → a → a',
      impl: 'Distinct code per concrete type!',
      ex: 'Int vs. Float specialized codegen',
      tone: 'warn' as const,
    },
    {
      title: '2. Subtype Polymorphism',
      sub: 'Inclusion (S <: T) · Interface Subtyping',
      sig: 'area : Shape → f64',
      impl: 'Dynamic dispatch via virtual table (vtable)',
      ex: 'Accepts Circle, Rect (S <: Shape)',
      tone: 'accent' as const,
    },
    {
      title: '3. Parametric Polymorphism',
      sub: 'System F · Hindley–Milner (HM)',
      sig: 'id : ∀α. α → α',
      impl: 'ONE uniform rule, oblivious to α',
      ex: 'Parametricity: f(map g xs) ≡ map g (f xs)',
      tone: 'ok' as const,
    },
  ];

  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Ad-hoc polymorphism, Subtype polymorphism, and Parametric polymorphism"
    >
      <rect x="12" y="8" width="796" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="30" fontSize="11.8" fontWeight="700" fill="var(--text)">
        Strachey / Cardelli–Wegner Taxonomy: Three Distinct Meanings of "One Function, Many Types"
      </text>

      {cols.map((col, idx) => {
        const x = 26 + idx * 258;
        const fill =
          col.tone === 'warn'
            ? 'var(--warn-soft)'
            : col.tone === 'accent'
            ? 'var(--accent-soft)'
            : 'var(--ok-soft)';
        const stroke =
          col.tone === 'warn' ? 'var(--warn)' : col.tone === 'accent' ? 'var(--accent)' : 'var(--ok)';
        return (
          <g key={col.title} transform={`translate(${x}, 44)`}>
            <rect x="0" y="0" width="244" height="146" rx="8" fill={fill} stroke={stroke} strokeWidth="1.6" />
            <text x="12" y="22" fontSize="11.2" fontWeight="700" fill={stroke}>
              {col.title}
            </text>
            <text x="12" y="38" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {col.sub}
            </text>
            <rect x="10" y="50" width="224" height="30" rx="5" fill="var(--bg-elevated)" stroke={stroke} strokeWidth="1.1" />
            <text x="122" y="69" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {col.sig}
            </text>
            <text x="12" y="102" fontSize="9.6" fontWeight="700" fill="var(--text)">
              {col.impl}
            </text>
            <text x="12" y="122" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {col.ex}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function HmStratificationSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Hindley-Milner stratification into Monotypes tau and top-level Polytypes sigma, contrasting let-polymorphism with monomorphic lambda parameters"
    >
      {/* Left: Grammar Stratification */}
      <rect x="14" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.6" fontWeight="700" fill="var(--accent)">
        A. Two-Level Type Grammar (Prenex Quantifiers Only)
      </text>
      <text x="30" y="48" fontSize="9.5" fill="var(--text-muted)">
        Full System F allows ∀ inside arrows (undecidable); HM restricts ∀ to outer schemes
      </text>

      <rect x="28" y="62" width="358" height="58" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
      <text x="40" y="81" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        Monotypes τ (No ∀ quantifiers anywhere!)
      </text>
      <text x="40" y="102" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        τ ::= Int | Bool | α | τ₁ → τ₂ | List τ
      </text>

      <rect x="28" y="132" width="358" height="60" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.3" />
      <text x="40" y="151" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Polytypes / Type Schemes σ (∀ only at the root!)
      </text>
      <text x="40" y="172" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        σ ::= τ | ∀α. σ    (e.g. ∀α β. (α → β) → List α → List β)
      </text>

      {/* Right: let vs lambda */}
      <rect x="420" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.6" fontWeight="700" fill="var(--purple)">
        B. Why let Generalizes While λ Parameters Stay Monomorphic
      </text>
      <text x="436" y="48" fontSize="9.5" fill="var(--text-muted)">
        Rank-1 restriction keeps type inference decidable &amp; principal
      </text>

      <rect x="434" y="62" width="358" height="60" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="446" y="82" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        ✓ let id = λx. x in (id 1, id true)
      </text>
      <text x="446" y="101" fontSize="9.5" fill="var(--text-secondary)">
        T-Let stores id : ∀α. α → α in Γ; each use instantiates fresh β!
      </text>

      <rect x="434" y="132" width="358" height="60" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="446" y="152" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        ✗ (λf. (f 1, f true)) (λx. x)
      </text>
      <text x="446" y="171" fontSize="9.5" fill="var(--text-secondary)">
        T-Abs gives f a monotype α (not ∀); f 1 forces Int, f true clashes!
      </text>
    </svg>
  );
}

function ValueRestrictionSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Mutable reference unsoundness when generalizing ref [] without the Value Restriction versus safe compile-time rejection with Wright's Value Restriction"
    >
      {/* Left: Unsound Naive HM + Ref */}
      <rect x="14" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        A. Naive HM + Mutable Refs = Unsound! (Tofte 1990)
      </text>
      <text x="30" y="48" fontSize="9.5" fill="var(--text-muted)">
        If `let r = ref None` generalizes to ∀α. Ref (Option α):
      </text>

      <rect x="28" y="60" width="358" height="34" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.2" />
      <text x="40" y="81" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        1. r := Some 42   (instantiates α ↦ Int)
      </text>

      <rect x="28" y="102" width="358" height="34" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.2" />
      <text x="40" y="123" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        2. (!r) ^ &quot;abc&quot;    (instantiates α ↦ String!)
      </text>

      <rect x="28" y="146" width="358" height="38" rx="5" fill="var(--bg-subtle)" stroke="var(--danger)" strokeWidth="1" />
      <text x="40" y="169" fontSize="9.6" fontWeight="700" fill="var(--danger)">
        Preservation FAILS! Same heap cell read as Int &amp; String → Segfault!
      </text>

      {/* Right: Wright's Value Restriction */}
      <rect x="420" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Wright’s Value Restriction (1995) — Sound &amp; Simple
      </text>
      <text x="436" y="48" fontSize="9.5" fill="var(--text-muted)">
        In `let x = e₁ in e₂`, generalize ∀ ONLY if e₁ is a syntactic value!
      </text>

      <rect x="434" y="60" width="358" height="44" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.2" />
      <text x="446" y="79" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Syntactic Values (Generalize ✓):
      </text>
      <text x="446" y="95" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        λx. e, variables, literals, constructors (None, [])
      </text>

      <rect x="434" y="112" width="358" height="72" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.2" />
      <text x="446" y="131" fontSize="9.8" fontWeight="700" fill="var(--warn)">
        Non-Values (Keep Monomorphic ✗):
      </text>
      <text x="446" y="148" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Function calls like `ref None` or `id []`!
      </text>
      <text x="446" y="167" fontSize="9.3" fill="var(--text-secondary)">
        r stays `Ref (Option α₀)` → step 2 catches `Int ≠ String`!
      </text>
    </svg>
  );
}

export const polymorphismAndHindleyMilnerTopic: Topic = {
  id: 'polymorphism-and-hindley-milner',
  number: '2.2',
  title: 'Parametric Polymorphism & Hindley–Milner (Algorithm W)',
  summary:
    'Distinguish parametricity from ad-hoc/subtype polymorphism, formalize monotype/polytype stratification, trace Robinson unification + Algorithm W, and enforce the Value Restriction.',
  status: 'ready',
  sections: [
    {
      id: 'parametric-polymorphism-let-poly',
      number: '2.2.1',
      title: 'Parametric Polymorphism, Monotypes vs. Polytypes & Let-Polymorphism',
      depth: 'internals',
      summary:
        'Understand System F parametricity ("Theorems for Free!"), why unrestricted System F inference is undecidable, and how Hindley–Milner (HM) enables complete inference via let-polymorphism.',
      prerequisites: ['Section 2.1.1 (Soundness)', 'Section 2.1.2 (Subtyping Variance)'],
      terms: [
        'Parametric Polymorphism',
        'Parametricity (Theorems for Free)',
        'System F',
        'Monotype vs. Type Scheme (Polytype)',
        'Let-Polymorphism',
        'Generalization (gen) & Instantiation (inst)',
        'Free Type Variables (FTV)',
      ],
      slides: [
        {
          id: 'polymorphism-taxonomy-parametricity',
          title: 'Ad-hoc vs. Subtype vs. Parametric Polymorphism (System F)',
          subtitle: 'Why ∀α. α → α gives mathematical theorems from type signatures alone',
          tag: 'Internals · Parametricity',
          fragments: 2,
          takeaway:
            'Parametric polymorphism executes one uniform algorithm oblivious to the concrete type α, yielding Reynolds’ Parametricity ("Theorems for Free!").',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <PolymorphismTaxonomySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Parametricity ("Theorems for Free!")</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Because a pure function <MathFormula tex="f : \forall\alpha.\; \alpha \to \alpha" /> cannot
                      inspect <MathFormula tex="\alpha" /> (no <code>typeof</code>, no ad-hoc trait bounds), any
                      terminating implementation MUST be the identity function! Similarly,{' '}
                      <MathFormula tex="r : \forall\alpha.\; \text{List}\,\alpha \to \text{List}\,\alpha" /> can only
                      drop, duplicate, or reorder existing elements—never invent new ones.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Monomorphization vs. Type Erasure (Boxed)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Compilers implement generics in two opposite ways: <strong>Type Erasure</strong> (OCaml, Haskell,
                      Java generics) compiles <code>id</code> once over uniform word-sized pointers;{' '}
                      <strong>Monomorphization</strong> (Rust, C++ templates) stamps out specialized machine code per
                      concrete type (zero boxing, larger binary size).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                John Reynolds (1983) formalized parametricity via logical relations, and Philip Wadler (1989) popularized
                its consequences in <em>Theorems for Free!</em>: from the type{' '}
                <MathFormula tex="\text{rev} : \forall\alpha.\; \text{List}\,\alpha \to \text{List}\,\alpha" /> alone,
                you immediately obtain the free naturality theorem{' '}
                <MathFormula tex="\text{map}\,g \circ \text{rev} \equiv \text{rev} \circ \text{map}\,g" /> without
                reading a single line of <code>rev</code>’s implementation!
              </p>
              <Callout kind="production" title="Bounded Quantification: Rust Traits & Haskell Typeclasses">
                Real systems combine parametric and ad-hoc polymorphism using <strong>bounded quantification</strong>{' '}
                or <strong>qualified types</strong> (e.g., <code>fn sort&lt;T: Ord&gt;(xs: &amp;mut [T])</code>). Every
                additional trait bound narrows what <code>T</code> can be, trading away parametricity theorems in
                exchange for concrete operations like <code>cmp</code>.
              </Callout>
            </>
          ),
          terms: ['Parametric Polymorphism', 'Parametricity (Theorems for Free)', 'System F'],
          references: [
            {
              label: 'On Understanding Types, Data Abstraction, and Polymorphism',
              authors: 'Cardelli, L. & Wegner, P.',
              venue: 'ACM Computing Surveys, 17(4), pp. 471–523',
              year: 1985,
            },
            {
              label: 'Types, Abstraction and Parametric Polymorphism',
              authors: 'Reynolds, J. C.',
              venue: 'Information Processing 83 (IFIP), pp. 513–523',
              year: 1983,
            },
            {
              label: 'Theorems for Free!',
              authors: 'Wadler, P.',
              venue: 'ACM FPCA (Functional Programming Languages and Computer Architecture), pp. 347–359',
              year: 1989,
            },
          ],
        },
        {
          id: 'hm-monotypes-polytypes-let-poly',
          title: 'Hindley–Milner (HM): Monotypes, Type Schemes & Let-Polymorphism',
          subtitle: 'Why restricting ∀ quantifiers to top-level let-bindings makes full type inference decidable',
          tag: 'Internals · Stratification',
          fragments: 2,
          takeaway:
            'Full System F type inference is undecidable (Wells 1999); Hindley–Milner (HM) recovers decidable principal inference by restricting ∀ quantifiers to prenex let-bound Type Schemes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <HmStratificationSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why System F Inference Is Undecidable</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In System F (Girard 1972 / Reynolds 1974), <MathFormula tex="\forall" /> can sit inside function
                      arguments (Rank-2 and higher: <MathFormula tex="(\forall\alpha.\; \alpha \to \alpha) \to \text{Int}" />
                      ). Joe Wells (1999) proved that reconstructing System F types for unannotated{' '}
                      <MathFormula tex="\lambda" />-terms reduces to semi-unification and is{' '}
                      <strong>undecidable</strong>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Principal Type Property of HM</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Hindley (1969), Milner (1978), and Damas (1982) achieved the sweet spot: every typable{' '}
                      <strong>HM</strong> expression has a unique <strong>principal (most general) type scheme</strong>{' '}
                      <MathFormula tex="\sigma" />, computable without a single user type annotation—so{' '}
                      <code>let</code>-bindings stay polymorphic while <MathFormula tex="\lambda" />-parameters stay
                      Rank-1 monomorphic.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the subtle difference between <code>let x = e₁ in e₂</code> and its syntactic sugar in untyped{' '}
                <MathFormula tex="\lambda" />-calculus <MathFormula tex="(\lambda x.\; e_2)\, e_1" />! In Chapter 1’s
                operational semantics they behave identically under Call-by-Value, yet in Hindley–Milner type systems
                they have <strong>different typing power</strong>: <code>let</code> triggers generalization of{' '}
                <MathFormula tex="e_1" /> into a polytype <MathFormula tex="\sigma" />, whereas{' '}
                <MathFormula tex="\lambda x" /> forces <MathFormula tex="x" /> to receive a single monotype{' '}
                <MathFormula tex="\tau" />.
              </p>
              <Callout kind="research" title="Rank-N Types in Haskell & OCaml">
                Modern Haskell (<code>RankNTypes</code>) and OCaml (locally abstract types / polymorphic record fields)
                let programmers opt into Rank-2+ functions like <code>runST :: (forall s. ST s a) -&gt; a</code> by
                requiring an <strong>explicit type annotation</strong> at the Rank-2 boundary—sidestepping Wells’
                undecidability theorem!
              </Callout>
            </>
          ),
          terms: ['Monotype vs. Type Scheme (Polytype)', 'Let-Polymorphism', 'System F'],
          references: [
            {
              label: 'A Theory of Type Polymorphism in Programming',
              authors: 'Milner, R.',
              venue: 'Journal of Computer and System Sciences, 17(3), pp. 348–375',
              year: 1978,
            },
            {
              label: 'Principal Type-Schemes for Functional Programs',
              authors: 'Damas, L. & Milner, R.',
              venue: 'ACM POPL, pp. 207–212',
              year: 1982,
            },
            {
              label: 'Typability and Type Checking in System F Are Equivalent and Undecidable',
              authors: 'Wells, J. B.',
              venue: 'Annals of Pure and Applied Logic, 98(1–3), pp. 111–156',
              year: 1999,
            },
          ],
        },
        {
          id: 'generalization-instantiation-ftv',
          title: 'Generalization (gen) & Instantiation (inst): The Free Type Variables (FTV) Rule',
          subtitle: 'Why subtracting ftv(Γ) prevents unsound variable capture across outer λ-binders',
          tag: 'Internals · Damas–Milner',
          fragments: 0,
          takeaway:
            'Instantiation replaces quantified variables with fresh monotype variables at each variable use; Generalization quantifies only variables free in τ that do NOT appear free in the environment Γ.',
          visual: (
            <Derivation
              title="HM Typing Rules: T-Var (Instantiation) & T-Let (Generalization)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Instantiation (T-Var): Specializing a Polytype at a Use Site',
                  tex: '\\frac{x : \\forall\\bar{\\alpha}.\\, \\tau \\in \\Gamma \\qquad \\bar{\\beta}\\;\\text{fresh}}{\\Gamma \\vdash x : [\\bar{\\alpha} \\mapsto \\bar{\\beta}]\\tau} \\quad (\\text{inst})',
                  note: 'Every occurrence of id gets fresh variables βᵢ so (id 1) and (id true) never constrain each other.',
                },
                {
                  label: 'Generalization Operator: Quantifying Variables Not Pinned by Γ',
                  tex: '\\text{gen}(\\Gamma, \\tau) \\;=\\; \\forall\\bar{\\alpha}.\\, \\tau \\qquad \\text{where } \\bar{\\alpha} = \\text{ftv}(\\tau) \\setminus \\text{ftv}(\\Gamma)',
                  note: 'Only variables free in τ AND absent from ftv(Γ) (Free Type Variables of the environment) may be generalized!',
                },
                {
                  label: 'T-Let Rule (Bind Generalized Scheme σ into Γ for Body e₂)',
                  tex: '\\frac{\\Gamma \\vdash e_1 : \\tau_1 \\qquad \\Gamma,\\, x : \\text{gen}(\\Gamma, \\tau_1) \\vdash e_2 : \\tau_2}{\\Gamma \\vdash \\mathbf{let}\\; x = e_1 \\;\\mathbf{in}\\; e_2 : \\tau_2}',
                  note: 'e₁ is inferred to monotype τ₁, generalized with respect to Γ, then bound as scheme σ inside e₂.',
                },
                {
                  label: 'Counterexample Explaining "\\ ftv(Γ)": λx. let y = x in (y 1, y true)',
                  tex: '\\Gamma = \\{x : \\alpha\\} \\implies \\text{ftv}(\\Gamma) = \\{\\alpha\\} \\implies \\text{gen}(\\Gamma, \\alpha) = \\alpha\\;(\\text{NOT } \\forall\\alpha.\\,\\alpha!)',
                  note: 'If α were generalized here, y could behave as both Int→β and Bool→γ even though x is one single monomorphic λ-argument!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Think of <MathFormula tex="\text{ftv}(\Gamma)" /> as the type-level analog of{' '}
                <strong>free variables in lexical scoping</strong> (Chapter 1): a type variable <MathFormula tex="\alpha" />{' '}
                already mentioned in an enclosing <MathFormula tex="\lambda" />-binding belongs to that outer scope, so
                an inner <code>let</code> is forbidden from quantifying over it!
              </p>
              <Callout kind="invariant" title="De Bruijn Level Optimization (Remy / OCaml)">
                Scanning all of <MathFormula tex="\text{ftv}(\Gamma)" /> on every <code>let</code> costs{' '}
                <MathFormula tex="O(|\Gamma|)" />. Production compilers (OCaml, Rust’s inference engine) tag every fresh
                type variable with its integer <strong>nesting level</strong> (scope depth): unifying an outer variable
                with an inner one lowers the inner variable’s level, so <code>gen</code> becomes an{' '}
                <MathFormula tex="O(|\tau|)" /> check: <code>var.level &gt; current_level</code>!
              </Callout>
            </>
          ),
          terms: ['Generalization (gen) & Instantiation (inst)', 'Free Type Variables (FTV)'],
          references: [
            {
              label: 'Principal Type-Schemes for Functional Programs',
              authors: 'Damas, L. & Milner, R.',
              venue: 'ACM POPL, pp. 207–212',
              year: 1982,
            },
          ],
        },
        {
          id: 'check-parametric-let-poly',
          title: 'Diagnostic Check: Let-Polymorphism & Generalization Scope',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 2.2.1',
          fragments: 0,
          takeaway:
            'gen(Γ, τ) excludes ftv(Γ) so variables bound by an outer λ remain monomorphic across inner let-bindings.',
          visual: (
            <CheckQuestion
              scenario="Consider the expression: λx. (let y = x in (y 1, y true)). Here `x` is a λ-bound parameter, and `y` is a let-bound alias of `x`."
              prompt="How does Hindley–Milner (HM) type-check `let y = x in (y 1, y true)`?"
              options={[
                {
                  id: 'a',
                  label: 'It rejects the term with a unification error (Int ≠ Bool)',
                  detail: 'Because x : α is in ftv(Γ), gen(Γ, α) cannot quantify α; y stays monomorphic α and cannot be both Int→β and Bool→γ.',
                },
                {
                  id: 'b',
                  label: 'It generalizes y : ∀α. α and succeeds with type (∀α. α) → (β × γ)',
                  detail: 'Every let-binding generalizes all type variables in τ₁ unconditionally.',
                },
                {
                  id: 'c',
                  label: 'It succeeds because x is automatically promoted to Rank-2 polymorphism',
                  detail: 'HM infers Rank-2 types on λ parameters whenever a let sits inside.',
                },
                {
                  id: 'd',
                  label: 'It fails the occurs check because y aliases x inside the same scope',
                  detail: 'Aliasing x as y creates a cyclic constraint α ~ α → β.',
                },
              ]}
              correctId="a"
              explanation="When entering `λx`, Γ becomes `{ x : α }`, so `ftv(Γ) = { α }`. At `let y = x`, `gen(Γ, α) = ∀(ftv(α) \\ ftv(Γ)). α = ∀∅. α = α`—nothing is generalized! Thus `y` shares the single monotype `α` with `x`, forcing `y 1` (`α ~ Int → β`) and `y true` (`α ~ Bool → γ`) to clash on `Int ≠ Bool`."
            />
          ),
          notes: (
            <p>
              Compare this with <code>let id = λx. x in (id 1, id true)</code>: in that case <code>λx. x</code> is{' '}
              <em>closed</em> inside the right-hand side of <code>let</code>, so at the <code>let</code> boundary{' '}
              <MathFormula tex="\text{ftv}(\Gamma) = \emptyset" />, allowing <MathFormula tex="\alpha" /> to generalize
              to <MathFormula tex="\forall\alpha.\; \alpha \to \alpha" />!
            </p>
          ),
        },
      ],
    },
    {
      id: 'algorithm-w-unification-sota',
      number: '2.2.2',
      title: 'Algorithm W, Unification, Occurs Check, Value Restriction & HM Type Lab',
      depth: 'sota',
      summary:
        'Trace Robinson unification and the occurs check, step through Algorithm W’s substitution composition, enforce the Value Restriction for mutable refs, and solve cases in the interactive POE Lab.',
      prerequisites: ['Section 2.2.1 (Let-Polymorphism & Generalization)'],
      terms: [
        'Algorithm W',
        'Robinson Unification',
        'Most General Unifier (MGU)',
        'Occurs Check',
        'Value Restriction',
        'Bidirectional Typing',
      ],
      slides: [
        {
          id: 'robinson-unification-occurs-check',
          title: 'Robinson Unification, Most General Unifier (MGU) & The Occurs Check',
          subtitle: 'Solving structural type equations bottom-up while forbidding infinite cyclic types',
          tag: 'SOTA · Unification',
          fragments: 0,
          takeaway:
            'Robinson unification computes the unique Most General Unifier (MGU) by structural decomposition, and the occurs check (α ∉ ftv(τ)) prevents cyclic infinite types like α = α → β.',
          visual: (
            <StateTrace
              title="Robinson Unification Trace: (α → Int) ~ (Bool → β), Then Self-App λx. x x"
              columns={['Equation / Variable', 'Active State', 'Unification Rule']}
              steps={[
                {
                  label: 'Init Constraint',
                  summary: 'Unify two arrow types (α → Int) and (Bool → β) with empty substitution S = ∅.',
                  state: {
                    Worklist: '[(α → Int) ~ (Bool → β)]',
                    Subst_S: '{}',
                    OccursCheck: 'idle',
                  },
                },
                {
                  label: 'Decompose Arrow',
                  summary: 'Both sides are → constructors: split into domain equation (α ~ Bool) and codomain equation (Int ~ β).',
                  state: {
                    Worklist: '[α ~ Bool, Int ~ β]',
                    Subst_S: '{}',
                    OccursCheck: 'structural match (→)',
                  },
                },
                {
                  label: 'Bind α ↦ Bool',
                  summary: 'α is a variable and α ∉ ftv(Bool): emit [α ↦ Bool] and apply it to remaining equations.',
                  state: {
                    Worklist: '[Int ~ β]',
                    Subst_S: '{ α ↦ Bool }',
                    OccursCheck: 'α ∉ ftv(Bool) ✓',
                  },
                },
                {
                  label: 'Bind β ↦ Int (MGU)',
                  summary: 'β ∉ ftv(Int): compose [β ↦ Int] ◦ S to obtain Most General Unifier (MGU). Both sides equal Bool → Int!',
                  status: 'ok',
                  state: {
                    Worklist: '[] (empty — solved!)',
                    Subst_S: '{ α ↦ Bool, β ↦ Int }',
                    OccursCheck: 'β ∉ ftv(Int) ✓',
                  },
                },
                {
                  label: 'Occurs Check Trap (λx. x x)',
                  summary: 'Now test self-application x x where x : α yields α ~ α → γ. Because α ∈ ftv(α → γ), unification ABORTS!',
                  status: 'fault',
                  state: {
                    Worklist: '[α ~ α → γ]',
                    Subst_S: 'ABORTED (cyclic type)',
                    OccursCheck: 'FAIL: α ∈ {α, γ} ✗',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                J. A. Robinson (1965) proved that structural unification over first-order terms is decidable and,
                whenever a unifier exists, produces a unique (up to variable renaming) <strong>Most General Unifier (MGU)</strong>{' '}
                <MathFormula tex="S" />: any other unifier <MathFormula tex="S'" /> factors through <MathFormula tex="S" />{' '}
                as <MathFormula tex="S' = R \circ S" />.
              </p>
              <Callout kind="pitfall" title="Why Union-Find Replaces Eager Substitution in Production">
                In textbook Algorithm W, applying substitution <MathFormula tex="S" /> eagerly across the worklist can
                cause exponential term duplication on pathological inputs like{' '}
                <code>let f1 = λx. (x, x) in let f2 = λx. f1 (f1 x) in ...</code> (exponential type size—Mairson
                1990 proved ML typability is <strong>DEXPTIME-complete</strong>, though linear in practice!). Production
                compilers represent types as a shared <strong>DAG (Directed Acyclic Graph)</strong> using{' '}
                <strong>Union-Find</strong> with path compression so unification runs in near-linear amortized time!
              </Callout>
            </>
          ),
          terms: ['Robinson Unification', 'Most General Unifier (MGU)', 'Occurs Check'],
          references: [
            {
              label: 'A Machine-Oriented Logic Based on the Resolution Principle',
              authors: 'Robinson, J. A.',
              venue: 'Journal of the ACM (JACM), 12(1), pp. 23–41',
              year: 1965,
            },
            {
              label: 'Types and Programming Languages (TAPL), Ch. 22.4',
              authors: 'Pierce, B. C.',
              venue: 'MIT Press',
              year: 2002,
            },
          ],
        },
        {
          id: 'algorithm-w-walkthrough',
          title: 'Algorithm W: Bottom-Up Principal Type Inference with Substitutions',
          subtitle: 'Thread substitutions S₁, S₂, S₃ cleanly across Var, Abs, App, and Let AST nodes',
          tag: 'SOTA · Algorithm W',
          fragments: 0,
          takeaway:
            'Algorithm W walks the Abstract Syntax Tree (AST) recursively, returning (Subst, Type) at each node while threading substitutions chronologically so earlier bindings constrain later subexpressions.',
          visual: (
            <CodeWalkthrough
              title="Damas–Milner Algorithm W (Core Inference Engine)"
              filename="algorithm_w.py"
              language="python"
              code={`def infer(env, expr):
    if isinstance(expr, Var):
        scheme = env[expr.name]
        return ({}, instantiate(scheme))

    if isinstance(expr, Abs):
        alpha = fresh_tv()
        env2 = {**env, expr.param: Scheme([], alpha)}
        s1, body_ty = infer(env2, expr.body)
        return (s1, Arrow(apply_subst(s1, alpha), body_ty))

    if isinstance(expr, App):
        s1, fn_ty = infer(env, expr.fn)
        s2, arg_ty = infer(apply_env(s1, env), expr.arg)
        ret_tv = fresh_tv()
        s3 = unify(apply_subst(s2, fn_ty), Arrow(arg_ty, ret_tv))
        return (compose(s3, compose(s2, s1)), apply_subst(s3, ret_tv))

    if isinstance(expr, Let):
        s1, val_ty = infer(env, expr.rhs)
        env1 = apply_env(s1, env)
        scheme = generalize(env1, val_ty)  # Value Restriction check here!
        env2 = {**env1, expr.name: scheme}
        s2, body_ty = infer(env2, expr.body)
        return (compose(s2, s1), body_ty)`}
              steps={[
                {
                  title: 'Var: Instantiate Polytype with Fresh Type Variables',
                  tag: 'T-Var',
                  lines: [2, 3, 4],
                  explanation:
                    'Look up `expr.name` in `env` and replace its quantified `∀ᾱ` variables with fresh monotype variables so every call site stays independent.',
                },
                {
                  title: 'Abs (λx. body): Guess Fresh α, Refine After Body',
                  tag: 'T-Abs',
                  lines: [6, 7, 8, 9, 10],
                  explanation:
                    'Bind `x` to a monomorphic `Scheme([], alpha)`, infer the body under `env2` to get `(s1, body_ty)`, then apply `s1` to `alpha` so constraints discovered inside `body` refine the parameter type!',
                },
                {
                  title: 'App (f arg): Thread s1 → s2 → Unify with Arrow',
                  tag: 'T-App',
                  lines: [12, 13, 14, 15, 16, 17],
                  explanation:
                    'Crucial detail: infer `arg` under `apply_env(s1, env)` so constraints learned from `fn` propagate into `arg`. Then unify `apply_subst(s2, fn_ty)` with `arg_ty -> ret_tv` and compose `s3 ∘ s2 ∘ s1`.',
                },
                {
                  title: 'Let (let x = rhs in body): Generalize Against Refined Env',
                  tag: 'T-Let',
                  lines: [19, 20, 21, 22, 23, 24, 25],
                  explanation:
                    'Infer `rhs`, apply `s1` to `env` BEFORE calling `generalize(env1, val_ty)` (otherwise stale variables in `env` get missed!), bind `scheme` for `x`, and infer `body`.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice line 21’s ordering invariant: we apply <MathFormula tex="S_1" /> to <MathFormula tex="\Gamma" />{' '}
                <em>before</em> calling <code>generalize</code>! And in line 16, we apply <MathFormula tex="S_2" /> to{' '}
                <code>fn_ty</code> before unifying—forgetting either substitution application is one of the classic bugs
                when implementing Algorithm W from scratch.
              </p>
              <Callout kind="research" title="From Algorithm W to Constraint-Based HM(X) & OutsideIn(X)">
                While Algorithm W interleaves AST traversal with eager unification, modern compilers split inference into
                two clean phases: <strong>(1) Constraint Generation</strong> (emit typing constraints{' '}
                <MathFormula tex="C" /> in a single pass) and <strong>(2) Constraint Solving</strong> (solve{' '}
                <MathFormula tex="C" /> with unification, typeclasses, and trait resolution). Glasgow Haskell Compiler
                (GHC) uses <strong>OutsideIn(X)</strong> to combine HM inference with Generalized Algebraic Data Types
                (GADTs) and type families.
              </Callout>
            </>
          ),
          terms: ['Algorithm W'],
          references: [
            {
              label: 'Principal Type-Schemes for Functional Programs',
              authors: 'Damas, L. & Milner, R.',
              venue: 'ACM POPL, pp. 207–212',
              year: 1982,
            },
            {
              label: 'The Essence of ML Type Inference (Advanced Topics in Types and Programming Languages, Ch. 10)',
              authors: 'Pottier, F. & Rémy, D.',
              venue: 'MIT Press',
              year: 2005,
            },
          ],
        },
        {
          id: 'value-restriction-sota',
          title: 'The Value Restriction & State of the Art (SOTA) Type Inference',
          subtitle: 'Keeping polymorphism sound with mutable state, plus Relaxed Value Restriction & Bidirectional Typing',
          tag: 'SOTA · Soundness & Practice',
          fragments: 2,
          takeaway:
            'Wright’s Value Restriction generalizes let-bindings only when the RHS is a syntactic value—preventing mutable references from violating Preservation—while modern compilers pair HM with Bidirectional Typing.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ValueRestrictionSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Relaxed Value Restriction (Garrigue 2004, OCaml)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Pure calls like <code>let xs = List.map f []</code> hit the strict Value Restriction even though
                      immutable lists cannot mutate! Jacques Garrigue (2004) proved you can safely generalize type
                      variables that appear <strong>only in covariant positions</strong> (like <code>List α</code>), while
                      keeping invariant/contravariant positions (like <code>Ref α</code>) monomorphic!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Rust Local Inference &amp; Bidirectional Typing</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Rust requires explicit function signatures (making module boundaries self-documenting and fast to
                      type-check in parallel) and uses HM unification + trait solving only inside function bodies.{' '}
                      <strong>Bidirectional Typing</strong> (Dunfield &amp; Krishnaswami 2021) alternates{' '}
                      <em>synthesis</em> (<MathFormula tex="\Gamma \vdash e \Rightarrow \tau" />) and{' '}
                      <em>checking</em> (<MathFormula tex="\Gamma \vdash e \Leftarrow \tau" />) to support Rank-N
                      polymorphism, Generalized Algebraic Data Types (GADTs), and subtyping cleanly.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why Wright’s 1995 syntactic Value Restriction replaced Tofte’s earlier (1990) imperative type
                variables (<code>&apos;_a</code>): imperative type variables leaked implementation effects into module
                signatures (changing a pure function to allocate an internal memo table broke callers’ types). Checking
                syntactic valuehood on the AST is completely local, easy to explain, and pairs seamlessly with Garrigue’s
                covariance relaxation in OCaml.
              </p>
              <Callout kind="production" title="Weak Type Variables ('_weak1) in OCaml">
                If you write <code>let r = ref []</code> in OCaml’s REPL, OCaml assigns <code>r : &apos;_weak1 list ref</code>.
                That leading underscore means <code>&apos;_weak1</code> is a <em>monomorphic unification placeholder</em>,
                not a polymorphic <code>&apos;a</code>: the very first write (<code>r := [1]</code>) permanently locks{' '}
                <code>r</code> to <code>int list ref</code>!
              </Callout>
            </>
          ),
          terms: ['Value Restriction', 'Bidirectional Typing'],
          references: [
            {
              label: 'Simple Imperative Polymorphism',
              authors: 'Wright, A. K.',
              venue: 'Lisp and Symbolic Computation, 8(4), pp. 343–355',
              year: 1995,
            },
            {
              label: 'Relaxing the Value Restriction',
              authors: 'Garrigue, J.',
              venue: 'FLOPS (LNCS 2998), pp. 196–213',
              year: 2004,
            },
            {
              label: 'Bidirectional Typing',
              authors: 'Dunfield, J. & Krishnaswami, N.',
              venue: 'ACM Computing Surveys, 54(5), Article 98',
              year: 2021,
            },
          ],
        },
        {
          id: 'hindley-milner-type-lab',
          title: 'Interactive Lab: Hindley–Milner (HM) Algorithm W & Unification',
          subtitle: 'Predict at Step 0, then trace Let-Polymorphism, λ-Monotypes, Occurs Check, and Value Restriction',
          tag: 'Interactive Lab · POE Tracer',
          fragments: 0,
          takeaway:
            'Algorithm W generalizes only syntactic values at let-boundaries, rejects polymorphic λ-arguments via monotype unification, and blocks cyclic types via the occurs check.',
          visual: <HindleyMilnerTypeLab />,
          notes: (
            <>
              <p>
                Step through all four presets using Predict → Observe → Explain (POE):
              </p>
              <ol>
                <li>
                  <strong>Let-Polymorphism:</strong> Watch <code>gen</code> turn <code>α₀ → α₀</code> into{' '}
                  <code>∀α. α → α</code>, then instantiate fresh <code>β₁</code> (Int) and <code>β₂</code> (Bool).
                </li>
                <li>
                  <strong>λ-Bound Monotype:</strong> Observe why moving <code>id</code> into a <code>λf</code>{' '}
                  parameter shares one <code>α₀</code> across both calls and triggers an <code>Int ≠ Bool</code> clash.
                </li>
                <li>
                  <strong>Occurs Check (λx. x x):</strong> Watch T-App emit <code>α₀ ~ α₀ → β₁</code> and the occurs
                  check detect <code>α₀ ∈ ftv(α₀ → β₁)</code> before an infinite type tree is constructed.
                </li>
                <li>
                  <strong>Value Restriction:</strong> See why <code>ref []</code> is not a syntactic value, keeping{' '}
                  <code>α₀</code> monomorphic so a later <code>String</code> read cannot corrupt an <code>Int</code>{' '}
                  write.
                </li>
              </ol>
            </>
          ),
          terms: ['Algorithm W', 'Occurs Check', 'Value Restriction'],
        },
        {
          id: 'check-algorithm-w-value-restriction',
          title: 'Diagnostic Check: Unification, Occurs Check & Value Restriction',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 2.2.2',
          fragments: 0,
          takeaway:
            'The occurs check blocks infinite cyclic substitutions (α ~ α → β), and the Value Restriction blocks generalizing non-value expressions like mutable ref allocations.',
          visual: (
            <CheckQuestion
              scenario="An ML compiler has Robinson unification WITH the occurs check enabled, but its maintainer accidentally disables the Value Restriction so EVERY `let x = e₁ in e₂` generalizes all free variables in `e₁` not in `ftv(Γ)`."
              prompt="Which pair of expressions illustrates what happens when the Value Restriction is disabled while the occurs check remains enabled?"
              options={[
                {
                  id: 'a',
                  label: '`λx. x x` now type-checks, while `let id = λx. x in (id 1, id true)` fails',
                  detail: 'Disabling the Value Restriction turns off the occurs check for self-application.',
                },
                {
                  id: 'b',
                  label: '`(λf. (f 1, f true)) (λx. x)` now type-checks as Rank-2, while `ref []` fails',
                  detail: 'Generalizing let-bindings makes λ-bound parameters polymorphic.',
                },
                {
                  id: 'c',
                  label: '`λx. x x` is still rejected by the occurs check, but `let r = ref [] in (r := [1]; hd (!r) ^ "a")` unsoundly compiles and crashes at runtime',
                  detail: 'Occurs check still forbids α ~ α → β, whereas generalizing non-value `ref []` lets r be instantiated as both Int ref and String ref.',
                },
                {
                  id: 'd',
                  label: 'Nothing breaks because Robinson unification guarantees Preservation for mutable cells automatically',
                  detail: 'Most General Unifiers preserve store typing without syntactic restrictions.',
                },
              ]}
              correctId="c"
              explanation={
                'The occurs check operates inside `unify` whenever `α ∈ ftv(τ)`, so `λx. x x` (`α ~ α → β`) is still rejected. However, disabling the Value Restriction inside `let` allows `ref []` (a function application allocating mutable storage) to generalize to `∀α. Ref (List α)`, letting `r := [1]` treat it as `Int` and `hd (!r) ^ "a"` read those same bits as `String`—breaking Preservation!'
              }
            />
          ),
          notes: (
            <p>
              Notice how the two safeguards solve completely orthogonal soundness/termination threats: the{' '}
              <strong>Occurs Check</strong> guards <em>unification</em> against infinite cyclic types (<code>α ~ α → β</code>
              ), whereas the <strong>Value Restriction</strong> guards <em>let-generalization</em> against mutable
              aliasing holes (<code>let r = ref []</code>).
            </p>
          ),
        },
      ],
    },
  ],
};
