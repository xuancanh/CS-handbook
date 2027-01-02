import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';

function TransformerStackSvg() {
  return (
    <svg
      viewBox="0 0 800 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of ExceptT over StateT preserving state on error versus StateT over ExceptT rolling back state on error"
    >
      {/* Left Stack */}
      <rect x="25" y="18" width="350" height="184" rx="10" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="200" y="42" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--warn)">
        ExceptT E (State S) A
      </text>
      <text x="200" y="60" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        unwraps to: S -&gt; (Either E A, S)
      </text>
      <rect x="65" y="76" width="270" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="200" y="102" textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        Outer: State S (always returns S&apos;)
      </text>
      <rect x="90" y="128" width="220" height="36" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="200" y="150" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--danger)">
        Inner: Left(&quot;boom&quot;)
      </text>
      <text x="200" y="186" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Result: (Left(&quot;boom&quot;), S = 1) — kept!
      </text>

      {/* Right Stack */}
      <rect x="425" y="18" width="350" height="184" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="600" y="42" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)">
        StateT S (Either E) A
      </text>
      <text x="600" y="60" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        unwraps to: S -&gt; Either E (A, S)
      </text>
      <rect x="465" y="76" width="270" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="600" y="102" textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        Outer: Either E (short-circuits all)
      </text>
      <rect x="490" y="128" width="220" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" strokeDasharray="4 3" />
      <text x="600" y="150" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        Inner (A, S) discarded
      </text>
      <text x="600" y="186" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Result: Left(&quot;boom&quot;) — rolled back!
      </text>
    </svg>
  );
}

