import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { DomainTheoryFixpointLab } from './labs/DomainTheoryFixpointLab';

function LiftedDomainsAndDInfSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Flat vs lifted function domains distinguishing bottom from lambda x bottom, and Scott D-infinity inverse limit tower"
    >
      <defs>
        <marker id="dinf-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="dinf-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Unlifted vs Lifted Function Domains */}
      <rect x="12" y="10" width="388" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="26" y="32" fontSize="11" fontWeight="700" fill="var(--accent)">
        A. Unlifted [A → B_⊥] vs. Lifted [A → B_⊥]_⊥
      </text>
      <text x="26" y="48" fontSize="9.2" fill="var(--text-muted)">
        Can a program distinguish `loop` (⊥) from `λx. loop`?
      </text>

      <rect x="24" y="60" width="174" height="86" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.2" />
      <text x="36" y="79" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Unlifted [A → B_⊥]
      </text>
      <text x="36" y="98" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        ⊥_fn = λx. ⊥ (merged!)
      </text>
      <text x="36" y="116" fontSize="8.2" fill="var(--text-secondary)">
        Used in Call-by-Name (CBN):
      </text>
      <text x="36" y="132" fontSize="8.2" fill="var(--text-secondary)">
        seq(⊥, 1) isn’t built-in
      </text>

      <rect x="210" y="60" width="178" height="86" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.3" />
      <text x="222" y="79" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Lifted [A → B_⊥]_⊥
      </text>
      <text x="222" y="98" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        ⊥_new ⊏ [λx. ⊥] (distinct!)
      </text>
      <text x="222" y="116" fontSize="8.2" fill="var(--text-secondary)">
        Used in Call-by-Value (CBV):
      </text>
      <text x="222" y="132" fontSize="8.2" fill="var(--text-secondary)">
        let f = ⊥ diverges; λx.⊥ is val
      </text>

      <rect x="24" y="156" width="364" height="50" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="36" y="176" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        JS/Haskell `seq`: (λ_. 1) (λx. ⊥) = 1, whereas (λ_. 1) ⊥ = ⊥ in CBV!
      </text>
      <text x="36" y="194" fontSize="8.2" fill="var(--text-muted)">
        Lifting (·)_⊥ adds a fresh bottom below λ-values so convergence is observable
      </text>

      {/* Right: Scott's D_infinity Inverse Limit */}
      <rect x="416" y="10" width="392" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="430" y="32" fontSize="11" fontWeight="700" fill="var(--ok)">
        B. Scott’s D_∞ Inverse Limit (Solving D ≅ [D →_cont D])
      </text>
      <text x="430" y="48" fontSize="9.2" fill="var(--text-muted)">
        Start from D₀ = &#123;⊥&#125;; refine iteratively via embedding-projection pairs (eₙ, pₙ)
      </text>

      <rect x="430" y="64" width="66" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.2" />
      <text x="463" y="83" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">D₀</text>
      <text x="463" y="99" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">&#123;⊥&#125;</text>

      <line x1="498" y1="86" x2="522" y2="86" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#dinf-arr-acc)" />

      <rect x="524" y="64" width="84" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.2" />
      <text x="566" y="83" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">D₁</text>
      <text x="566" y="99" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">[D₀ → D₀]</text>

      <line x1="610" y1="86" x2="634" y2="86" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#dinf-arr-acc)" />

      <rect x="636" y="64" width="84" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.2" />
      <text x="678" y="83" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">D₂</text>
      <text x="678" y="99" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">[D₁ → D₁]</text>

      <line x1="722" y1="86" x2="742" y2="86" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#dinf-arr-ok)" />

      <rect x="744" y="64" width="52" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="770" y="83" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">D_∞</text>
      <text x="770" y="99" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--ok)">limit</text>

      <rect x="430" y="122" width="366" height="84" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="442" y="141" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        D_∞ = &#123; (x₀, x₁, x₂, …) ∈ ∏ Dₙ | pₙ(xₙ₊₁) = xₙ &#125;
      </text>
      <text x="442" y="160" fontSize="8.4" fill="var(--text-secondary)">
        • Projections pₙ(f) truncate a function to finite depth n (e.g., pₙ ∘ eₙ = id)
      </text>
      <text x="442" y="177" fontSize="8.4" fill="var(--text-secondary)">
        • Because every f ∈ [D_∞ →_cont D_∞] is determined by its finite projections,
      </text>
      <text x="442" y="194" fontSize="8.4" fontWeight="700" fill="var(--text)">
        cardinality stays bounded: D_∞ ≅ [D_∞ →_cont D_∞] holds up to homeomorphism!
      </text>
    </svg>
  );
}

function AdequacyVsFullAbstractionSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Soundness, Adequacy, and Full Abstraction mapping syntax terms to Scott domains"
    >
      <defs>
        <marker id="fa-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="fa-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Left: Operational World */}
      <rect x="14" y="12" width="330" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="28" y="34" fontSize="11" fontWeight="700" fill="var(--accent)">
        Operational Syntax (PCF Terms)
      </text>
      <text x="28" y="50" fontSize="9.2" fill="var(--text-muted)">
        Observed via contexts C[·] at ground type Nat / Bool
      </text>

      <rect x="28" y="64" width="302" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.2" />
      <text x="40" y="83" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Ground Terms: M →* 42
      </text>
      <text x="40" y="101" fontSize="8.4" fill="var(--text-secondary)">
        Termination &amp; ground values match 1-to-1
      </text>

      <rect x="28" y="132" width="302" height="68" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.3" />
      <text x="40" y="152" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Higher-Order: T₁ ≃_ctx T₂
      </text>
      <text x="40" y="170" fontSize="8.3" fill="var(--text-secondary)">
        For EVERY sequential PCF context C[·],
      </text>
      <text x="40" y="186" fontSize="8.3" fill="var(--text-secondary)">
        C[T₁] ⇓ c  ⇔  C[T₂] ⇓ c (indistinguishable!)
      </text>

      {/* Middle Arrows */}
      <line x1="348" y1="93" x2="468" y2="93" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#fa-arr-ok)" />
      <rect x="358" y="66" width="102" height="20" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.2" />
      <text x="409" y="80" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        ADEQUACY ✓
      </text>

      <line x1="468" y1="166" x2="348" y2="166" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#fa-arr-warn)" />
      <rect x="354" y="139" width="110" height="20" rx="5" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.2" />
      <text x="409" y="153" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        FULL ABSTR ✗
      </text>

      {/* Right: Denotational Domain */}
      <rect x="474" y="12" width="332" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="488" y="34" fontSize="11" fontWeight="700" fill="var(--ok)">
        Denotational Model (Scott Domains)
      </text>
      <text x="488" y="50" fontSize="9.2" fill="var(--text-muted)">
        Compositional meaning ⟦M⟧ = ⟦N⟧ ⇒ M ≃_ctx N (Soundness)
      </text>

      <rect x="488" y="64" width="304" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.2" />
      <text x="500" y="83" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        ⟦M⟧ = 42  ⇔  M →* 42
      </text>
      <text x="500" y="101" fontSize="8.4" fill="var(--text-secondary)">
        Adequate: ⟦M⟧ = ⊥ iff M loops forever!
      </text>

      <rect x="488" y="132" width="304" height="68" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.3" />
      <text x="500" y="152" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Yet ⟦T₁⟧ ≠ ⟦T₂⟧ in Scott Domain!
      </text>
      <text x="500" y="170" fontSize="8.3" fill="var(--text-secondary)">
        Model contains non-sequential `por`:
      </text>
      <text x="500" y="186" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        ⟦T₁⟧(por) = true  ≠  ⊥ = ⟦T₂⟧(por)
      </text>
    </svg>
  );
}

