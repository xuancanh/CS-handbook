import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MetricChart,
  StateTrace,
} from '@/primitives';

function ColoredVsEffectPolymorphicSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Colored Functions duplicating synchronous and asynchronous code versus Effect-Polymorphic signatures in Koka and OCaml"
    >
      {/* Left: Colored Functions */}
      <rect
        x="12"
        y="10"
        width="388"
        height="208"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--danger)"
        strokeWidth="1.6"
      />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        A. &quot;Colored Functions&quot; (Sync vs. Async Split)
      </text>
      <text x="28" y="48" fontSize="9.4" fill="var(--text-muted)">
        Red (sync) &amp; Blue (async) functions infect every caller up the stack
      </text>

      <rect x="28" y="62" width="356" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="40" y="80" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        map_sync(xs, f: A -&gt; B): List&lt;B&gt;
      </text>
      <text x="40" y="96" fontSize="9" fill="var(--text-secondary)">
        Cannot call async f without blocking the worker thread
      </text>

      <rect x="28" y="114" width="356" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="40" y="132" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        map_async(xs, f: A -&gt; Future&lt;B&gt;): Future&lt;List&lt;B&gt;&gt;
      </text>
      <text x="40" y="148" fontSize="9" fill="var(--text-secondary)">
        Duplicates entire library surface (map, filter, fold, Iterator...)
      </text>

      <rect x="28" y="166" width="356" height="38" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="206" y="183" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--text)">
        Calling Blue from Red = Viral Refactor or Deadlock
      </text>
      <text x="206" y="197" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Monad stacks (ExceptT&lt;StateT&lt;IO&gt;&gt;) add O(N²) lift boilerplate
      </text>

      {/* Right: Algebraic Effects */}
      <rect
        x="420"
        y="10"
        width="388"
        height="208"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--ok)"
        strokeWidth="1.6"
      />
      <text x="436" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Effect-Polymorphic Signatures (Koka / Algebraic Effects)
      </text>
      <text x="436" y="48" fontSize="9.4" fill="var(--text-muted)">
        Single Higher-Order Function (HOF) abstracts over effect row e
      </text>

      <rect x="436" y="62" width="356" height="52" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="448" y="81" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        fun map(xs: list&lt;a&gt;, f: (a) -&gt; e b): e list&lt;b&gt;
      </text>
      <text x="448" y="98" fontSize="9" fill="var(--text-secondary)">
        e unifies automatically: pure &lt;&gt;, &lt;exn&gt;, &lt;state&gt;, or &lt;io, async&gt;!
      </text>

      <rect x="436" y="122" width="356" height="36" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="448" y="138" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        handle(body) &#123; ctl yield(v) -&gt; resume(next) &#125;
      </text>
      <text x="448" y="151" fontSize="8.8" fill="var(--text-secondary)">
        Discharges effect from row e at handler boundary
      </text>

      <rect x="436" y="166" width="356" height="38" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="614" y="183" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--text)">
        Zero Function Duplication · Arbitrary Handler Order
      </text>
      <text x="614" y="197" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Separates effect syntax (perform) from runtime semantics (handle)
      </text>
    </svg>
  );
}

function OcamlFibersVsKokaEvidenceSvg() {
  return (
    <svg
      viewBox="0 0 820 234"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Runtime implementation comparison between OCaml 5 segmented one-shot fibers and Koka evidence-passing compilation"
    >
      {/* Left: OCaml 5 Fibers */}
      <rect
        x="12"
        y="10"
        width="388"
        height="214"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--purple)"
        strokeWidth="1.6"
      />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        A. OCaml 5: Segmented One-Shot Stack Fibers
      </text>
      <text x="28" y="48" fontSize="8.8" fill="var(--text-muted)">
        Direct C ABI; zero CPS heap closures on the normal path
      </text>

      <rect x="28" y="62" width="170" height="86" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="113" y="80" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Parent Fiber Stack
      </text>
      <text x="113" y="98" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--purple)">
        match ... with
      </text>
      <text x="113" y="114" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--purple)">
        | effect (Ask, k) -&gt;
      </text>
      <text x="113" y="132" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        Runs handler on parent stack
      </text>

      <rect x="214" y="62" width="170" height="86" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="299" y="80" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Child Fiber (128 B+)
      </text>
      <text x="299" y="98" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        compute() frame
      </text>
      <text x="299" y="114" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        perform Ask
      </text>
      <text x="299" y="132" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        Owned by linear token k
      </text>

      <rect x="28" y="160" width="356" height="50" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="206" y="178" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--ok)">
        O(1) Stack Pointer Swap · Zero Stack Copying
      </text>
      <text x="206" y="195" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Linear 1-shot rule: calling continue k twice throws runtime error
      </text>

      {/* Right: Koka Evidence Passing */}
      <rect
        x="420"
        y="10"
        width="388"
        height="214"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--accent)"
        strokeWidth="1.6"
      />
      <text x="436" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        B. Koka: Evidence Passing + Tail-Resumptive Fast Path
      </text>
      <text x="436" y="48" fontSize="9.4" fill="var(--text-muted)">
        Translates effects into hidden evidence vector (evv) parameter
      </text>

      <rect x="436" y="62" width="356" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="448" y="80" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        perform op(x) -&gt; evv[idx].clause(x, marker)
      </text>
      <text x="448" y="96" fontSize="8.9" fill="var(--text-secondary)">
        O(1) lookup in thread-local / passed evidence vector; no stack search!
      </text>

      <rect x="436" y="114" width="356" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="448" y="132" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Tail-Resumptive: ctl op(x) -&gt; resume(body(x))
      </text>
      <text x="448" y="148" fontSize="8.9" fill="var(--text-secondary)">
        Compiles to direct indirect C call — ZERO allocation, ZERO yield!
      </text>

      <rect x="436" y="166" width="356" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="614" y="184" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--text)">
        General Multi-Shot Uses Perceus Reference Counting (RC)
      </text>
      <text x="614" y="199" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Bubbling CPS frames duplicate only if continuation k is actually shared
      </text>
    </svg>
  );
}