export const transformersAndTaglessTopic: Topic = {
  id: 'transformers-and-tagless',
  number: '6.2',
  title: 'Monad Transformers, MTL & Tagless Final',
  summary:
    'Why monads do not compose automatically, how Monad Transformer layer ordering controls rollback semantics, MTL typeclass constraints and O(n^2) boilerplate, and modern 2024–2026 alternatives like Tagless Final and algebraic effect libraries.',
  status: 'ready',
  sections: [
    {
      id: 'sec-6-2-1-transformers-mtl',
      number: '6.2.1',
      title: 'Composing Effects: Monad Transformers & MTL',
      depth: 'internals',
      summary:
        'Understand why M (N a) has no generic join, trace the infamous ExceptT/StateT ordering difference, and see how MTL removes explicit lift calls at the cost of instance boilerplate.',
      terms: ['Monad Transformer', 'lift', 'ExceptT', 'StateT', 'ReaderT', 'MTL'],
      slides: [
        {
          id: 's-6-2-1-why-no-compose',
          title: 'Why Two Arbitrary Monads Do Not Automatically Compose',
          subtitle: 'Unlike Functors, knowing M and N are Monads does not give you a generic join for M (N a).',
          fragments: 2,
          visual: (
            <div style={{ display: 'grid', gap: 12 }}>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">The Composition Wall</div>
                  <p style={{ margin: '0 0 8px', fontSize: 13.5, color: 'var(--text-secondary)' }}>
                    Real services need config (<code>Reader</code>), errors (<code>Either</code>), state (
                    <code>State</code>), and I/O (<code>IO</code>) at the same time. If you try to compose two monads
                    generically:
                  </p>
                  <MathFormula
                    display
                    tex="M(N(M(N\,a))) \xrightarrow{\;\text{stuck!}\;} M(N\,a)"
                  />
                  <p style={{ margin: '6px 0 0', fontSize: 12.5, color: 'var(--text-muted)' }}>
                    To flatten <code>M (N (M (N a)))</code>, you would need a universal swap{' '}
                    <code>N (M x) -&gt; M (N x)</code> (a <em>distributive law</em>), which does not exist for all pairs
                    of monads.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">The Monad Transformer Solution</div>
                  <p style={{ margin: 0, fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    A <strong>Monad Transformer</strong> (like <code>ReaderT r m a</code> or <code>ExceptT e m a</code>)
                    hard-codes how <em>one specific outer effect</em> wraps <em>any inner monad <code>m</code></em>.
                    Calling <code>lift :: m a -&gt; t m a</code> promotes an action from the layer directly underneath.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Think of a monad transformer as an onion wrapper built specifically to know how to fuse itself with any
              arbitrary inner monad <code>m</code>. For example, <code>ExceptT e m a</code> is literally a newtype
              around <code>m (Either e a)</code>, so its <code>bind</code> inspects the inner <code>Either</code>
              inside <code>m</code>.
            </p>
          ),
        },
        {
          id: 's-6-2-1-ordering',
          title: 'Layer Order Changes Semantics: ExceptT vs. StateT',
          subtitle: 'Swapping two transformers compiles cleanly yet completely changes error-time state behavior.',
          visual: <TransformerStackSvg />,
          notes: (
            <div>
              <p>
                This is the single most famous footgun with Monad Transformers. Look carefully at the unwrapped types:
              </p>
              <ul>
                <li>
                  <strong>Left (<code>ExceptT E (State S) A</code>):</strong> Runs the state function and produces a
                  pair <code>(Either E A, S&apos;)</code>. Even when the error is <code>Left</code>, the updated state{' '}
                  <code>S&apos;</code> survives — useful for audit counters or logs.
                </li>
                <li>
                  <strong>Right (<code>StateT S (Either E) A</code>):</strong> Produces <code>Either E (A, S&apos;)</code>.
                  When an error fires, the entire pair vanishes — useful for transactional rollback!
                </li>
              </ul>
            </div>
          ),
        },
        {
          id: 's-6-2-1-mtl',
          title: 'MTL Typeclasses vs. Explicit lift Stacking',
          subtitle: 'How MonadReader/MonadError/MonadState hide stack order — and the O(n^2) instance cost.',
          visual: (
            <StateTrace
              title="Concrete Transformer Stack vs. MTL Polymorphic Constraints"
              columns={['Dimension', 'Concrete Stack (AppM)', 'MTL Capability Constraints']}
              steps={[
                {
                  label: 'Function signature',
                  summary: 'MTL expresses only the capabilities a function actually uses.',
                  status: 'normal',
                  state: {
                    signature: 'ReaderT Env (ExceptT Err (StateT Int IO)) A',
                    mtl_sig: '(MonadReader Env m, MonadError Err m) => m A',
                    testability: 'MTL runs against pure mocks easily',
                  },
                },
                {
                  label: 'Calling inner effect',
                  summary: 'MTL eliminates fragile lift . lift . lift chains when layers are reordered.',
                  status: 'ok',
                  state: {
                    signature: 'lift (lift (modify (+1)))  -- breaks if reordered!',
                    mtl_sig: 'modify (+1)  -- auto-lifted via instances',
                    testability: 'Reorder layers without editing callers',
                  },
                },
                {
                  label: 'Hidden cost: O(n^2)',
                  summary: 'Every new transformer needs forwarding instances for every existing MTL class.',
                  status: 'fault',
                  state: {
                    signature: 'n transformers x n classes = n^2 instances',
                    mtl_sig: 'Runtime dictionary passing + closure allocs',
                    testability: 'Stack traces grow harder to optimize',
                  },
                },
              ]}
            />
          ),
          notes: (
            <p>
              With raw transformers, inserting a new logging layer shifts every <code>lift</code> to{' '}
              <code>lift . lift</code>. MTL fixes that by defining one typeclass per capability, so business logic
              only asks for <code>MonadReader</code> or <code>MonadError</code>. The catch: maintaining{' '}
              <code>n</code> transformers across <code>n</code> classes yields{' '}
              <MathFormula tex="O(n^2)" /> boilerplate instances and noticeable heap allocation when layers are deep.
            </p>
          ),
        },
        {
          id: 's-6-2-1-check',
          title: 'Quick Check: Transactional State on Failure',
          subtitle: 'Pick the transformer stack order that rolls back partial state on error.',
          visual: (
            <CheckQuestion
              prompt="You want a stateful computation where throwing an error via throwError atomically discards any state updates made so far. Which stack shape guarantees rollback?"
              options={[
                { id: 'a', label: 'ExceptT Err (State S) A', detail: 'Unwraps to S -> (Either Err A, S).' },
                { id: 'b', label: 'ReaderT Env (State S) A', detail: 'Has no error channel at all.' },
                { id: 'c', label: 'StateT S (Writer W) A', detail: 'Appends logs without failing.' },
                { id: 'd', label: 'StateT S (Either Err) A', detail: 'Unwraps to S -> Either Err (A, S).' },
              ]}
              correctId="d"
              explanation="In StateT S (Either Err) A, Either is on the outside of the (A, S) tuple. A Left short-circuits the whole tuple, discarding the intermediate state S'."
            />
          ),
          notes: (
            <p>
              A handy memory trick: always expand the transformer stack from the <strong>inside out</strong> into plain
              functions and tuples. You will never guess wrong about rollback vs. persistence again.
            </p>
          ),
        },
      ],
    },
    {
      id: 'sec-6-2-2-tagless-sota',
      number: '6.2.2',
      title: 'Tagless Final, Free Monads & 2024–2026 Effect Designs',
      depth: 'sota',
      summary:
        'Encode business logic against abstract effect algebras (Tagless Final), compare allocations across Free Monads, MTL, and ReaderT IO, and learn Staff-level production triage rules.',
      terms: ['Tagless Final', 'Free Monad', 'ReaderT IO', 'effectful', 'Bluefin'],
      slides: [
        {
          id: 's-6-2-2-tagless',
          title: 'Tagless Final: Effects as Polymorphic Interfaces',
          subtitle: 'Write domain logic against a trait/typeclass algebra F[_], then swap production IO or pure test interpreters.',
          visual: (
            <CodeWalkthrough
              title="Tagless Final Algebra + Dual Interpreters"
              filename="user_repo.rs"
              language="rust"
              code={`trait UserRepo<F> {
    fn find_name(&self, id: u64) -> F; // e.g. IO<Option<String>> or Id<Option<String>>
}

// Business logic depends ONLY on the algebra, not on IO or a DB driver:
fn greet<R: UserRepo<Option<String>>>(repo: &R, id: u64) -> String {
    match repo.find_name(id) {
        Some(name) => format!("Hello, {}", name),
        None => "Hello, guest".to_string(),
    }
}

// Production wires PostgresUserRepo; unit tests wire InMemoryUserRepo.`}
              steps={[
                {
                  title: 'Define the domain algebra',
                  lines: [1, 3],
                  explanation: 'The interface describes WHAT operations exist without committing to a runtime or transformer stack.',
                },
                {
                  title: 'Keep domain logic polymorphic',
                  lines: [6, 11],
                  explanation: 'Zero lift calls, zero concrete Either/StateT leakage, and trivial in-memory unit tests.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Tagless Final is essentially <strong>dependency injection with typeclass/trait polymorphism</strong>.
              Unlike <strong>Free Monads</strong> — which allocate an AST node on the heap for every single bind step —
              Tagless Final compiles straight to direct dictionary/vtable calls into the target effect runtime (like{' '}
              <code>Cats Effect IO</code>, <code>ZIO</code>, or Haskell <code>IO</code>).
            </p>
          ),
        },
        {
          id: 's-6-2-2-perf',
          title: 'Allocation & Dispatch Trade-Offs Across Effect Encodings',
          subtitle: 'Illustrative relative per-bind overhead (lower is better) measured on typical service pipelines.',
          visual: (
            <MetricChart
              title="Relative Per-Bind Overhead by Effect Encoding (lower = faster)"
              defaultScale="linear"
              items={[
                { label: 'ReaderT Env IO (flat)', sublabel: '1 closure layer, GHC/JVM friendly', value: 12, displayValue: '~1x baseline', tone: 'ok' },
                { label: 'Tagless Final (specialized)', sublabel: 'Direct dispatch into IO', value: 16, displayValue: '~1.3x', tone: 'accent' },
                { label: 'effectful / Bluefin (delimited)', sublabel: '2024–2026 static/scoped handles', value: 18, displayValue: '~1.5x', tone: 'teal' },
                { label: 'MTL Stack (4–5 layers)', sublabel: 'Nested closures + StateT tuples', value: 52, displayValue: '~4.3x', tone: 'warn' },
                { label: 'Naive Free Monad', sublabel: 'Heap AST node per bind + interpret', value: 110, displayValue: '~9x', tone: 'danger' },
              ]}
              footnote="Conceptual relative comparison (not a universal benchmark): compiler specialization and inlining can narrow Tagless Final and ReaderT IO gaps to near zero."
            />
          ),
          notes: (
            <p>
              In 2024–2026 production codebases, deep <code>ExceptT/StateT/WriterT</code> stacks over <code>IO</code>{' '}
              have largely fallen out of favor. Teams strongly prefer <strong><code>ReaderT Env IO</code></strong>{' '}
              (Haskell), <strong>scoped effect libraries</strong> like <code>effectful</code> / <code>Bluefin</code>,
              or dedicated effect runtimes like <strong>ZIO</strong>, <strong>Cats Effect</strong>, and{' '}
              <strong>Effect-TS</strong> (covered in Chapter 8).
            </p>
          ),
        },
        {
          id: 's-6-2-2-triage',
          title: 'Staff Production Triage: Transformer Traps in Real Services',
          subtitle: 'Three subtle bugs that routinely show up in code reviews and latency postmortems.',
          visual: (
            <div style={{ display: 'grid', gap: 10 }}>
              <Callout kind="production" title="Avoid StateT Over IO for Concurrency">
                <code>StateT s IO</code> silently drops updates across concurrent threads/fibers because it passes
                immutable copies of <code>s</code>! Store shared mutable state in an atomic ref (<code>IORef</code>,{' '}
                <code>TVar</code>, <code>Ref</code>) inside <code>ReaderT Env IO</code> instead.
              </Callout>
              <Callout kind="pitfall" title="WriterT Space Leaks">
                Classic lazy <code>WriterT [Log]</code> builds giant unevaluated list thunks in memory until the request
                finishes — causing GC spikes and OOMs. Use a strict writer or an explicit logger handle passed in{' '}
                <code>ReaderT</code>.
              </Callout>
              <Callout kind="research" title="2024–2026 SOTA: Algebraic Effects & Handle Patterns">
                Modern effect systems (Haskell <code>Bluefin</code>, OCaml 5 handlers, <code>Effect-TS</code>{' '}
                <code>Context</code>) combine ReaderT-style performance with MTL-style modularity and zero{' '}
                <MathFormula tex="O(n^2)" /> instance boilerplate.
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Notice how the classic <code>ReaderT</code> + atomic <code>Ref</code> pattern solves all three problems:
              no lost concurrent updates, no lazy <code>WriterT</code> leaks, and flat single-layer performance even on
              hot request paths.
            </p>
          ),
        },
        {
          id: 's-6-2-2-check',
          title: 'Quick Check: Concurrent State Safety',
          subtitle: 'Choose the safe way to share mutable state across concurrent fibers.',
          visual: (
            <CheckQuestion
              prompt="Two concurrent fibers run an action written in StateT RequestStats IO a. What goes wrong when both increment a counter?"
              options={[
                { id: 'a', label: 'The program fails to compile', detail: 'StateT actually compiles cleanly over IO.' },
                { id: 'b', label: 'Lost updates because each fiber gets its own copy of RequestStats', detail: 'StateT threads pure snapshots, not shared atomic cells.' },
                { id: 'c', label: 'Deadlock on the implicit mutex', detail: 'StateT has no mutex at all.' },
                { id: 'd', label: 'Both updates are automatically merged by monoid append', detail: 'That requires Writer, not StateT.' },
              ]}
              correctId="b"
              explanation="StateT s IO passes immutable snapshots of s through pure tuples. Forking two fibers forks two independent state copies, so increments overwrite or vanish. Use an atomic Ref/IORef/TVar inside ReaderT Env IO."
            />
          ),
          notes: (
            <p>
              Whenever a service spawns concurrent tasks, verify that no shared state lives inside <code>StateT</code>.
              In Chapter 8 we will explore full fiber-safe runtimes and structured resource cleanup.
            </p>
          ),
        },
      ],
    },
  ],
};