export const denotationalSemanticsAndFullAbstractionTopic: Topic = {
  id: 'denotational-semantics-and-full-abstraction',
  number: '3.2',
  title: 'Denotational Brackets, D_∞, Full Abstraction & 2026 Formal Semantics',
  summary:
    'Give compositional mathematical meanings ⟦e⟧_ρ to loops and recursion, distinguish lifted vs. flat function domains and Scott’s D_∞, contrast Adequacy vs. Full Abstraction (Plotkin’s PCF), and apply Interaction Trees (ITrees) and LLVM Alive2 to compiler optimization verification.',
  status: 'ready',
  sections: [
    {
      id: 'semantic-brackets-lifted-domains-dinf',
      number: '3.2.1',
      title: 'Semantic Brackets ⟦e⟧_ρ, Lifted Domains & Scott’s D_∞',
      depth: 'internals',
      summary:
        'Define compositional denotational semantics for while loops and recursion, explain why Call-by-Value needs lifted function domains, and solve D ≅ [D →_cont D] via Scott’s D_∞ inverse limit.',
      prerequisites: ['Section 3.1.2 (ω-CPOs, Scott Continuity & Kleene Theorem)'],
      terms: [
        'Semantic Bracket (⟦e⟧_ρ)',
        'Compositionality',
        'Lifted Domain (D_⊥)',
        'Scott’s D_∞',
        'Embedding–Projection Pair',
      ],
      slides: [
        {
          id: 'compositional-semantic-brackets-while',
          title: 'Compositional Semantic Brackets ⟦e⟧_ρ for While Loops & Recursion',
          subtitle: 'Every AST node’s mathematical meaning depends ONLY on the meanings of its immediate subtrees',
          tag: 'Internals · Semantic Brackets',
          fragments: 0,
          takeaway:
            'Unlike operational semantics (which steps rewritten syntax), denotational semantics maps ASTs compositionally into mathematical functions: ⟦while b do c⟧ = lfp(Φ) over partial state transformers [Σ → Σ_⊥].',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Denotational Equations (IMP / Functional Language) via Semantic Brackets ⟦·⟧"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Expressions & Stores: ρ / σ : Var → ℤ,  ⟦e⟧ : Σ → ℤ_⊥',
                    tex: '\\llbracket x \\rrbracket_\\sigma = \\sigma(x) \\qquad \\llbracket e_1 + e_2 \\rrbracket_\\sigma = \\llbracket e_1 \\rrbracket_\\sigma +_\\bot \\llbracket e_2 \\rrbracket_\\sigma',
                    note: 'Strict addition (+_⊥) returns ⊥ if either operand evaluates to ⊥, preserving monotonicity.',
                  },
                  {
                    label: '2. Sequencing & Conditionals (Strict Store Propagation)',
                    tex: '\\llbracket c_1; c_2 \\rrbracket(\\sigma) = \\llbracket c_2 \\rrbracket^*(\\llbracket c_1 \\rrbracket(\\sigma)) \\qquad \\text{where } f^*(\\bot) = \\bot,\\; f^*(\\sigma\') = f(\\sigma\')',
                    note: 'Kleisli lifting f* ensures that if c₁ diverges (⊥), c₂ never runs and the sequence also returns ⊥.',
                  },
                  {
                    label: '3. While Loop as Kleene Least Fixed Point',
                    tex: '\\llbracket \\mathbf{while}\\; b \\;\\mathbf{do}\\; c \\rrbracket = \\mathrm{lfp}(\\Phi) \\quad\\text{where}\\quad \\Phi(w)(\\sigma) = \\begin{cases} w^*(\\llbracket c \\rrbracket(\\sigma)) & \\text{if } \\llbracket b \\rrbracket_\\sigma = \\mathrm{true} \\\\ \\sigma & \\text{if } \\llbracket b \\rrbracket_\\sigma = \\mathrm{false} \\\\ \\bot & \\text{if } \\llbracket b \\rrbracket_\\sigma = \\bot \\end{cases}',
                    note: 'Each Kleene step Φⁿ(⊥) models loops executing ≤ n−1 iterations; ⊔_n Φⁿ(⊥) handles arbitrary terminating loops and assigns ⊥ to infinite ones!',
                  },
                  {
                    label: '4. Recursive Functions (let rec f x = e)',
                    tex: '\\llbracket \\mathbf{let\\;rec}\\; f\\,x = e_1 \\;\\mathbf{in}\\; e_2 \\rrbracket_\\rho = \\llbracket e_2 \\rrbracket_{\\rho[f \\mapsto \\mathrm{lfp}(\\lambda g.\\,\\lambda v.\\; \\llbracket e_1 \\rrbracket_{\\rho[f \\mapsto g, x \\mapsto v]})]}',
                    note: 'Compositionality holds: replacing e₁ with any semantically equivalent e₁′ (⟦e₁⟧ = ⟦e₁′⟧) cannot change the meaning of any enclosing program!',
                  },
                ]}
              />

              <Callout kind="invariant" title="Why Compiler Optimizers Love Compositionality">
                Because <MathFormula tex="\llbracket \cdot \rrbracket" /> is a homomorphism from ASTs to domains, proving{' '}
                <MathFormula tex="\llbracket e_1 \rrbracket = \llbracket e_2 \rrbracket" /> locally immediately justifies
                replacing <MathFormula tex="e_1" /> with <MathFormula tex="e_2" /> inside <em>any</em> surrounding program
                context—without re-running whole-program small-step induction!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the philosophical contrast with Chapter 2: Operational semantics tells you <em>how a machine steps</em>{' '}
                through tokens and stack frames; Denotational semantics (Dana Scott &amp; Christopher Strachey, 1971)
                tells you <em>what mathematical object a program denotes</em> independently of machine execution steps.
              </p>
              <p>
                For example, <code>x + 0</code> and <code>x</code> take different numbers of operational steps, yet their
                denotations <MathFormula tex="\llbracket x + 0 \rrbracket_\sigma = \llbracket x \rrbracket_\sigma" /> are
                literally the exact same function!
              </p>
            </>
          ),
          terms: ['Semantic Bracket (⟦e⟧_ρ)', 'Compositionality'],
          references: [
            {
              label: 'Toward a Mathematical Semantics for Computer Languages',
              authors: 'Scott, D. S. & Strachey, C.',
              venue: 'Oxford Programming Research Group PRG-6',
              year: 1971,
            },
          ],
        },
        {
          id: 'lifted-domains-and-scott-dinf',
          title: 'Flat vs. Lifted Function Domains & Scott’s D_∞ Equation',
          subtitle: 'Separating divergent expressions from non-terminating lambda bodies, and solving D ≅ [D →_cont D]',
          tag: 'Internals · Domain Equations',
          fragments: 2,
          takeaway:
            'Call-by-Value requires lifted function domains [A → B_⊥]_⊥ so (λx. ⊥) sits strictly above ⊥, while Scott’s D_∞ constructs a nontrivial solution to D ≅ [D →_cont D] as an inverse limit of continuous approximants.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <LiftedDomainsAndDInfSvg />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Strictness &amp; Lifting (CBV vs. CBN)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In Call-by-Value, evaluating <code>let f = loop() in 1</code> diverges, whereas{' '}
                      <code>let f = (λx. loop()) in 1</code> immediately returns <code>1</code>! In an unlifted function
                      domain <MathFormula tex="[A \to B_\bot]" />, the bottom element <em>is</em>{' '}
                      <MathFormula tex="\lambda x.\,\bot" />, conflating those two programs. Lifting to{' '}
                      <MathFormula tex="[A \to B_\bot]_\bot" /> adds a distinct bottom below all <MathFormula tex="\lambda" />
                      -values.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Scott’s D_∞ Intuition (No Paradox!)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      How does <MathFormula tex="D_\infty \cong [D_\infty \to_{\text{cont}} D_\infty]" /> dodge Cantor’s
                      cardinal explosion? Continuous functions are completely pinned down by their values on{' '}
                      <em>finite/compact</em> basis elements! Starting from <MathFormula tex="D_0 = \{\bot\}" /> and
                      setting <MathFormula tex="D_{n+1} = [D_n \to_{\text{cont}} D_n]" />, the inverse limit{' '}
                      <MathFormula tex="D_\infty" /> embeds every <MathFormula tex="D_n" /> cleanly with{' '}
                      <MathFormula tex="p_n \circ e_n = \text{id}" /> and <MathFormula tex="e_n \circ p_n \sqsubseteq \text{id}" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how lifted domains explain a subtle real-world compiler bug in lazy languages too: in Haskell,{' '}
                <code>undefined :: Int -&gt; Int</code> and <code>(\_ -&gt; undefined) :: Int -&gt; Int</code> are{' '}
                <strong>distinct</strong> when inspected by <code>seq</code> (strict evaluation)! Because Haskell has{' '}
                <code>seq</code>, its function space is actually lifted, which breaks naive <MathFormula tex="\eta" />
                -equivalence (<code>f</code> vs <code>\x -&gt; f x</code>) when <code>f = undefined</code>.
              </p>
              <p>
                Meanwhile, Scott’s <MathFormula tex="D_\infty" /> (1969/1972) was the first mathematical model of the
                untyped <MathFormula tex="\lambda" />-calculus—proving that Church’s calculus and the <MathFormula tex="Y" />{' '}
                combinator have completely rigorous, paradox-free mathematical semantics!
              </p>
            </>
          ),
          terms: ['Lifted Domain (D_⊥)', 'Scott’s D_∞', 'Embedding–Projection Pair'],
          references: [
            {
              label: 'Continuous Lattices',
              authors: 'Scott, D. S.',
              venue: 'Toposes, Algebraic Geometry and Logic, Lecture Notes in Math 274, Springer',
              year: 1972,
            },
          ],
        },
        {
          id: 'check-lifted-domains-dinf',
          title: 'Diagnostic Check: Lifted Domains & Scott’s D_∞',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.2.1',
          takeaway:
            'Call-by-Value distinguishes a diverging expression ⊥ from a lambda value (λx. ⊥) via a lifted domain [A → B_⊥]_⊥, and Scott’s D_∞ resolves D ≅ [D →_cont D] by restricting to Scott-continuous maps.',
          visual: (
            <CheckQuestion
              scenario="You are designing a denotational semantics for a strict Call-by-Value language that includes `let f = e₁ in 42`."
              prompt="Why must the function domain be lifted ([A → B_⊥]_⊥) rather than unlifted ([A → B_⊥]), and how does Scott’s D_∞ avoid Cantor’s theorem?"
              options={[
                {
                  id: 'a',
                  label: 'Unlifted domains cannot represent constant functions like λx. 42',
                  detail: 'Constant functions require lifting to preserve monotonicity.',
                },
                {
                  id: 'b',
                  label: 'Scott’s D_∞ uses sets with D_0 = ∅ and allows non-monotone functions',
                  detail: 'Cantor’s theorem fails on empty base sets.',
                },
                {
                  id: 'c',
                  label: 'Lifting separates ⊥ (diverging e₁) from λx. ⊥ (a valid closure value); D_∞ restricts functions to Scott-continuous maps determined by finite approximations',
                  detail: 'In CBV, let f = (λx. ⊥) in 42 yields 42, whereas let f = ⊥ in 42 diverges; continuity bounds function cardinality.',
                },
                {
                  id: 'd',
                  label: 'Lifted domains forbid Kleene chains of length > 1',
                  detail: 'Lifting forces every while loop to terminate in one step.',
                },
              ]}
              correctId="c"
              explanation="In CBV, evaluating a lambda abstraction (λx. ⊥) immediately succeeds (returning a closure value), so `let f = (λx. ⊥) in 42` returns 42—whereas `let f = loop() in 42` diverges! Thus the denotation of `λx. ⊥` must sit strictly above `⊥`, which requires lifting `[A → B_⊥]_⊥`. Scott’s D_∞ avoids Cantor’s cardinality explosion because continuous maps on an algebraic ω-CPO are uniquely determined by their behavior on finite basis elements."
            />
          ),
          notes: (
            <>
              <p>
                Notice that in pure Call-by-Name without <code>seq</code>, <code>let f = e₁ in 42</code> never inspects{' '}
                <code>f</code>, so both <code>loop()</code> and <code>λx. loop()</code> return <code>42</code>—and
                only applying <code>f</code> to an argument reveals whether <code>f</code> diverges!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'adequacy-full-abstraction-itrees-alive2',
      number: '3.2.2',
      title: 'Adequacy vs. Full Abstraction (PCF), ITrees & LLVM Alive2 (2024–2026)',
      depth: 'sota',
      summary:
        'Prove why adequacy (ground-type agreement) does not imply full abstraction (Plotkin’s PCF & parallel-or), explore 2024–2026 Interaction Trees (ITrees) and LLVM Alive2 poison/UB refinement, and apply denotational refinement to verify compiler peephole rewrites.',
      prerequisites: ['Section 3.2.1 (Semantic Brackets & Lifted Domains)'],
      terms: [
        'Contextual Equivalence',
        'Computational Adequacy',
        'Full Abstraction',
        'Parallel-OR (PCF)',
        'Interaction Trees (ITrees)',
        'LLVM Alive2 / Poison Refinement',
      ],
      slides: [
        {
          id: 'adequacy-vs-full-abstraction-pcf',
          title: 'Adequacy vs. Full Abstraction: Plotkin’s PCF & Parallel-OR',
          subtitle: 'When two operationally identical programs receive different mathematical meanings',
          tag: 'SOTA · Full Abstraction',
          fragments: 2,
          takeaway:
            'Adequacy guarantees ⟦M⟧ = c ⇔ M →* c at observable ground types (so ⟦M⟧ = ⟦N⟧ implies M ≃_ctx N), while Full Abstraction demands the converse—which fails for sequential PCF because Scott domains include parallel-or (por).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <AdequacyVsFullAbstractionSvg />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Soundness &amp; Adequacy (The Safe Half)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Define <strong>contextual equivalence</strong> <MathFormula tex="M \simeq_{\text{ctx}} N" />: for
                      every program context <MathFormula tex="C[\cdot]" /> of ground type (<code>Nat</code>/<code>Bool</code>
                      ), <MathFormula tex="C[M]" /> and <MathFormula tex="C[N]" /> converge to the exact same constant. A
                      model is <strong>adequate</strong> if <MathFormula tex="\llbracket M \rrbracket = c \iff M \to^* c" />{' '}
                      at ground types. Adequacy + compositionality immediately yields{' '}
                      <strong>equational soundness</strong>: <MathFormula tex="\llbracket M \rrbracket = \llbracket N \rrbracket \implies M \simeq_{\text{ctx}} N" />.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Why Full Abstraction Fails in PCF (1977)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      The converse (<MathFormula tex="M \simeq_{\text{ctx}} N \implies \llbracket M \rrbracket = \llbracket N \rrbracket" />
                      ) is <strong>Full Abstraction</strong> (Milner 1977). Plotkin (1977) proved Scott domains are{' '}
                      <em>too big</em> for sequential <code>PCF</code>: the continuous function{' '}
                      <code>por(true, ⊥) = true, por(⊥, true) = true, por(false, false) = false</code> exists in the
                      domain, separating two sequential terms <MathFormula tex="T_1 \simeq_{\text{ctx}} T_2" /> that no
                      single-threaded program can ever distinguish!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why Full Abstraction matters deeply to security and compiler engineers! Suppose a compiler treats
                two source modules <MathFormula tex="M \simeq_{\text{ctx}} N" /> as equivalent, or suppose a
                target-language adversary has capabilities missing from the source language (like memory inspection or{' '}
                <code>por</code> concurrency): then an equivalence that held in the source language breaks in the larger
                target model!
              </p>
              <p>
                Later breakthroughs achieved full abstraction for sequential PCF by replacing raw Scott domains with{' '}
                <strong>Game Semantics</strong> (Abramsky–Jagadeesan–Malacaria and Hyland–Ong, 2000), where meanings
                are sequential dialogue strategies between Player and Opponent rather than arbitrary continuous maps.
              </p>
            </>
          ),
          terms: ['Contextual Equivalence', 'Computational Adequacy', 'Full Abstraction', 'Parallel-OR (PCF)'],
          references: [
            {
              label: 'LCF Considered as a Programming Language',
              authors: 'Plotkin, G. D.',
              venue: 'Theoretical Computer Science, 5(3), pp. 223–255',
              year: 1977,
            },
            {
              label: 'Fully Abstract Models of Programming Languages',
              authors: 'Milner, R.',
              venue: 'Theoretical Computer Science, 4(1), pp. 1–22',
              year: 1977,
            },
            {
              label: 'On Full Abstraction for PCF: I, II, and III',
              authors: 'Hyland, J. M. E. & Ong, C.-H. L.',
              venue: 'Information and Computation, 163(2), pp. 285–408',
              year: 2000,
            },
          ],
        },
        {
          id: 'sota-itrees-and-llvm-alive2',
          title: '2024–2026 SOTA: Interaction Trees (ITrees) & LLVM Alive2 Semantics',
          subtitle: 'Modern compositional denotational semantics powers mechanized compiler proofs and SMT peephole verifiers',
          tag: 'SOTA · 2024–2026 Research',
          fragments: 2,
          takeaway:
            'Interaction Trees (ITrees) represent recursive, divergent, and effectful programs as coinductive event trees in Coq/Rocq, while LLVM Alive2 encodes undef, poison, and UB as a denotational refinement lattice checked by Z3.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="How Modern Formal Semantics Bridges Math & Production Compilers (2024–2026)"
                items={[
                  {
                    label: 'Interaction Trees (ITrees / Vellvm)',
                    value: 95,
                    displayValue: 'Coinductive Coq/Rocq Semantics',
                    tone: 'ok',
                    sublabel: 'Models divergence (Tau), I/O & memory events (Vis), and pure return (Ret) for verified LLVM IR & C.',
                  },
                  {
                    label: 'LLVM Alive2 (Z3 SMT Verifier)',
                    value: 92,
                    displayValue: 'Denotational Poison/UB Lattice',
                    tone: 'accent',
                    sublabel: 'Actively catches miscompilations in upstream LLVM InstCombine, GVN, and LoopVectorize passes.',
                  },
                  {
                    label: 'Game Semantics / Iris Logic',
                    value: 84,
                    displayValue: 'FFI & Unsafe Rust Soundness',
                    tone: 'warn',
                    sublabel: 'Composes cross-language FFI boundaries where sequential/Rust invariants interact with C.',
                  },
                ]}
              />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Interaction Trees (ITrees, POPL 2020 → 2025)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Classical <MathFormula tex="\omega" />-CPOs are hard to animate inside proof assistants like Coq/Rocq
                      or Lean. <strong>Interaction Trees</strong> (Xia et al., POPL 2020) define a coinductive monad{' '}
                      <code>itree E R</code> with three constructors: <code>Ret r</code> (value), <code>Tau t</code>{' '}
                      (silent step / divergence via infinite <code>Tau</code>s), and <code>Vis e k</code> (external
                      memory/syscalls). Projects like <strong>Vellvm</strong> (2021–2025) use ITrees to give full
                      executable denotational semantics to LLVM IR!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. LLVM Alive2 (PLDI 2021 → 2026 CI)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Why did LLVM IR need <strong>Alive2</strong> (Lopes et al., PLDI 2021)? Because C/LLVM mixes
                      three subtle error grades: <code>undef</code> (arbitrary bit-pattern per read),{' '}
                      <code>poison</code> (deferred UB value flowing through expressions), and <strong>immediate UB</strong>{' '}
                      (branching on poison / divide-by-zero). Alive2 defines a denotational meaning{' '}
                      <MathFormula tex="\llbracket \text{fn} \rrbracket(\vec{x}) \to (\text{Val} \cup \{\text{poison}\}, \text{Mem}) \cup \{\text{UB}\}" />{' '}
                      and uses Z3 to verify <strong>refinement</strong> (<MathFormula tex="\text{Tgt} \sqsubseteq_{\text{ref}} \text{Src}" />).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how ITrees solve the exact tension between Operational and Denotational semantics: an{' '}
                <code>itree</code> is <em>compositional</em> like denotational brackets (using monadic <code>bind</code>{' '}
                and fixed-point combinator <code>iter</code>), yet can be <em>extracted and executed</em> as OCaml/Haskell
                test interpreters! Equational reasoning up to weak bisimulation (<code>eutt</code> — Equivalence Up To
                Taus) strips away silent <code>Tau</code> steps just like domain theory ignores internal step counts.
              </p>
              <p>
                Meanwhile, Alive2 remains one of the highest-impact applied PL tools in production compiler engineering,
                running continuously on LLVM commits to catch subtle <code>poison</code> propagation bugs across
                <code>InstCombine</code>, <code>GVN</code>, and vectorization passes.
              </p>
            </>
          ),
          terms: ['Interaction Trees (ITrees)', 'LLVM Alive2 / Poison Refinement'],
          references: [
            {
              label: 'Interaction Trees: Representing Recursive and Impure Programs in Coq',
              authors: 'Xia, L., Zakowski, Y., He, P., Hur, C.-K., Malecha, G., Pierce, B. C., & Zdancewic, S.',
              venue: 'POPL 2020 (PACMPL 4)',
              year: 2020,
            },
            {
              label: 'Alive2: Bounded Translation Validation for LLVM',
              authors: 'Lopes, N. P., Lee, J., Hur, C.-K., Liu, Z., & Regehr, J.',
              venue: 'PLDI 2021, pp. 65–79',
              year: 2021,
            },
          ],
        },
        {
          id: 'production-compiler-peephole-ub-refinement',
          title: 'Production Application: Verifying Peephole Rewrites Under C/LLVM UB',
          subtitle: 'Staff/Principal compiler verification: why seemingly "obvious" algebraic identities miscompile real binaries',
          tag: 'Production · Compiler Correctness',
          fragments: 2,
          takeaway:
            'A compiler rewrite Src ⇝ Tgt is sound iff Tgt denotationally refines Src on EVERY input (less UB, and whenever Src is non-poison/non-UB, Tgt produces the exact same value and memory state).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Three Classic C / LLVM Peephole Rewrites Checked by Denotational Refinement"
                language="c"
                code={`// 1. Signed wrap with nsw -> SOUND refinement
define i1 @cmp_nsw(i32 %x) {
  %r = add nsw i32 %x, 1
  %c = icmp sgt i32 %r, %x
  ret i1 %c
}  // ~> ret i1 true   (true ⊑_ref poison when %x = INT_MAX)

// 2. Hoisting division out of guard -> UNSOUND (Immediate UB!)
define i32 @hoist_div(i32 %x, i32 %y, i1 %cond) {
  %z = select i1 %cond, i32 (udiv i32 %x, %y), i32 0
  // UNSOUND if speculatively executes udiv when %cond=false && %y=0!
}

// 3. Using freeze to stop poison contamination -> SOUND
%p = freeze i32 %maybe_poison
%safe = add i32 %p, 0   // freezes non-det choice once`}
                steps={[
                  {
                    lines: [1, 2, 3, 4, 5, 6],
                    title: 'Rewrite 1: add nsw + icmp sgt → true (SOUND ✓)',
                    explanation:
                      'For %x < INT_MAX, %x + 1 > %x is true. For %x = INT_MAX, `add nsw` returns deferred `poison` (not immediate UB!), and `icmp sgt poison, %x` returns `poison`. Since concrete `true` refines `poison`, replacing the function with `ret i1 true` is denotationally sound!',
                  },
                  {
                    lines: [8, 9, 10, 11, 12],
                    title: 'Rewrite 2: Speculative udiv Hoist (UNSOUND ✗)',
                    explanation:
                      'Division by zero is IMMEDIATE UB (not deferred poison!). When %cond = false and %y = 0, Src safely returns 0, whereas hoisting `udiv` above the guard triggers UB unconditionally—violating Tgt ⊑_ref Src.',
                  },
                  {
                    lines: [14, 15, 16],
                    title: 'Rewrite 3: The `freeze` Instruction (LLVM 10+)',
                    explanation:
                      'When a pass like loop unswitching wants to branch on a potentially-poison condition without introducing immediate UB, it inserts `freeze %cond`, collapsing `poison` into a single consistent arbitrary bit.',
                  },
                ]}
              />

              <div className="lab-grid-2">
                <Fragment index={1}>
                  <Callout kind="production" title="Real Incident Pattern: GVN + Select/Branch Poison Leaks">
                    In production LLVM/GCC bug reports, replacing <code>x == y ? x : y</code> with <code>y</code> looks
                    mathematically trivial—yet if <code>x</code> is <code>poison</code> and <code>y</code> is{' '}
                    <code>0</code>, branching on <code>x == y</code> triggers immediate UB in <code>Src</code>, whereas if
                    implemented via bitmasking or <code>select</code>, replacing a non-poison <code>y</code> with{' '}
                    <code>poison</code> <code>x</code> breaks refinement! Always verify peephole passes with{' '}
                    <code>alive-tv</code> (Alive2 translation validation).
                  </Callout>
                </Fragment>

                <Fragment index={2}>
                  <Callout kind="pitfall" title="Why Equality (=) Fails for Non-Deterministic / UB Languages">
                    Unlike pure <MathFormula tex="\lambda" />-calculus where we prove{' '}
                    <MathFormula tex="\llbracket \text{Tgt} \rrbracket = \llbracket \text{Src} \rrbracket" />, real
                    systems IRs allow the compiler to resolve <code>undef</code>/<code>poison</code>/<code>UB</code>{' '}
                    freely. Therefore the right correctness relation is a{' '}
                    <strong>preorder refinement</strong> <MathFormula tex="\llbracket \text{Tgt} \rrbracket \sqsubseteq_{\text{ref}} \llbracket \text{Src} \rrbracket" />
                    , NOT symmetric equality!
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly Chapter 3 closes the loop from abstract math to Staff/Principal compiler practice:
                the exact same partial-order thinking (<MathFormula tex="\sqsubseteq" /> information refinement) that
                Dana Scott invented to model <MathFormula tex="Y\,F" /> in 1969 is what Alive2’s Z3 solver checks today
                to stop C/Rust/LLVM miscompilations before they ship to production!
              </p>
            </>
          ),
          terms: ['LLVM Alive2 / Poison Refinement'],
        },
        {
          id: 'domain-theory-fixpoint-lab',
          title: 'Interactive Lab: Y/Z Combinators, Kleene Chains, PCF & Alive2',
          subtitle:
            'Predict–Observe–Explain (POE) at Step 0: trace CBN Y vs. CBV Z, step Fⁿ(⊥) up the ω-CPO, witness Plotkin’s parallel-or gap, and verify LLVM poison refinement',
          tag: 'Interactive Lab · 4 Presets',
          takeaway:
            'Hands-on verification of fixed-point combinators, Kleene approximants Fⁿ(⊥), PCF full-abstraction failure, and LLVM Alive2 denotational refinement.',
          visual: <DomainTheoryFixpointLab />,
          notes: (
            <>
              <p>
                Use the four preset tabs above to test your intuition at <strong>Step 0 (Predict)</strong> before stepping
                through each semantic trace. Pay special attention to Preset 2 (<code>F²(⊥)</code> leaving{' '}
                <code>n = 2</code> as <code>⊥</code>) and Preset 4 (why <code>add nsw</code> allows refining{' '}
                <code>poison</code> to <code>true</code> whereas removing <code>nsw</code> breaks soundness at{' '}
                <code>INT_MAX</code>).
              </p>
            </>
          ),
          terms: [
            'Fixed-Point Combinator (Y)',
            'Call-by-Value Z Combinator',
            'Kleene Fixed-Point Theorem',
            'Full Abstraction',
            'LLVM Alive2 / Poison Refinement',
          ],
        },
      ],
    },
  ],
};