function GradualLandscapeSvg() {
  const rows = [
    {
      lang: 'Typed Racket',
      model: 'Deep / Guarded',
      check: 'Higher-order proxy wrappers',
      cost: '10x-100x cliff (50/50 mix)',
      sound: 'Full Blame Soundness',
      tone: 'purple' as const,
    },
    {
      lang: 'Reticulated / Shallow',
      model: 'Transient / Shallow',
      check: 'O(1) head tag check at entry',
      cost: '~1.1x-2x predictable tax',
      sound: 'Shallow Tag Soundness',
      tone: 'teal' as const,
    },
    {
      lang: 'TypeScript / mypy',
      model: 'Optional / Erased',
      check: '0 runtime wrappers emitted',
      cost: '0% wrapper tax',
      sound: 'Unsound at `any` edge',
      tone: 'warn' as const,
    },
    {
      lang: 'Hack (HHVM) / Luau',
      model: 'Sound Dynamic / Solver',
      check: 'VM runtime param/table checks',
      cost: 'JIT-optimized (~1x)',
      sound: 'Sound Dynamic Guarantees',
      tone: 'ok' as const,
    },
  ];

  const toneColors = (t: 'purple' | 'teal' | 'warn' | 'ok') => {
    if (t === 'purple') return { fill: 'var(--purple-soft)', stroke: 'var(--purple)', fg: 'var(--purple)' };
    if (t === 'teal') return { fill: 'var(--teal-soft)', stroke: 'var(--teal)', fg: 'var(--teal)' };
    if (t === 'warn') return { fill: 'var(--warn-soft)', stroke: 'var(--warn)', fg: 'var(--warn)' };
    return { fill: 'var(--ok-soft)', stroke: 'var(--ok)', fg: 'var(--ok)' };
  };

  return (
    <svg
      viewBox="0 0 820 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Industrial gradual typing trade-off spectrum comparing Typed Racket, Reticulated Shallow, TypeScript Erasure, and Hack/Luau"
    >
      <rect
        x="12"
        y="10"
        width="796"
        height="212"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="28" y="32" fontSize="11.6" fontWeight="700" fill="var(--text)">
        Gradual Typing Design Space: Soundness vs. Runtime Wrapper Tax
      </text>
      <text x="28" y="48" fontSize="9.4" fill="var(--text-muted)">
        HipHop Virtual Machine (HHVM) · Just-In-Time (JIT) compiler · Static Type Checking vs. Boundary Enforcement
      </text>

      <text x="34" y="69" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        LANGUAGE
      </text>
      <text x="190" y="69" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        DISCIPLINE
      </text>
      <text x="344" y="69" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        BOUNDARY ENFORCEMENT
      </text>
      <text x="536" y="69" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        RUNTIME OVERHEAD
      </text>
      <text x="676" y="69" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        GUARANTEE
      </text>

      {rows.map((r, idx) => {
        const y = 78 + idx * 34;
        const c = toneColors(r.tone);
        return (
          <g key={r.lang}>
            <rect x="26" y={y} width="768" height="28" rx="6" fill={c.fill} stroke={c.stroke} strokeWidth="1.2" />
            <text x="34" y={y + 18} fontSize="9.6" fontWeight="700" fill={c.fg}>
              {r.lang}
            </text>
            <text x="190" y={y + 18} fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
              {r.model}
            </text>
            <text x="344" y={y + 18} fontSize="9" fill="var(--text-secondary)">
              {r.check}
            </text>
            <text x="536" y={y + 18} fontSize="9" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text)">
              {r.cost}
            </text>
            <text x="676" y={y + 18} fontSize="8.9" fontWeight="700" fill={c.fg}>
              {r.sound}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export const algebraicEffectsAndGradualTypingTopic: Topic = {
  id: 'algebraic-effects-gradual-typing',
  number: '8.1',
  title: 'Algebraic Effect Systems & Gradual Typing Soundness',
  summary:
    'Tracking side effects (Input/Output, Asynchronous execution, Exceptions, State) in row-polymorphic types to eliminate colored-function duplication, compiling handlers via delimited continuations, and evaluating Sound Gradual Typing wrapper taxes against industrial type erasure.',
  status: 'ready',
  sections: [
    {
      id: 'colored-functions-and-effect-handlers',
      number: '8.1.1',
      title: 'The "Colored Function" Problem & Algebraic Effect Handlers',
      depth: 'concept',
      summary:
        'Why callbacks and async/await split programs into incompatible red/blue worlds, how row-polymorphic Algebraic Effect Systems track side effects in types, and how resumable delimited continuations eliminate monad transformer boilerplate.',
      prerequisites: [
        'Chapter 4 (Type Soundness, Parametric Polymorphism & Hindley–Milner Inference)',
        'Basic familiarity with Promises / async-await or exceptions',
      ],
      terms: [
        'Colored Functions',
        'Algebraic Effect System',
        'Effect Row Polymorphism',
        'Delimited Continuation',
        'Monad Transformer',
      ],
      slides: [
        {
          id: 'colored-functions-problem',
          title: 'The "Colored Function" Problem & Effect Signatures',
          subtitle:
            'Tracking Input/Output (IO), Asynchronous (Async), Exception (Exn), and State effects in types without duplicating Higher-Order Functions (HOFs)',
          tag: 'Concept · Effect Polymorphism',
          fragments: 2,
          takeaway:
            'Algebraic Effect Systems make side effects first-class row parameters in function signatures, letting a single higher-order function like map run cleanly over pure, throwing, stateful, or asynchronous callbacks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div
                className="panel-box"
                style={{ background: 'var(--bg-subtle)', borderColor: 'var(--accent-border)' }}
              >
                <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                  Start Here · Vocabulary Primer (Effects, Handlers &amp; Gradual Typing)
                </div>
                <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.52 }}>
                  An <strong>effect</strong> is any side-interaction beyond returning a value—<strong>IO</strong>{' '}
                  (disk/network), <strong>Async</strong> (pausing for work), <strong>Exn</strong> (exceptions), or{' '}
                  <strong>State</strong>. An <strong>effect row</strong> (<code>ε</code>) lists which effects a function
                  may perform (<code>A → ε B</code>). A <strong>handler</strong> intercepts an effect and receives a{' '}
                  <strong>delimited continuation</strong> (<code>k</code>)—a frozen snapshot of the rest of the caller
                  computation that can be <em>resumed</em>! Later, <strong>Gradual Typing</strong> lets typed and
                  untyped (<code>any</code>) code coexist in one program.
                </p>
              </div>
              <ColoredVsEffectPolymorphicSvg />

              <Fragment index={1}>
                <Callout kind="invariant" title="Syntax vs. Interpretation: Why Effects Are 'Algebraic'">
                  An effect operation like <code>ask(&quot;port&quot;)</code> or <code>yield(x)</code> is purely a
                  typed <em>interface declaration</em> (an algebraic signature) with zero hard-coded runtime behavior.
                  An enclosing <code>handle</code> block provides the <em>algebraic interpretation</em>—and crucially,
                  receives a resumable <strong>delimited continuation</strong> <code>k</code> pointing right back to
                  the call site!
                </Callout>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="production" title="Why Exceptions Are Just Non-Resuming Algebraic Effects">
                  Try/catch is the degenerate case of an effect handler that <em>discards</em> <code>k</code> and aborts
                  up the stack. By keeping <code>k</code> and calling <code>resume(val)</code>, one uniform mechanism
                  subsumes exceptions (<code>Exn</code>), dependency injection (<code>Reader</code>), mutable cells (
                  <code>State</code>), generators (<code>Yield</code>), and cooperative scheduling (<code>Async</code>).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Bob Nystrom coined the &quot;What Color is Your Function?&quot; metaphor in 2015: in languages where
                asynchrony changes a function&apos;s calling convention (<code>T</code> vs. <code>Promise&lt;T&gt;</code>{' '}
                or <code>impl Future&lt;Output = T&gt;</code>), you can call a synchronous (&quot;red&quot;) function
                from an async (&quot;blue&quot;) function, but never the reverse without blocking or refactoring every
                intermediate caller.
              </p>
              <p>
                With <strong>effect row polymorphism</strong> (pioneered in languages like <strong>Koka</strong> and{' '}
                <strong>Eff</strong>), the effect set is a type variable <code>ε</code> on the arrow{' '}
                <code>A -&gt; ε B</code>. Calling <code>map</code> with a pure lambda instantiates <code>ε = ⟨⟩</code>;
                calling it with an <code>IO</code> lambda instantiates <code>ε = ⟨io⟩</code>—using one compiled
                signature.
              </p>
            </>
          ),
          terms: ['Colored Functions', 'Algebraic Effect System', 'Effect Row Polymorphism'],
          references: [
            {
              label: 'Handlers of Algebraic Effects',
              authors: 'Plotkin, G. D. & Pretnar, M.',
              venue: 'European Symposium on Programming (ESOP), LNCS 5502',
              year: 2009,
            },
            {
              label: 'What Color is Your Function?',
              authors: 'Nystrom, B.',
              venue: 'journal.stuffwithstuff.com',
              year: 2015,
            },
          ],
        },
        {
          id: 'effect-row-typing-derivation',
          title: 'Formal Typing: Effect Rows & Handler Discharge',
          subtitle:
            'Inferring effect row judgments Γ ⊢ e : τ ! ε and proving that handlers safely eliminate handled operations',
          tag: 'Theory · Effect Typing Rules',
          fragments: 1,
          takeaway:
            'Effect typing extends Hindley–Milner judgments with a row ε of unhandled operations; a handler for operation `op` removes `op` from the body’s row and replaces it with the handler’s own residual effects ε′.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Algebraic Effect Row Typing & Handler Elimination"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Effect-Annotated Typing Judgment',
                    tex: '\\Gamma \\vdash e : \\tau \\;!\\; \\varepsilon',
                    note: 'Read as: under environment Γ, expression e evaluates to a value of type τ while potentially performing operations in effect row ε (e.g. ⟨io, exn | ρ⟩).',
                  },
                  {
                    label: 'Function Arrow Carries Latent Effects',
                    tex: '\\frac{\\Gamma, x : \\tau_1 \\vdash e : \\tau_2 \\;!\\; \\varepsilon}{\\Gamma \\vdash (\\lambda x.\\, e) : (\\tau_1 \\xrightarrow{\\varepsilon} \\tau_2) \\;!\\; \\langle\\rangle}',
                    note: 'Constructing a closure is pure (! ⟨⟩); its latent effect row ε fires only when the function is applied!',
                  },
                  {
                    label: 'Performing an Operation Adds It to the Row',
                    tex: '\\frac{\\mathrm{op} : \\tau_{\\mathrm{arg}} \\to \\tau_{\\mathrm{res}} \\in \\Sigma \\qquad \\Gamma \\vdash v : \\tau_{\\mathrm{arg}} \\;!\\; \\varepsilon}{\\Gamma \\vdash \\mathbf{perform}\\;\\mathrm{op}(v) : \\tau_{\\mathrm{res}} \\;!\\; \\langle \\mathrm{op} \\mid \\varepsilon \\rangle}',
                    note: 'Performing ask("port") produces a string/int result τ_res at the call site while adding `Ask` to the caller’s effect row.',
                  },
                  {
                    label: 'Handler Discharges Effect & Types Continuation k',
                    tex: '\\frac{\\Gamma \\vdash e : \\tau \\;!\\; \\langle \\mathrm{op} \\mid \\varepsilon \\rangle \\qquad \\Gamma, x : \\tau_{\\mathrm{arg}},\\, k : (\\tau_{\\mathrm{res}} \\xrightarrow{\\varepsilon\'} \\tau\') \\vdash h : \\tau\' \\;!\\; \\varepsilon\'}{\\Gamma \\vdash \\mathbf{handle}\\; e \\;\\{\\mathrm{op}(x, k) \\mapsto h\\} : \\tau\' \\;!\\; (\\varepsilon \\cup \\varepsilon\')}',
                    note: 'Once `handle` catches `op`, `op` vanishes from the outer row! Continuation `k` accepts `τ_res` and yields final handler result `τ′`.',
                  },
                ]}
              />

              <Fragment index={1}>
                <Callout kind="invariant" title="Progress & Preservation with Effects">
                  Just like Hindley–Milner Progress in Chapter 4, a well-typed closed program with empty top-level row{' '}
                  <code>⊢ e : τ ! ⟨⟩</code> is guaranteed <strong>never to crash with an unhandled effect</strong> at
                  runtime—every <code>perform</code> has a statically proven enclosing handler!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the striking parallel to checked exceptions—except that effect rows are{' '}
                <strong>row-polymorphic</strong> via Hindley–Milner unification (using Rémy-style extensible rows), so
                you never write verbose <code>throws</code> boilerplate on generic utilities like <code>List.iter</code> or{' '}
                <code>Option.map</code>.
              </p>
              <p>
                In <strong>OCaml 5</strong>, effect handlers were shipped <em>untyped</em> first (runtime checks if a
                handler is missing, throwing <code>Effect.Unhandled</code>) so the multicore runtime could stabilize, while
                research extensions add modal/row-based static effect tracking on top.
              </p>
            </>
          ),
          terms: ['Effect Row Polymorphism', 'Handler Discharge'],
          references: [
            {
              label: 'Type Directed Compilation of Row-Typed Algebraic Effects',
              authors: 'Leijen, D.',
              venue: 'ACM POPL, pp. 486–499',
              year: 2017,
            },
          ],
        },
        {
          id: 'effect-handlers-vs-monad-transformers',
          title: 'Worked Trace: Delimited Continuations vs. Monad Transformers',
          subtitle:
            'Tracing a hand-worked State + Exception computation via Monad Transformer stacks vs. Algebraic Effect resume stacks',
          tag: 'Mechanism · Execution Trace',
          fragments: 1,
          takeaway:
            'Monad transformers wrap computations in nested heap closures requiring O(N²) `lift` glue and fixed stack ordering; algebraic effect handlers keep normal stack frames and compose handlers in any order.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <StateTrace
                title="Comparing State + Exception (Exn) Execution: Monad Transformers vs. Effect Handlers"
                columns={['Execution Step', 'Monad Transformer Stack (ExceptT<StateT>)', 'Algebraic Effect Handler (Koka / OCaml 5)']}
                steps={[
                  {
                    label: '1. Initial Call',
                    summary: 'Program reads state x, increments it by 1, then checks if x > 10 (throwing Exn if violated).',
                    status: 'normal',
                    state: {
                      'Call Signature': 'runStateT (runExceptT prog) 5',
                      'Handler / Transformer Stack': 'ExceptT wrapping StateT<Identity>',
                      'Heap Closures Allocated': 'Each >>= allocates a closure node',
                    },
                  },
                  {
                    label: '2. Read State (get)',
                    summary: 'Effectful read hits State layer.',
                    status: 'normal',
                    state: {
                      'Call Signature': 'lift (get)  <-- explicit lift required!',
                      'Handler / Transformer Stack': 'Passes s=5 through 2 monad layers',
                      'Heap Closures Allocated': 'Direct perform get() -> tail-resumptive!',
                    },
                  },
                  {
                    label: '3. Update & Throw (put + Exn)',
                    summary: 'State becomes 6 (or 11) and throws Exn on overflow.',
                    status: 'fault',
                    state: {
                      'Call Signature': 'ExceptT<StateT> KEEPS state=11; StateT<ExceptT> ROLLS BACK!',
                      'Handler / Transformer Stack': 'Transformer order hard-coded in type!',
                      'Heap Closures Allocated': 'Effect order swapped trivially at handle site',
                    },
                  },
                  {
                    label: '4. Resume vs. Bind Return',
                    summary: 'Computation finishes cleanly when x <= 10.',
                    status: 'ok',
                    state: {
                      'Call Signature': 'Unwraps nested Either<Err, (Val, Int)>',
                      'Handler / Transformer Stack': 'Effect k(6) resumes in-place on fiber',
                      'Heap Closures Allocated': 'Zero N^2 MonadTrans instances needed',
                    },
                  },
                ]}
              />

              <Fragment index={1}>
                <Callout kind="pitfall" title="The Monad Transformer O(N²) Scaling Wall">
                  With <code>N</code> distinct monads (<code>ReaderT</code>, <code>StateT</code>, <code>ExceptT</code>,{' '}
                  <code>WriterT</code>), defining how every monad lifts through every other requires{' '}
                  <code>O(N²)</code> typeclass instances—and changing whether state rolls back on exception forces
                  rewriting the concrete transformer stack type across call sites! Effect handlers swap semantics simply
                  by swapping the nesting of two <code>handle</code> blocks around <code>main()</code>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice step 3 closely: if you put <code>handle_state</code> <em>outside</em> <code>handle_exn</code>,
                state updates survive an exception; if you put <code>handle_exn</code> <em>outside</em>{' '}
                <code>handle_state</code>, an exception discards the local state handler and rolls back! Neither choice
                requires touching the business logic function&apos;s body or signature.
              </p>
              <p>
                Compare that to monad transformers: every time you reorder <code>StateT</code> and <code>ExceptT</code>,
                you change the static return type and rewrite every <code>lift</code> call along the stack. Delimited
                continuations let the caller pick the handler composition purely at the boundary, keeping inner code
                direct-style and reusable.
              </p>
            </>
          ),
          terms: ['Monad Transformer', 'Delimited Continuation'],
        },
        {
          id: 'check-algebraic-effects',
          title: 'Diagnostic Check: Effect Polymorphism & Resumable Handlers',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 8.1.1',
          fragments: 0,
          takeaway:
            'Effect polymorphism lets a single higher-order function preserve the caller’s effect row ε, and calling `resume(v)` inside a handler delivers `v` back to the exact `perform` suspension point.',
          visual: (
            <CheckQuestion
              scenario="Consider `fun twice(f) { f(); f() }` where `f` performs `Yield(1)` twice inside `handle(twice(f)) { ctl Yield(x) -> resume(()) }`."
              prompt="How does an Algebraic Effect System type `twice` and execute the two `Yield(1)` calls?"
              options={[
                {
                  id: 'a',
                  label:
                    '`twice` gets a single effect-polymorphic type `((() -> e ()) -> e ())`, and each `resume(())` continues execution right after `Yield(1)` so the second `f()` also runs',
                  detail: 'One polymorphic signature handles pure or effectful `f`, and `resume` re-enters the delimited continuation `k`.',
                },
                {
                  id: 'b',
                  label:
                    '`twice` must be duplicated into `twice_sync` and `twice_yield`, and `Yield(1)` permanently aborts the first `f()` call like `try/catch`',
                  detail: 'Handlers unwind the stack irreversibly without resuming.',
                },
                {
                  id: 'c',
                  label:
                    'Effect rows are transitive like subtyping, so `Yield` automatically promotes every pure function in the program to `IO`',
                  detail: 'Pure functions lose purity once any effect handler exists.',
                },
                {
                  id: 'd',
                  label:
                    'Calling `resume(())` re-executes `twice` from line 1 rather than resuming inside `f()`',
                  detail: 'Continuations restart the outermost handler body from the beginning.',
                },
              ]}
              correctId="a"
              explanation="Effect row polymorphism lets `twice` accept any callback `f : () -> e ()` and propagate `e` to its own return arrow without duplicating `twice`. When `f()` performs `Yield(1)`, the runtime captures the delimited continuation `k` pointing right after `Yield(1)` (including the remaining second `f()` call in `twice`). Invoking `resume(())` returns `()` into that exact suspension point, finishing the first `f()` and proceeding to the second `f()`."
            />
          ),
          notes: (
            <>
              <p>
                Keep the key distinction between <strong>exceptions</strong> and <strong>resumable handlers</strong>{' '}
                sharp: an exception handler drops <code>k</code> (tail-abort), whereas a generator/async/reader handler
                calls <code>resume(v)</code> to jump back into the suspended computation.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'effect-handlers-internals-sota',
      number: '8.1.2',
      title: 'Effect Handler Internals: OCaml 5 Fibers vs. Koka Evidence Passing',
      depth: 'internals',
      summary:
        'Under the hood of production effect handler runtimes: OCaml 5 one-shot segmented stack fibers vs. Koka evidence-passing compilation, tail-resumptive C-call optimization, and 2024–2026 SOTA developments (OxCaml, WasmFX).',
      prerequisites: ['Section 8.1.1 (Algebraic Effect Handlers)', 'Basic call stack & Application Binary Interface (ABI) frames'],
      terms: [
        'One-Shot Continuation',
        'Segmented Fiber Stack',
        'Evidence Passing',
        'Tail-Resumptive Optimization',
        'WasmFX',
      ],
      slides: [
        {
          id: 'ocaml5-fibers-vs-koka-evidence',
          title: 'OCaml 5 Segmented Fibers vs. Koka Evidence-Passing Lowering',
          subtitle:
            'How compilers eliminate slow heap closure chains and achieve near-C speed for common effect patterns',
          tag: 'Internals · Compiler Lowering',
          fragments: 0,
          takeaway:
            'OCaml 5 avoids stack copying by enforcing one-shot linearity on segmented heap fibers, while Koka passes an evidence vector and compiles tail-resumptive handlers directly into ordinary zero-allocation indirect calls.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <OcamlFibersVsKokaEvidenceSvg />

              <CodeWalkthrough
                title="Runtime Lowering: Fiber Switch (OCaml 5 Style) vs. Tail-Resumptive Call (Koka Style)"
                filename="effect_runtime.c"
                language="c"
                code={`// 1. OCaml 5: perform(eff) switches stack pointer to parent fiber
value caml_perform(value eff, fiber_t* child) {
    if (child->handler == NULL) raise_unhandled(eff);
    fiber_t* parent = child->parent;
    // Save child SP/IP into linear 1-shot continuation token k
    continuation_t* k = wrap_linear_fiber(child);
    swap_stack_registers(child, parent); // O(1) RSP/RBP switch!
    return dispatch_handler(parent->handler, eff, k);
}

// 2. Koka Tail-Resumptive Fast Path: ctl ask() -> resume(env.port)
int koka_ask_tail_resumptive(evv_t* evv) {
    handler_entry_t* h = evv->slots[ASK_IDX]; // O(1) evidence lookup
    return h->fn_ptr(h->env); // ZERO stack capture, ZERO heap alloc!
}`}
                steps={[
                  {
                    title: 'Segmented Child Fiber & Parent Link',
                    lines: [1, 2, 3, 4],
                    tag: 'OCaml 5 fiber',
                    explanation:
                      'OCaml 5 runs handled blocks on a tiny heap-allocated stack segment (16 words initially, dynamically chained via stack-overflow checks). Calling perform checks the parent fiber link without scanning arbitrary frames.',
                  },
                  {
                    title: 'O(1) One-Shot Continuation Capture',
                    lines: [5, 6, 7, 8],
                    tag: 'linear token',
                    explanation:
                      'Because OCaml 5 restricts continuations to at most 1 resume (one-shot), it never memcpy’s the stack! Wrapping the fiber pointer in an atomic-cas consumed flag makes `perform` + `continue` an O(1) register swap.',
                  },
                  {
                    title: 'Koka Evidence Vector Lookup',
                    lines: [11, 12, 13],
                    tag: 'evidence passing',
                    explanation:
                      'Koka compiles every effectful function to accept an implicit evidence vector (`evv_t*`) holding direct pointers to the nearest enclosing handlers—avoiding runtime stack walks entirely.',
                  },
                  {
                    title: 'Tail-Resumptive Zero-Cost Fast Path',
                    lines: [14],
                    tag: 'zero alloc',
                    explanation:
                      'When a handler clause immediately ends in `resume(expr)` (covering ~90% of Reader, State, and Logging effects), Koka skips Continuation-Passing Style (CPS) capture completely and emits a single indirect C function call!',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the classic systems trade-off between OCaml 5 and Koka:
              </p>
              <ul>
                <li>
                  <strong>OCaml 5</strong> keeps <em>zero transformation overhead</em> for ordinary direct-style code (and
                  interoperates cleanly with C Foreign Function Interface calls on the system stack), paying only when{' '}
                  <code>perform</code> actually suspends a fiber—at the cost of disallowing multi-shot backtracking
                  continuations (e.g. probabilistic programming / nondeterministic search).
                </li>
                <li>
                  <strong>Koka</strong> supports <em>full multi-shot</em> continuations via Generalized Evidence Passing +
                  Perceus Reference Counting (RC), while recovering direct-call speed on tail-resumptive clauses.
                </li>
              </ul>
            </>
          ),
          terms: ['One-Shot Continuation', 'Segmented Fiber Stack', 'Evidence Passing', 'Tail-Resumptive Optimization'],
          references: [
            {
              label: 'Retrofitting Effect Handlers onto OCaml',
              authors: 'Sivaramakrishnan, K. C., Dolan, S., White, L., Kelly, T., Jaffer, S. & Madhavapeddy, A.',
              venue: 'ACM PLDI, pp. 206–221',
              year: 2021,
            },
            {
              label: 'Generalized Evidence Passing for Effect Handlers: Efficient Compilation of Effect Handlers to C',
              authors: 'Xie, N. & Leijen, D.',
              venue: 'ACM ICFP (PACMPL 5), Article 71',
              year: 2021,
            },
          ],
        },
        {
          id: 'sota-effects-2024-2026',
          title: '2024–2026 SOTA: Modal Effects, Lexical Capabilities & WasmFX',
          subtitle:
            'Preventing accidental effect capture with lexical capabilities, OxCaml (mode-polymorphic OCaml), and WebAssembly Stack Switching (WasmFX)',
          tag: 'SOTA · 2024–2026 Effect Runtimes',
          fragments: 2,
          takeaway:
            '2024–2026 effect research solves accidental dynamic capture via lexical capability passing (Effekt / Scala Caprese), adds modal static effects to OCaml (OxCaml), and brings native stack switching to WebAssembly via WasmFX.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="slide-grid-2">
                <div className="panel-box">
                  <div className="panel-box-title">1. Accidental Capture &amp; Lexical Capabilities</div>
                  <p style={{ fontSize: '0.84rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Dynamic effect handlers search the dynamic call stack by operation name—creating a subtle{' '}
                    <strong>effect tunneling / accidental capture</strong> hazard if a generic helper wraps an inner
                    handler for the same effect tag. <strong>Effekt</strong> and Scala 3&apos;s{' '}
                    <strong>Capture Checking (Caprese)</strong> pass capabilities lexically as scoped values so inner
                    handlers cannot silently hijack outer effects.
                  </p>
                </div>

                <div className="panel-box">
                  <div className="panel-box-title">2. OxCaml Modes &amp; Static Effect Systems</div>
                  <p style={{ fontSize: '0.84rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    While upstream <strong>OCaml 5.2 / 5.3</strong> runs production multicore I/O (<code>Eio</code>) with
                    untyped dynamic effect handlers, Jane Street&apos;s <strong>OxCaml</strong> (mode-polymorphic OCaml)
                    and research systems combine <em>uniqueness/locality modes</em> with static effect tracking—proving
                    statically that handler fibers never escape their region or go unhandled!
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <Callout kind="research" title="WasmFX (WebAssembly Effect Handlers & Typed Continuations)">
                  Historically, compiling OCaml 5, Go, or Koka to WebAssembly forced expensive CPS/Asyncify binary
                  rewrites because Wasm had no stack-switching instruction. The{' '}
                  <strong>WasmFX (WebAssembly Stack Switching)</strong> standardization effort introduces first-class{' '}
                  <code>cont.new</code>, <code>suspend</code>, and <code>resume</code> instructions on typed
                  one-shot continuations—letting effect handlers, coroutines, and green threads run at near-native speed
                  inside browsers and serverless Wasm sandboxes!
                </Callout>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="production" title="Meanwhile in Rust: Keyword / Effect Generics">
                  Rust&apos;s experimental <strong>Keyword Generics</strong> initiative explores parameterizing traits
                  like <code>Iterator</code> or <code>Read</code> over <code>async</code>/<code>const</code> modifiers
                  so libraries avoid maintaining separate sync and <code>tokio::io::AsyncRead</code> ecosystems—a
                  restricted, compile-time cousin of effect row polymorphism.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how every modern language community is converging on the same insight from different angles:
                hardware/VM support for delimited continuations (OCaml 5 segmented fibers, <strong>WasmFX</strong>{' '}
                <code>cont.new</code>/<code>suspend</code>/<code>resume</code>) plus compile-time tracking of effect
                capabilities (Koka rows, Scala Caprese, OxCaml modes).
              </p>
              <p>
                <strong>How to read the two hazards side-by-side:</strong> On the left, lexical capability passing
                prevents a generic library helper from accidentally catching an outer effect with the same tag. On the
                right, static mode/effect tracking ensures every performed effect is either handled in-scope or declared
                in the function&apos;s signature—eliminating surprise runtime <code>Unhandled</code> crashes.
              </p>
            </>
          ),
          terms: ['WasmFX', 'Lexical Effect Capabilities', 'OxCaml'],
          references: [
            {
              label: 'Continuing WebAssembly with Effect Handlers (WasmFX)',
              authors: 'Phipps-Costin, L., Rossberg, A., Guha, A., Leijen, D., Lindley, S., et al.',
              venue: 'ACM OOPSLA (PACMPL 7), Article 238',
              year: 2023,
            },
            {
              label: 'Capabilities for Control: Lexical Effect Handlers',
              authors: 'Brachthäuser, J. I., Schuster, P. & Ostermann, K.',
              venue: 'ACM OOPSLA (PACMPL 4), Article 126',
              year: 2020,
            },
          ],
        },
      ],
    },
    {
      id: 'gradual-typing-soundness-tradeoffs',
      number: '8.1.3',
      title: 'Gradual Typing Soundness: Contracts, Wrappers & Erasure Trade-Offs',
      depth: 'sota',
      summary:
        'Formalizing the dynamic type (`any` / `Dyn`) via Siek–Taha non-transitive Consistency (~), why Takikawa et al. (POPL 2016) exposed a 10x–100x wrapper cliff in Sound Gradual Typing, and why TypeScript, Python mypy/pyright, Meta Hack, and Roblox Luau diverge on runtime enforcement.',
      prerequisites: ['Chapter 4 (Progress & Preservation Soundness, Subtyping Variance)'],
      terms: [
        'Gradual Typing (GT)',
        'Type Consistency (~)',
        'Blame Tracking',
        'Wrapper Tax',
        'Type Erasure',
      ],
      slides: [
        {
          id: 'gradual-typing-consistency',
          title: 'The any Boundary: Type Consistency (~) & Blame Casts',
          subtitle:
            'Why Gradual Typing (GT) replaces transitive subtyping with non-transitive Consistency (~) and higher-order blame labels',
          tag: 'Theory · Siek–Taha Consistency',
          fragments: 1,
          takeaway:
            'Type Consistency (~) allows Dyn (any) to bridge typed and untyped code without transitivity (Int ~ Dyn and Dyn ~ Bool, yet Int ≁ Bool), inserting runtime boundary casts with positive/negative blame labels.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Gradual Typing Rules: Consistency (~) vs. Subtyping (<:) & Blame Cast Insertion"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Symmetric Consistency with Dynamic Type (Dyn / any)',
                    tex: 'T \\sim T \\qquad \\text{Dyn} \\sim T \\qquad T \\sim \\text{Dyn}',
                    note: 'Every type is consistent with itself and with Dyn (`any`). Function types match point-wise: (A₁ → B₁) ~ (A₂ → B₂) iff A₁ ~ A₂ and B₁ ~ B₂.',
                  },
                  {
                    label: 'Crucial Invariant: Consistency (~) Is NOT Transitive!',
                    tex: '\\text{Int} \\sim \\text{Dyn} \\;\\land\\; \\text{Dyn} \\sim \\text{Bool} \\quad \\not\\Rightarrow \\quad \\text{Int} \\sim \\text{Bool}',
                    note: 'If ~ were transitive, Int ~ Bool would hold directly and static type checking would collapse everywhere! Non-transitivity keeps typed-to-typed boundaries strict.',
                  },
                  {
                    label: 'Compile-Time Cast Insertion at Boundaries',
                    tex: '\\frac{\\Gamma \\vdash e : T_1 \\qquad T_1 \\sim T_2}{\\Gamma \\vdash e \\hookrightarrow \\langle T_2 \\Leftarrow T_1 \\rangle^{\\ell}\\, e : T_2}',
                    note: 'Whenever an expression flows across a consistent boundary (e.g., Dyn into Int → Int), Sound Gradual Typing inserts a runtime cast labeled with source location ℓ.',
                  },
                  {
                    label: 'Higher-Order Wrapping & Contravariant Blame Flip',
                    tex: '\\langle A_2 \\to B_2 \\Leftarrow A_1 \\to B_1 \\rangle^{\\ell}\\, f \\;\\triangleq\\; \\lambda x.\\, \\langle B_2 \\Leftarrow B_1 \\rangle^{\\ell}\\!\\big(f\\,(\\langle A_1 \\Leftarrow A_2 \\rangle^{\\overline{\\ell}}\\, x)\\big)',
                    note: 'Returning wrong output blames positive ℓ (the provider of f); passing wrong argument flips polarity to negative ℓ̅ (the caller/consumer of f)!',
                  },
                ]}
              />

              <Fragment index={1}>
                <Callout kind="invariant" title="Wadler & Findler (2009): 'Well-Typed Programs Can’t Be Blamed'">
                  In a sound gradual type system, every runtime cast failure assigns blame strictly to the{' '}
                  <strong>less-precisely typed side</strong> (the <code>Dyn</code>/untyped boundary). Purely static
                  modules satisfy an ironclad invariant: if a blame exception fires, it can <em>never</em> point to a
                  fully statically typed module!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how higher-order function casts directly mirror Chapter 4&apos;s{' '}
                <strong>contravariant argument / covariant return</strong> subtyping rule! Because you cannot check all
                future outputs of a closure <code>f : Dyn → Int</code> eagerly when it crosses a module boundary, a sound
                system must wrap <code>f</code> in a <em>delayed proxy closure</em>—which flips blame polarity on the
                input argument and checks the output upon return.
              </p>
            </>
          ),
          terms: ['Gradual Typing (GT)', 'Type Consistency (~)', 'Blame Tracking'],
          references: [
            {
              label: 'Gradual Typing for Functional Languages',
              authors: 'Siek, J. G. & Taha, W.',
              venue: 'Scheme and Functional Programming Workshop, pp. 81–92',
              year: 2006,
            },
            {
              label: 'Well-Typed Programs Can’t Be Blamed',
              authors: 'Wadler, P. & Findler, R. B.',
              venue: 'European Symposium on Programming (ESOP), LNCS 5502',
              year: 2009,
            },
          ],
        },
        {
          id: 'takikawa-wrapper-tax',
          title: 'The Wrapper Tax Cliff: Takikawa et al. (POPL 2016) & Shallow Checks',
          subtitle:
            'Why stacking higher-order boundary proxies triggers 10x–100x slowdowns in mixed codebases—and how Transient/Shallow typing mitigates it',
          tag: 'Trade-Off · Soundness Performance Cliff',
          fragments: 2,
          takeaway:
            'Takikawa et al. (POPL 2016) proved that deep guarded contracts stack O(k) proxy wrappers across mixed typed/untyped boundaries, causing catastrophic slowdowns unless mitigated by Shallow/Transient checks or JIT space-efficient coercions.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Relative Slowdown vs. Untyped Baseline Across Gradual Typing Strategies (Representative Benchmark Ranges)"
                defaultScale="log"
                items={[
                  {
                    label: 'TypeScript / Python Erasure',
                    sublabel: '0 runtime wrappers; unsound at `any` boundary',
                    value: 1.0,
                    displayValue: '1.0x (0% tax)',
                    tone: 'ok',
                  },
                  {
                    label: 'Hack (HHVM) / Luau Sound Dyn',
                    sublabel: 'HipHop Virtual Machine (HHVM) & Just-In-Time (JIT) checks',
                    value: 1.15,
                    displayValue: '~1.0x–1.2x',
                    tone: 'teal',
                  },
                  {
                    label: 'Transient / Shallow (Typed Racket Shallow)',
                    sublabel: 'O(1) head-shape check per call; no proxy chain',
                    value: 1.8,
                    displayValue: '~1.1x–2.5x',
                    tone: 'accent',
                  },
                  {
                    label: 'Deep / Guarded Baseline (Takikawa POPL 2016)',
                    sublabel: '50/50 typed-untyped mix; stacked higher-order proxies',
                    value: 45,
                    displayValue: '10x–100x cliff',
                    tone: 'danger',
                  },
                ]}
                footnote="Illustrative slowdown magnitudes synthesizing Takikawa et al. (POPL 2016) guarded Typed Racket benchmarks vs. Greenman & Felleisen (ICFP 2018) Transient/Shallow and industrial erased/VM systems."
              />

              <Fragment index={1}>
                <Callout kind="pitfall" title="Why the 50/50 Migration Lattice Is the Worst Case">
                  When 0% or 100% of modules are typed, there are zero cross-boundary wrappers. The catastrophic cliff
                  hits at <strong>~40%–60% typed</strong>—the exact middle of a real team&apos;s incremental migration!
                  Every time a list, object, or callback ping-pongs across a typed/untyped boundary inside a hot loop,
                  deep wrappers allocate another proxy layer (breaking inline caches and <code>O(1)</code> equality
                  checks unless coalesced via Henglein coercions).
                </Callout>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="research" title="Transient / Shallow Soundness (Greenman & Felleisen, ICFP 2018)">
                  Instead of wrapping higher-order containers and closures in proxies, <strong>Shallow / Transient</strong>{' '}
                  gradual typing checks only the immediate <em>top-level shape</em> (e.g., &quot;is this a function /
                  pair?&quot;) at every typed read/eliminator site—eliminating proxy allocation entirely at the cost of
                  coarser multi-site blame traces.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Takikawa et al. (POPL 2016, <em>&quot;Is Sound Gradual Typing Dead?&quot;</em>) evaluated all{' '}
                <code>2^N</code> typed/untyped module configurations across real Typed Racket programs—discovering that
                nearly all usable configurations sat far above a <code>3x</code> slowdown budget unless boundary
                crossings were carefully minimized. Follow-up work (Pycket tracing Just-In-Time compilation, Typed Racket
                Shallow + Deep interop in 2022–2024) dramatically improved this, yet the fundamental trade-off remains a
                guiding principle for Staff engineers designing type systems.
              </p>
            </>
          ),
          terms: ['Wrapper Tax', 'Transient Gradual Typing'],
          references: [
            {
              label: 'Is Sound Gradual Typing Dead?',
              authors: 'Takikawa, A., Feltey, D., Greenman, B., New, M. S., Vitek, J. & Felleisen, M.',
              venue: 'ACM POPL, pp. 456–468',
              year: 2016,
            },
            {
              label: 'A Spectrum of Type Soundness and Performance',
              authors: 'Greenman, B. & Felleisen, M.',
              venue: 'ACM ICFP (PACMPL 2), Article 71',
              year: 2018,
            },
          ],
        },
        {
          id: 'industrial-gradual-typing-landscape',
          title: 'Industrial Choices: TypeScript, Python mypy/pyright, Hack & Luau',
          subtitle:
            'How production languages balance developer migration speed, runtime soundness, and JIT predictability',
          tag: 'Production · 2024–2026 Gradual Runtimes',
          fragments: 1,
          takeaway:
            'TypeScript and Python mypy/pyright erase types completely for zero wrapper overhead (requiring explicit I/O validation), while Meta Hack (HHVM) and Roblox Luau pair static checking with VM-level runtime guards to stay sound without proxy cliffs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <GradualLandscapeSvg />

              <Fragment index={1}>
                <Callout kind="production" title="Staff Engineering Rule: Validate at Unchecked I/O Edges">
                  In <strong>TypeScript</strong> and <strong>Python (<code>mypy</code> / <code>pyright</code>)</strong>,
                  <code>JSON.parse(...)</code> returns <code>any</code>—silently bypassing every downstream static
                  guarantee. Production services forbid bare <code>any</code> (enforcing <code>unknown</code>) and parse
                  untrusted payloads through runtime schema validators (<code>zod</code>, <code>valibot</code>,{' '}
                  <code>pydantic</code>) at network/Storage boundaries, getting <em>explicit</em> shallow soundness where
                  it matters with <strong>zero</strong> inner-loop wrapper tax!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Two remarkable 2024–2026 industrial outliers prove you <em>can</em> combine soundness and speed when you
                own the Virtual Machine (VM):
              </p>
              <ul>
                <li>
                  <strong>Meta Hack (HHVM)</strong> enforces parameter/return type hints at runtime inside the{' '}
                  <strong>HipHop Virtual Machine (HHVM)</strong> and uses <em>Sound Dynamic</em> (
                  <code>&lt;&lt;__SupportDynamicType&gt;&gt;</code>) so JIT optimizations can trust typed properties
                  without higher-order proxy chains.
                </li>
                <li>
                  <strong>Roblox Luau</strong> pairs its New Type Solver (2024–2025, featuring semantic subtyping &amp;
                  type functions) with fast VM tag checks and typed native codegen, avoiding pathological wrapper chains
                  in frame-budgeted 60 FPS game loops.
                </li>
              </ul>
            </>
          ),
          terms: ['Type Erasure', 'Sound Dynamic'],
        },
        {
          id: 'check-gradual-typing',
          title: 'Diagnostic Check: Gradual Typing Blame, Wrapper Tax & Erasure',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 8.1.3',
          fragments: 0,
          takeaway:
            'Sound gradual systems enforce boundaries via runtime casts and blame (incurring wrapper overhead at mixed boundaries), whereas erased systems like TypeScript emit zero runtime checks and allow `any` values to violate static types silently.',
          visual: (
            <CheckQuestion
              scenario="A service migrates half its modules from untyped JavaScript/Python to a typed dialect. Hot loops pass callback closures `f: Dyn -> Int` repeatedly across the typed/untyped boundary."
              prompt="Which statement accurately compares how Sound Guarded Gradual Typing vs. TypeScript Erasure handles this workload?"
              options={[
                {
                  id: 'a',
                  label:
                    'TypeScript inserts O(1) blame wrappers around every `any` callback so `JSON.parse` mismatches throw a BlameError at runtime',
                  detail: 'TypeScript enforces soundness at `any` boundaries automatically.',
                },
                {
                  id: 'b',
                  label:
                    'Sound Guarded Gradual Typing wraps each boundary-crossing callback in higher-order casts (preserving soundness & blame at the cost of Takikawa’s wrapper tax), while TypeScript erases types completely (zero tax, unsound `any` leaks)',
                  detail: 'Deep guards preserve Wadler–Findler blame soundness; erasure trades runtime safety for 0% wrapper overhead.',
                },
                {
                  id: 'c',
                  label:
                    'Because Consistency (~) is transitive (`Int ~ any` and `any ~ Bool` implies `Int ~ Bool`), TypeScript allows `const x: boolean = 42` directly without `any`',
                  detail: 'Consistency is transitive across all typed modules.',
                },
                {
                  id: 'd',
                  label:
                    'Takikawa et al. (POPL 2016) showed that 100%-typed programs suffer the worst wrapper tax because every function must check its own arguments',
                  detail: 'Fully typed modules incur the highest boundary overhead.',
                },
              ]}
              correctId="b"
              explanation="Sound Guarded Gradual Typing preserves type soundness across typed/untyped edges by wrapping higher-order functions in domain/range cast proxies (attributing blame to whichever side broke the contract)—which creates the 10x–100x Takikawa et al. (POPL 2016) wrapper tax when 50/50 code crosses boundaries inside hot loops. TypeScript erases all types and emits zero wrappers (0% overhead, but `any` leaks silently at runtime). Consistency (~) is deliberately NOT transitive, and 100%-typed code has zero boundary crossings."
            />
          ),
          notes: (
            <>
              <p>
                Remember the 50/50 rule of thumb: 0% typed = 0 wrappers; 100% typed = 0 wrappers; 50% typed = maximum
                boundary crossings! That is why Transient/Shallow checks (checking only head constructors inline) and
                VM-integrated checks (Hack HHVM, Luau) became essential in practice.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
