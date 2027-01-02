import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';

function SemanticStylesSvg() {
  const styles = [
    {
      title: '1. Operational Semantics',
      sub: 'Plotkin (1981) · Kahn (1987)',
      rule: '⟨e, σ⟩ → ⟨e′, σ′⟩   or   ⟨e, σ⟩ ⇓ v, σ′',
      desc: 'Defines meaning via an abstract machine / transition rules over syntax + store.',
      use: 'Interpreters, Just-In-Time (JIT) compilers, Miri',
      tone: 'accent' as const,
    },
    {
      title: '2. Denotational Semantics',
      sub: 'Scott & Strachey (1971)',
      rule: '⟦e₁ + e₂⟧ρ = ⟦e₁⟧ρ + ⟦e₂⟧ρ',
      desc: 'Maps every AST (Abstract Syntax Tree) node to a mathematical domain function.',
      use: 'Compiler optimizations, domain theory, equivalence',
      tone: 'purple' as const,
    },
    {
      title: '3. Axiomatic Semantics',
      sub: 'Floyd (1967) · Hoare (1969)',
      rule: '{ P }  c  { Q }',
      desc: 'Specifies pre/post-condition invariants verified without running the program.',
      use: 'Dafny, Spark/Ada, Separation Logic, RustBelt',
      tone: 'ok' as const,
    },
  ];

  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Operational, Denotational, and Axiomatic programming language semantics"
    >
      <rect x="12" y="8" width="796" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        Three Complementary Lenses on Programming Language (PL) Meaning
      </text>

      {styles.map((item, idx) => {
        const x = 26 + idx * 258;
        const fill =
          item.tone === 'accent'
            ? 'var(--accent-soft)'
            : item.tone === 'purple'
            ? 'var(--purple-soft)'
            : 'var(--ok-soft)';
        const stroke =
          item.tone === 'accent'
            ? 'var(--accent)'
            : item.tone === 'purple'
            ? 'var(--purple)'
            : 'var(--ok)';
        return (
          <g key={item.title} transform={`translate(${x}, 46)`}>
            <rect x="0" y="0" width="244" height="156" rx="8" fill={fill} stroke={stroke} strokeWidth="1.6" />
            <text x="12" y="22" fontSize="11.5" fontWeight="700" fill={stroke}>
              {item.title}
            </text>
            <text x="12" y="38" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {item.sub}
            </text>
            <rect x="10" y="50" width="224" height="30" rx="5" fill="var(--bg-elevated)" stroke={stroke} strokeWidth="1" />
            <text x="122" y="69" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {item.rule}
            </text>
            <text x="12" y="101" fontSize="9.8" fill="var(--text-secondary)">
              {item.desc.slice(0, 40)}
            </text>
            <text x="12" y="116" fontSize="9.8" fill="var(--text-secondary)">
              {item.desc.slice(40)}
            </text>
            <text x="12" y="142" fontSize="9.3" fontWeight="650" fontFamily="var(--font-mono)" fill={stroke}>
              {item.use}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function SmallVsBigStepSvg() {
  return (
    <svg
      viewBox="0 0 820 230"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Side-by-side comparison of Small-Step Structural Operational Semantics transition chain versus Big-Step Natural Semantics derivation tree"
    >
      <defs>
        <marker id="sem-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: Small-Step SOS */}
      <rect x="14" y="10" width="386" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="12" fontWeight="700" fill="var(--accent)">
        A. Small-Step (Structural Operational Semantics, SOS)
      </text>
      <text x="30" y="50" fontSize="10" fill="var(--text-muted)">
        Plotkin (1981): One atomic reduction step ⟨e, σ⟩ → ⟨e′, σ′⟩ at a time
      </text>

      <rect x="34" y="66" width="346" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
      <text x="207" y="86" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        ⟨(1 + 2) * (3 + 4), σ⟩
      </text>

      <line x1="207" y1="98" x2="207" y2="116" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#sem-arr-acc)" />
      <text x="220" y="111" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        → (E-Plus + E-MultLeft)
      </text>

      <rect x="34" y="119" width="346" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
      <text x="207" y="139" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        ⟨3 * (3 + 4), σ⟩  →  ⟨3 * 7, σ⟩  →  ⟨21, σ⟩
      </text>

      <rect x="34" y="164" width="346" height="42" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="207" y="182" textAnchor="middle" fontSize="10" fontWeight="650" fill="var(--text)">
        Observable intermediate states ⟨eᵢ, σᵢ⟩!
      </text>
      <text x="207" y="198" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Models non-termination, exceptions &amp; thread interleaving
      </text>

      {/* Right: Big-Step Natural Semantics */}
      <rect x="420" y="10" width="386" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="33" fontSize="12" fontWeight="700" fill="var(--ok)">
        B. Big-Step (Natural Semantics)
      </text>
      <text x="436" y="50" fontSize="10" fill="var(--text-muted)">
        Kahn (1987): Jumps directly from expression to final value ⟨e, σ⟩ ⇓ v
      </text>

      {/* Inference rule tree */}
      <rect x="440" y="66" width="164" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.2" />
      <text x="522" y="86" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        ⟨1 + 2, σ⟩ ⇓ 3
      </text>

      <rect x="622" y="66" width="164" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.2" />
      <text x="704" y="86" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        ⟨3 + 4, σ⟩ ⇓ 7
      </text>

      <line x1="440" y1="109" x2="786" y2="109" stroke="var(--ok)" strokeWidth="2" />
      <text x="786" y="123" textAnchor="end" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        [B-Mult]
      </text>

      <rect x="466" y="126" width="294" height="30" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="613" y="145" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        ⟨(1 + 2) * (3 + 4), σ⟩ ⇓ 21
      </text>

      <rect x="440" y="164" width="346" height="42" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="613" y="182" textAnchor="middle" fontSize="10" fontWeight="650" fill="var(--text)">
        Compact recursive interpreter specification
      </text>
      <text x="613" y="198" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Cannot distinguish stuck error vs. infinite loop
      </text>
    </svg>
  );
}

function LambdaAstBindingSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Lambda calculus expression showing bound variables versus free variables and left-associative application"
    >
      <rect x="14" y="10" width="792" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="33" fontSize="12" fontWeight="700" fill="var(--text)">
        Scope &amp; Variable Binding in (λx. (λy. x + y) 2) x
      </text>
      <text x="30" y="50" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Rule 1: Application associates LEFT (f a b = (f a) b) · Rule 2: λx. body extends RIGHT as far as possible
      </text>

      {/* Outer expression bar */}
      <rect x="34" y="72" width="520" height="84" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="48" y="94" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        λx.  [ binder #1 ]
      </text>

      {/* Inner lambda */}
      <rect x="190" y="84" width="346" height="58" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="204" y="106" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        λy.   x  +  y      )  2
      </text>
      <text x="204" y="128" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        x bound by outer λx · y bound by inner λy
      </text>

      {/* Free argument x */}
      <rect x="578" y="72" width="206" height="84" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="681" y="104" textAnchor="middle" fontSize="16" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        x  (FREE)
      </text>
      <text x="681" y="126" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        Outside λx’s parentheses!
      </text>
      <text x="681" y="142" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--warn)">
        Free Variables FV(e) = &#123; x &#125;
      </text>

      <text x="34" y="184" fontSize="10.4" fill="var(--text-secondary)">
        Invariant: Two occurrences of the same identifier <tspan fontFamily="var(--font-mono)" fontWeight="700">x</tspan> can simultaneously be BOUND inside <tspan fontFamily="var(--font-mono)">λx.</tspan> and FREE outside it.
      </text>
    </svg>
  );
}

function EvaluationStrategiesSvg() {
  const rows = [
    {
      name: 'Call-by-Value (CBV)',
      langs: 'C, Rust, Go, OCaml, JS, Python',
      rule: 'Evaluate argument e₂ to a value v BEFORE substituting into λx. e₁',
      omega: '(λx. 42) Ω  →  DIVERGES (evaluates Ω first)',
      dup: '(λx. x + x) (1+2)  →  1+2 computed 1×',
      tone: 'accent' as const,
    },
    {
      name: 'Call-by-Name (CBN)',
      langs: 'Algol-60, Macro/Normal Order',
      rule: 'Substitute unevaluated argument e₂ directly into body e₁',
      omega: '(λx. 42) Ω  →  42  (Ω never touched!)',
      dup: '(λx. x + x) (1+2)  →  1+2 computed 2×',
      tone: 'warn' as const,
    },
    {
      name: 'Call-by-Need (Lazy)',
      langs: 'Haskell (Lazy Graph Reduction)',
      rule: 'Wrap e₂ in a shared thunk; evaluate at most once & memoize result',
      omega: '(λx. 42) Ω  →  42  (thunk untouched)',
      dup: '(λx. x + x) (1+2)  →  1+2 computed 1× (shared)',
      tone: 'ok' as const,
    },
  ];

  return (
    <svg
      viewBox="0 0 840 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Call-by-Value, Call-by-Name, and Call-by-Need evaluation strategies on non-terminating arguments and duplicated uses"
    >
      <rect x="12" y="8" width="816" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="30" fontSize="12" fontWeight="700" fill="var(--text)">
        β-Reduction Strategy Trade-Offs (where Ω = (λw. w w)(λw. w w) loops forever)
      </text>

      {rows.map((r, idx) => {
        const y = 42 + idx * 58;
        const fill =
          r.tone === 'ok' ? 'var(--ok-soft)' : r.tone === 'warn' ? 'var(--warn-soft)' : 'var(--accent-soft)';
        const stroke = r.tone === 'ok' ? 'var(--ok)' : r.tone === 'warn' ? 'var(--warn)' : 'var(--accent)';
        return (
          <g key={r.name} transform={`translate(24, ${y})`}>
            <rect x="0" y="0" width="792" height="50" rx="7" fill={fill} stroke={stroke} strokeWidth="1.5" />
            <text x="14" y="20" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill={stroke}>
              {r.name}
            </text>
            <text x="14" y="38" fontSize="9.5" fill="var(--text-muted)">
              {r.langs}
            </text>
            <text x="248" y="19" fontSize="10" fill="var(--text)">
              {r.rule}
            </text>
            <text x="248" y="38" fontSize="9.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {r.omega}   ·   {r.dup}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export const operationalSemanticsLambdaTopic: Topic = {
  id: 'operational-semantics-and-lambda',
  number: '2.1',
  title: 'Operational Semantics & the λ-Calculus',
  summary:
    'Specify programming language execution precisely using Small-Step Structural Operational Semantics (SOS) and Big-Step Natural Semantics, then formalize function abstraction, α-renaming, β-reduction, capture-avoiding substitution, and evaluation order in the λ-calculus.',
  status: 'ready',
  sections: [
    {
      id: 'small-step-vs-big-step-semantics',
      number: '2.1.1',
      title: 'Small-Step vs. Big-Step Operational Semantics',
      depth: 'concept',
      summary:
        'Contrast Operational, Denotational, and Axiomatic semantics, compare Small-Step (SOS) single-transition rules against Big-Step (Natural) evaluation trees, and trace deterministic evaluation contexts.',
      prerequisites: ['Chapter 1: BNF Grammars, Inductive Judgments & Capture-Avoiding Substitution (plsem-04-bnf-substitution)'],
      terms: [
        'Operational Semantics',
        'Small-Step Semantics (SOS)',
        'Big-Step Semantics (Natural Semantics)',
        'Evaluation Context',
        'Stuck State',
      ],
      slides: [
        {
          id: 'why-operational-semantics',
          title: 'Why Operational Semantics? Turning Syntax into Exact Execution',
          subtitle: 'Grammar tells you which strings parse; semantics tells you what running them actually means',
          tag: 'Concept · Semantic Foundations',
          fragments: 2,
          takeaway:
            'Operational semantics defines a language by specifying legal transitions of an abstract machine over syntax and memory stores—bridging math and real runtimes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div
                className="panel-box"
                style={{ background: 'var(--bg-subtle)', borderColor: 'var(--accent-border)' }}
              >
                <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                  Start Here · Vocabulary Primer (Reading Execution Rules)
                </div>
                <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.52 }}>
                  Chapter 1 gave us syntax trees (ASTs) and single-step β-reduction (<code>a → b</code>). Now we track
                  memory too: a <strong>machine configuration</strong>{' '}
                  <MathFormula tex="\langle e, \sigma \rangle" /> pairs the current expression <code>e</code> with a{' '}
                  <strong>store</strong> <MathFormula tex="\sigma" /> mapping variables/addresses to values (e.g.,{' '}
                  <code>{'{ x ↦ 3 }'}</code>). Three semantic styles answer <em>&ldquo;what does this program mean?&rdquo;</em>:{' '}
                  <strong>Operational</strong> (step-by-step machine rules), <strong>Denotational</strong> (math
                  functions, Ch 3), and <strong>Axiomatic</strong> (pre/post-condition logic).{' '}
                  <strong>Undefined Behavior (UB)</strong> means the spec imposes <em>zero</em> constraints, letting
                  optimizers assume the state is unreachable!
                </p>
              </div>
              <SemanticStylesSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Syntax vs. Semantics Gap</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      An Abstract Syntax Tree (AST) only says <code>x = x + 1</code> is grammatically valid. It does
                      not say whether overflow wraps, traps, or is Undefined Behavior, nor whether arguments evaluate
                      left-to-right!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Why Compilers &amp; Runtimes Depend on It
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Every compiler optimization pass (dead-code elimination, tail-call rewriting, closure flattening)
                      must preserve the language’s operational semantics—otherwise Just-In-Time (JIT) or optimizing
                      compilers silently break user programs.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk left-to-right across the three panels in the diagram above to see how the same program{' '}
                <code>x = x + 1</code> gets specified under each semantic lens:
              </p>
              <ol>
                <li>
                  <strong>Operational Semantics (How It Steps):</strong> Tracks explicit transitions of a machine
                  configuration <MathFormula tex="\langle e, \sigma \rangle" />—ideal for compilers, interpreters,
                  concurrency interleavings, and type soundness proofs.
                </li>
                <li>
                  <strong>Denotational Semantics (What Function It Denotes):</strong> Maps syntax compositionally into
                  mathematical objects like partial functions or domain-theoretic orders (covered in full in Chapter 3).
                </li>
                <li>
                  <strong>Axiomatic Semantics (What Contracts Hold):</strong> Describes behavior with Hoare triples{' '}
                  <code>&#123;P&#125; c &#123;Q&#125;</code> for program verification.
                </li>
              </ol>
              <p>
                Historically, prose specs left evaluation order and signed overflow underspecified, causing divergent
                compiler behavior. Gordon Plotkin introduced <strong>Structural Operational Semantics (SOS)</strong>{' '}
                in 1981 so every rule is defined cleanly by induction on the AST.
              </p>
              <Callout kind="production" title="Executable Specs in the Real World">
                The WebAssembly core specification, Rust’s Miri interpreter (Stacked/Tree Borrows, Ch 7), and formal
                reference interpreters (PLT Redex, K-Framework) are written directly as operational semantics rules.
              </Callout>
            </>
          ),
          terms: ['Operational Semantics'],
          references: [
            {
              label: 'A Structural Approach to Operational Semantics',
              authors: 'Plotkin, G. D.',
              venue: 'DAIMI FN-19, Aarhus University (reprinted JLAP 2004)',
              year: 1981,
            },
            {
              label: 'The Formal Semantics of Programming Languages',
              authors: 'Winskel, G.',
              venue: 'MIT Press',
              year: 1993,
            },
          ],
        },
        {
          id: 'small-step-vs-big-step',
          title: 'Small-Step (SOS) vs. Big-Step (Natural) Semantics',
          subtitle: 'Single-step transition sequences ⟨e, σ⟩ → ⟨e′, σ′⟩ versus whole-expression evaluation ⟨e, σ⟩ ⇓ v',
          tag: 'Concept · Transition vs. Tree',
          fragments: 3,
          takeaway:
            'Small-step semantics exposes every intermediate configuration (distinguishing infinite loops from crashes and allowing interleaving), whereas big-step gives concise recursive evaluators.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SmallVsBigStepSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Loops vs. Stuck Errors</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In Big-Step, both an infinite loop (<code>while true</code>) and a type error (<code>1 + true</code>)
                      simply have <em>no finite derivation tree</em>. Small-Step separates them: loops produce an
                      infinite chain <MathFormula tex="e_0 \to e_1 \to \dots" />, while errors hit an irreducible{' '}
                      <strong>stuck state</strong>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Concurrency &amp; Control Effects</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Threads interleave between atomic steps, and exceptions or coroutines abort mid-expression.
                      Small-Step naturally interleaves <MathFormula tex="\langle e_1 \parallel e_2, \sigma \rangle" />{' '}
                      step-by-step; Big-Step hides all intermediate states inside a black-box tree.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Equivalence for Terminating Pure Code
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      For terminating sequential expressions, reflexive-transitive closure matches Big-Step:{' '}
                      <MathFormula tex="\langle e, \sigma \rangle \to^* \langle v, \sigma' \rangle \iff \langle e, \sigma \rangle \Downarrow v, \sigma'" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of <strong>Big-Step Semantics</strong> (Gilles Kahn, 1987) as writing a clean recursive{' '}
                <code>eval(expr, env)</code> interpreter: to evaluate <code>e₁ + e₂</code>, recursively evaluate{' '}
                <code>e₁</code> to <code>n₁</code>, recursively evaluate <code>e₂</code> to <code>n₂</code>, and
                return <code>n₁ + n₂</code>.
              </p>
              <p>
                Think of <strong>Small-Step Semantics</strong> as writing a single-stepping debugger: each rule advances
                only the single next redex (reducible expression) by one step. That fine granularity is essential when
                proving type soundness (<strong>Progress &amp; Preservation</strong>, Chapter 4) because a non-terminating
                program must still make valid Progress at every single step without ever getting stuck!
              </p>
            </>
          ),
          terms: ['Small-Step Semantics (SOS)', 'Big-Step Semantics (Natural Semantics)', 'Stuck State'],
          references: [
            {
              label: 'Natural Semantics',
              authors: 'Kahn, G.',
              venue: 'STACS 1987, LNCS 247, pp. 22–39',
              year: 1987,
            },
          ],
        },
        {
          id: 'step-reduction-trace',
          title: 'Tracing Small-Step Reductions with Store & Evaluation Contexts',
          subtitle: 'Wright–Felleisen evaluation contexts E[e] enforce left-to-right Call-by-Value (CBV) determinism',
          tag: 'Concept · Reduction Trace',
          fragments: 0,
          takeaway:
            'An evaluation context E ::= [] | E + e | v + E | E * e | v * E pinpoints the unique next redex inside an expression without writing duplicate congruence rules.',
          visual: (
            <StateTrace
              title="Small-Step Reduction of (x + 1) * (y + 2) under Store σ = { x ↦ 3, y ↦ 5 }"
              columns={['Machine Component', 'Current Expression / Value', 'Rule Applied']}
              steps={[
                {
                  label: 'Init',
                  summary: 'Parse AST into left-to-right evaluation context E[(x)]. The hole [] sits at variable x.',
                  state: {
                    Expression: '(x + 1) * (y + 2)',
                    Context_E: '([] + 1) * (y + 2)',
                    Focus_Redex: 'x',
                    Store_Sigma: '{ x ↦ 3, y ↦ 5 }',
                  },
                },
                {
                  label: 'Lookup x',
                  summary: 'Rule E-Var looks up x in store σ and replaces x with value 3.',
                  state: {
                    Expression: '(3 + 1) * (y + 2)',
                    Context_E: '[] * (y + 2)',
                    Focus_Redex: '3 + 1',
                    Store_Sigma: '{ x ↦ 3, y ↦ 5 }',
                  },
                },
                {
                  label: 'Add Left',
                  summary: 'Rule E-Plus reduces 3 + 1 → 4. Left operand of * is now a value, so context shifts right!',
                  state: {
                    Expression: '4 * (y + 2)',
                    Context_E: '4 * ([] + 2)',
                    Focus_Redex: 'y',
                    Store_Sigma: '{ x ↦ 3, y ↦ 5 }',
                  },
                },
                {
                  label: 'Lookup y',
                  summary: 'Rule E-Var resolves y ↦ 5 inside the right-hand context 4 * ([] + 2).',
                  state: {
                    Expression: '4 * (5 + 2)',
                    Context_E: '4 * []',
                    Focus_Redex: '5 + 2',
                    Store_Sigma: '{ x ↦ 3, y ↦ 5 }',
                  },
                },
                {
                  label: 'Add Right',
                  summary: 'Rule E-Plus reduces 5 + 2 → 7. Both operands of * are values, exposing top-level redex 4 * 7.',
                  state: {
                    Expression: '4 * 7',
                    Context_E: '[]',
                    Focus_Redex: '4 * 7',
                    Store_Sigma: '{ x ↦ 3, y ↦ 5 }',
                  },
                },
                {
                  label: 'Value',
                  summary: 'Rule E-Mult yields final irreducible value 28. Evaluation terminates cleanly (not stuck).',
                  status: 'ok',
                  state: {
                    Expression: '28',
                    Context_E: 'done (value)',
                    Focus_Redex: 'none',
                    Store_Sigma: '{ x ↦ 3, y ↦ 5 }',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how <strong>Wright–Felleisen evaluation contexts</strong> (<code>1994</code>) compress dozens of
                boilerplate structural rules into a single context grammar plus one congruence rule:
              </p>
              <MathFormula
                tex="E ::= [\;] \mid E + e \mid v + E \mid E * e \mid v * E \qquad \frac{e \to e'}{E[e] \to E[e']}"
                display
              />
              <p>
                Because <code>v + E</code> requires the left operand <code>v</code> to already be a <em>value</em> before
                descending into the right operand <code>E</code>, the grammar strictly enforces{' '}
                <strong>left-to-right Call-by-Value (CBV)</strong> evaluation order. Contrast that with C, where{' '}
                <code>f() + g()</code> has an <em>unsequenced</em> evaluation order—either <code>E + e</code> or{' '}
                <code>e + E</code> is allowed!
              </p>
            </>
          ),
          terms: ['Evaluation Context', 'Small-Step Semantics (SOS)'],
          references: [
            {
              label: 'A Syntactic Approach to Type Soundness',
              authors: 'Wright, A. K. & Felleisen, M.',
              venue: 'Information and Computation, 115(1), pp. 38–94',
              year: 1994,
            },
          ],
        },
        {
          id: 'check-small-vs-big-step',
          title: 'Diagnostic Check: Small-Step vs. Big-Step Operational Semantics',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.1.1',
          takeaway:
            'Big-step semantics cannot distinguish a divergent loop from a runtime crash (neither produces a finite tree), whereas small-step separates infinite step chains from stuck states.',
          visual: (
            <CheckQuestion
              scenario="You are formalizing a concurrent language with threads and exceptions, and you also want to prove that well-typed programs never crash—even when they run an infinite server loop."
              prompt="Why must you use Small-Step Structural Operational Semantics (SOS) rather than Big-Step Natural Semantics alone?"
              options={[
                {
                  id: 'a',
                  label: 'Big-step rules cannot evaluate arithmetic expressions with variables',
                  detail: 'Natural semantics only handles closed integer constants.',
                },
                {
                  id: 'b',
                  label: 'Big-step collapses crashes and infinite loops into having no finite tree',
                  detail: 'Small-step exposes stuck states vs. infinite step sequences and thread interleavings.',
                },
                {
                  id: 'c',
                  label: 'Small-step is always faster to run as a tree-walking interpreter',
                  detail: 'Decomposing evaluation contexts eliminates AST recursion overhead.',
                },
                {
                  id: 'd',
                  label: 'Big-step cannot represent Call-by-Value function calls',
                  detail: 'Natural semantics forces Call-by-Name evaluation everywhere.',
                },
              ]}
              correctId="b"
              explanation="In Big-Step semantics, a judgment ⟨e, σ⟩ ⇓ v holds only when evaluation terminates with a value v. Both an infinite loop and an ill-typed crash (e.g., 1 + true) fail to produce a finite derivation tree, making them indistinguishable! Small-Step semantics represents an infinite server loop as an endless sequence of valid transitions while isolating runtime errors as irreducible stuck states, and also lets concurrent threads interleave step-by-step."
            />
          ),
          notes: (
            <>
              <p>
                Note that Big-Step <em>can</em> represent Call-by-Value cleanly (by evaluating arguments to values in the
                premises) and is often used for fast reference interpreters. Its limitation is specifically observability
                of non-termination, intermediate interleavings, and stuck error states.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'lambda-calculus-substitution-evaluation',
      number: '2.1.2',
      title: 'The λ-Calculus, α/β-Reduction & Evaluation Strategies',
      depth: 'mechanism',
      summary:
        'Deconstruct Alonzo Church’s untyped λ-calculus: bound vs. free variables, α-renaming, variable capture bugs, capture-avoiding substitution, and Call-by-Value vs. Call-by-Name vs. Call-by-Need.',
      prerequisites: ['Section 2.1.1 (Operational Semantics & Evaluation Contexts)'],
      terms: [
        'Lambda Calculus (λ-Calculus)',
        'Free Variable',
        'Alpha-Renaming (α-Conversion)',
        'Beta-Reduction (β-Reduction)',
        'Capture-Avoiding Substitution',
        'Call-by-Value (CBV)',
        'Call-by-Name (CBN)',
        'Call-by-Need',
        'Church–Rosser Confluence',
      ],
      slides: [
        {
          id: 'lambda-syntax-and-bindings',
          title: 'Untyped λ-Calculus: Three Rules That Compute Everything',
          subtitle: 'Variables, anonymous functions (abstraction), and function calls (application)',
          tag: 'Mechanism · λ-Syntax',
          fragments: 2,
          takeaway:
            'With just e ::= x | λx. e | e₁ e₂, the untyped λ-calculus is Turing-complete; precise scoping rules separate bound parameters from free environment references.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <LambdaAstBindingSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Free Variables FV(e)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Defined inductively: <MathFormula tex="FV(x) = \{x\}" />,{' '}
                      <MathFormula tex="FV(\lambda x.\, e) = FV(e) \setminus \{x\}" />, and{' '}
                      <MathFormula tex="FV(e_1\, e_2) = FV(e_1) \cup FV(e_2)" />. An expression with{' '}
                      <MathFormula tex="FV(e) = \emptyset" /> is <strong>closed</strong> (a combinator).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why FV(e) Matters to Compilers
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Every free variable inside a lambda body <MathFormula tex="FV(\lambda x.\, e)" /> is an{' '}
                      <strong>upvalue / capture</strong> that a closure struct must capture from its enclosing lexical
                      scope at runtime!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Alonzo Church invented the <strong>λ-calculus</strong> in the 1930s to formalize mathematical functions
                and decidability—showing independently of Alan Turing (1936) that this tiny three-construct calculus is
                computationally universal.
              </p>
              <p>
                Multi-argument functions are encoded via <strong>Currying</strong> (named after Haskell Curry, introduced
                by Moses Schönfinkel): <MathFormula tex="\lambda x\, y.\, e \equiv \lambda x.\, (\lambda y.\, e)" />.
                Because application associates to the left, <MathFormula tex="f\, a\, b" /> means{' '}
                <MathFormula tex="(f\, a)\, b" />—first applying <code>f</code> to <code>a</code> to return a specialized
                function, then applying that function to <code>b</code>.
              </p>
            </>
          ),
          terms: ['Lambda Calculus (λ-Calculus)', 'Free Variable'],
          references: [
            {
              label: 'The Calculi of Lambda-Conversion',
              authors: 'Church, A.',
              venue: 'Annals of Mathematics Studies, Vol. 6, Princeton University Press',
              year: 1941,
            },
            {
              label: 'The Lambda Calculus: Its Syntax and Semantics',
              authors: 'Barendregt, H. P.',
              venue: 'North-Holland (Studies in Logic, Vol. 103)',
              year: 1984,
            },
          ],
        },
        {
          id: 'alpha-beta-capture-avoiding',
          title: 'α-Renaming, β-Reduction & Capture-Avoiding Substitution',
          subtitle: 'Why naive text replacement breaks lexical scope—and how α-conversion prevents variable capture',
          tag: 'Mechanism · Substitution Invariant',
          fragments: 0,
          takeaway:
            'Before substituting [x := s] inside λy. body, if y ∈ FV(s) we MUST α-rename λy to a fresh binder λz to prevent free variables in s from being captured.',
          visual: (
            <Derivation
              title="Preventing Variable Capture During β-Reduction of (λx. λy. x) y"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Target Redex (Outer λx Applied to Free Variable y)',
                  tex: '(\\lambda x.\\, \\lambda y.\\, x)\\; y_{\\text{free}}',
                  note: 'Intuitively, (λx. λy. x) is the constant-function maker K: given argument y_free, it MUST return a function that ignores its argument and returns y_free!',
                },
                {
                  label: 'WRONG Naive Text Substitution (Variable Capture Bug!)',
                  tex: '(\\lambda y.\\, x)[x := y_{\\text{free}}] \\;\\not\\to\\; \\lambda y.\\, y \\quad (\\text{BUG: became identity } \\lambda y.\\, y!)',
                  note: 'Naive textual replacement allowed the inner binder λy to "capture" the free y! Macro systems without hygiene (like C #define) suffer from this exact bug.',
                },
                {
                  label: 'Step 1 — α-Rename Inner Binder y → z (z ∉ FV(y_free))',
                  tex: '\\lambda y.\\, x \\;\\equiv_\\alpha\\; \\lambda z.\\, x',
                  note: 'Bound parameter names have no external identity: renaming λy to fresh λz preserves identical function meaning.',
                },
                {
                  label: 'Step 2 — Safe Capture-Avoiding Substitution & β-Reduction',
                  tex: '(\\lambda x.\\, \\lambda z.\\, x)\\; y_{\\text{free}} \\;\\to_\\beta\\; (\\lambda z.\\, x)[x := y_{\\text{free}}] \\;=\\; \\lambda z.\\, y_{\\text{free}}',
                  note: 'Resulting function takes any argument z and returns the original free variable y_free — lexical scope is preserved!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice the formal inductive definition of <strong>capture-avoiding substitution</strong>{' '}
                <MathFormula tex="e[x := s]" /> on abstractions <MathFormula tex="(\lambda y.\, e_1)[x := s]" />:
              </p>
              <ul>
                <li>
                  If <MathFormula tex="y = x" />, stop! The inner <MathFormula tex="\lambda x" /> shadows the outer{' '}
                  <code>x</code>, so <MathFormula tex="(\lambda x.\, e_1)[x := s] = \lambda x.\, e_1" />.
                </li>
                <li>
                  If <MathFormula tex="y \neq x" /> and <MathFormula tex="y \notin FV(s)" />, recurse directly:{' '}
                  <MathFormula tex="\lambda y.\, (e_1[x := s])" />.
                </li>
                <li>
                  If <MathFormula tex="y \neq x" /> and <MathFormula tex="y \in FV(s)" />, first{' '}
                  <strong>α-rename</strong> <MathFormula tex="y" /> to a fresh variable <MathFormula tex="z" /> (not
                  free in <MathFormula tex="e_1" /> or <MathFormula tex="s" />):{' '}
                  <MathFormula tex="\lambda z.\, (e_1[y := z][x := s])" />.
                </li>
              </ul>
              <Callout kind="pitfall" title="Production Cousins: C Macros vs. Hygienic Macros & De Bruijn Indices">
                C’s preprocessor <code>#define SWAP(a,b) &#123; int tmp=a; ... &#125;</code> causes variable capture if
                the caller passes <code>tmp</code>! Modern compilers either use <strong>De Bruijn indices</strong>{' '}
                (replacing names with binding-depth integers <code>λ. λ. 1</code>, eliminating α-renaming), hygienic
                macros (Scheme/Rust <code>macro_rules!</code>), or explicit runtime <strong>environments</strong>.
              </Callout>
            </>
          ),
          terms: ['Alpha-Renaming (α-Conversion)', 'Beta-Reduction (β-Reduction)', 'Capture-Avoiding Substitution'],
          references: [
            {
              label: 'Types and Programming Languages (TAPL)',
              authors: 'Pierce, B. C.',
              venue: 'MIT Press, Chapter 5–6 (Untyped Lambda Calculus & Nameless Terms)',
              year: 2002,
            },
          ],
        },
        {
          id: 'evaluation-strategies-cbv-cbn',
          title: 'Evaluation Order: Call-by-Value (CBV), Call-by-Name (CBN) & Call-by-Need',
          subtitle: 'Church–Rosser guarantees unique normal forms when they exist—but strategy decides IF reduction terminates',
          tag: 'Mechanism · Evaluation Order',
          fragments: 3,
          takeaway:
            'Church–Rosser confluence guarantees at most one normal form, while the Standardization Theorem guarantees Normal Order / Call-by-Name finds it whenever any strategy can; Call-by-Need memoizes CBN.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <EvaluationStrategiesSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Church–Rosser Confluence</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If <MathFormula tex="e \to_\beta^* e_1" /> and <MathFormula tex="e \to_\beta^* e_2" />, there
                      always exists <MathFormula tex="e_3" /> such that <MathFormula tex="e_1 \to_\beta^* e_3" /> and{' '}
                      <MathFormula tex="e_2 \to_\beta^* e_3" />. Pure reduction order never changes the final answer!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Why Production Uses CBV</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      CBV avoids allocating heap closures/thunks for every argument and makes side-effect timing (I/O,
                      mutation) predictable—crucial for C, Rust, Go, and CPU pipelines.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Call-by-Need &amp; Space Leaks
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Haskell’s lazy thunks share work via graph reduction, yet unevaluated thunk chains (like{' '}
                      <code>foldl (+) 0</code>) cause space leaks until forced with strict <code>seq</code> /{' '}
                      <code>foldl&apos;</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the subtle difference between <strong>Normal-Order</strong> reduction (which reduces inside{' '}
                <code>λ</code> bodies as well) and <strong>Call-by-Name (CBN)</strong> (which stops at weak head normal
                form, never reducing under an unapplied <code>λ</code>—just like real compilers never execute a
                function’s body before the function is called!).
              </p>
              <p>
                Even in strict CBV languages, CBN/Call-by-Need concepts appear everywhere: short-circuiting{' '}
                <code>a &amp;&amp; b</code>, Rust’s <code>unwrap_or_else(|| ...)</code> (passing a thunk instead of
                eagerly computing the fallback), Scala <code>=&gt; T</code> by-name parameters, and lazy iterators /
                generators.
              </p>
            </>
          ),
          terms: ['Call-by-Value (CBV)', 'Call-by-Name (CBN)', 'Call-by-Need', 'Church–Rosser Confluence'],
          references: [
            {
              label: 'Some Properties of Conversion',
              authors: 'Church, A. & Rosser, J. B.',
              venue: 'Transactions of the American Mathematical Society, 39(3), pp. 472–482',
              year: 1936,
            },
            {
              label: 'A Natural Semantics for Lazy Evaluation',
              authors: 'Launchbury, J.',
              venue: 'ACM POPL, pp. 144–154',
              year: 1993,
            },
          ],
        },
        {
          id: 'check-lambda-capture-cbv',
          title: 'Diagnostic Check: Variable Capture & Evaluation Order',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.1.2',
          takeaway:
            'Capture-avoiding substitution α-renames colliding binders before substituting, while Normal-Order/CBN terminates on unused diverging arguments that crash CBV.',
          visual: (
            <CheckQuestion
              scenario="Consider the λ-term:  ((λx. λy. x) y)  and  ((λx. 7) ((λw. w w) (λw. w w)))."
              prompt="What is the true capture-avoiding β-normal form of the first term, and how do CBV vs. CBN behave on the second term?"
              options={[
                {
                  id: 'a',
                  label: 'First reduces to λy. y; CBV returns 7 while CBN diverges',
                  detail: 'Naive substitution binds free y to λy, and CBV skips unused parameters.',
                },
                {
                  id: 'b',
                  label: 'First reduces to λy. y; both CBV and CBN diverge on Ω',
                  detail: 'Church–Rosser requires all strategies to diverge together.',
                },
                {
                  id: 'c',
                  label: 'First reduces to λz. y; CBV returns 7 while CBN diverges',
                  detail: 'Call-by-Name eagerly normalizes every subexpression before β-reduction.',
                },
                {
                  id: 'd',
                  label: 'First reduces to λz. y; CBN returns 7 while CBV diverges',
                  detail: 'α-renaming avoids capturing free y, and CBN never evaluates unused Ω.',
                },
              ]}
              correctId="d"
              explanation="In ((λx. λy. x) y), y is free in the argument while λy binds y in the body, so capture-avoiding substitution α-renames λy. x to λz. x before substituting x := y, yielding λz. y (NOT λy. y!). In the second term, the argument Ω = (λw. w w)(λw. w w) loops infinitely: CBV must evaluate Ω before entering λx. 7 (diverging), whereas CBN substitutes Ω unevaluated, ignores x, and immediately returns 7."
            />
          ),
          notes: (
            <>
              <p>
                Watch out for the common Church–Rosser misconception in Option B: Church–Rosser says{' '}
                <em>if</em> two reduction paths reach normal forms, those normal forms must be identical (up to
                α-renaming). It does <strong>not</strong> say every strategy terminates!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
