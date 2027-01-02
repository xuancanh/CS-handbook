import type { Topic } from '@/types/content';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
  StateTrace,
} from '@/primitives';

function IoConstructionVsExecutionSvg() {
  return (
    <svg
      viewBox="0 0 800 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Separation between pure IO program description built as an immutable data graph and the effect runtime fiber scheduler executing it at the edge of the world"
    >
      {/* Left: Pure Construction */}
      <rect x="20" y="20" width="335" height="162" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="187" y="46" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ok)">
        1. Pure Description (Your Code)
      </text>
      <rect x="52" y="64" width="120" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.2" />
      <text x="112" y="90" textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--text)">
        FlatMap(Read)
      </text>
      <line x1="172" y1="86" x2="205" y2="86" stroke="var(--ok)" strokeWidth="1.5" />
      <rect x="205" y="64" width="120" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.2" />
      <text x="265" y="90" textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Write(res)
      </text>
      <text x="187" y="138" textAnchor="middle" fontSize="11.5" fill="var(--text-secondary)">
        Referentially transparent DAG on heap
      </text>
      <text x="187" y="158" textAnchor="middle" fontSize="11" fill="var(--ok)">
        0 syscalls fired yet — safe to retry/race!
      </text>

      {/* Boundary arrow */}
      <line x1="355" y1="101" x2="432" y2="101" stroke="var(--accent)" strokeWidth="2.5" />
      <polygon points="432,95 446,101 432,107" fill="var(--accent)" />
      <text x="398" y="88" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        unsafeRun()
      </text>

      {/* Right: Runtime Interpretation */}
      <rect x="448" y="20" width="332" height="162" rx="10" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="614" y="46" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--purple)">
        2. Effect Runtime (Edge of World)
      </text>
      <rect x="478" y="64" width="272" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.2" />
      <text x="614" y="90" textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--purple)">
        Work-stealing Fiber Loop (trampoline)
      </text>
      <text x="614" y="138" textAnchor="middle" fontSize="11.5" fill="var(--text-secondary)">
        Handles async I/O, retries, cancellation
      </text>
      <text x="614" y="158" textAnchor="middle" fontSize="11" fill="var(--purple)">
        Runs Bracket finalizers even on abort
      </text>
    </svg>
  );
}

export const ioAndModernRuntimesTopic: Topic = {
  id: 'io-and-modern-runtimes',
  number: '8.1',
  title: 'Pure IO Descriptions & 2024–2026 Effect Runtimes',
  summary:
    'Why eager Futures and Promises break referential transparency, how lazy IO descriptions separate building a program from running it, and a practical comparison of ZIO 2, Cats Effect 3, Effect-TS, and OCaml 5.',
  status: 'ready',
  sections: [
    {
      id: 'sec-8-1-1-pure-io',
      number: '8.1.1',
      title: 'From Impure Side Effects to Pure IO Descriptions',
      depth: 'concept',
      summary:
        'See why eager Promises cannot be safely reused or retried, define description vs. execution, fiber, and trampoline in plain English, and visualize the runtime boundary.',
      terms: ['IO monad', 'referential transparency', 'effect description', 'fiber', 'trampoline'],
      slides: [
        {
          id: 's-8-1-1-motivation',
          title: 'The Eager Future Bug & Plain-English Vocabulary Primer',
          subtitle: 'If creating a task immediately starts running it, you can no longer substitute variables freely.',
          fragments: 2,
          takeaway: 'An IO value is not a running job — it is a reusable blueprint handed to an interpreter once at main().',
          visual: (
            <div style={{ display: 'grid', gap: 12 }}>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Why Eager Promise/Future Breaks Refactoring</div>
                  <p style={{ margin: 0, fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Compare <code>const p = httpPost(); return [p, p];</code> against{' '}
                    <code>return [httpPost(), httpPost()];</code>. With eager JavaScript <code>Promise</code> or Scala{' '}
                    <code>Future</code>, the first sends <strong>1 request</strong> and the second sends{' '}
                    <strong>2 requests</strong>! Substituting a variable changed behavior — breaking referential
                    transparency and making combinators like <code>retry(3, p)</code> impossible.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Pure Blueprints</div>
                    <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, lineHeight: 1.6 }}>
                      <li><strong><code>IO&lt;A&gt;</code>:</strong> an immutable value describing how to compute an <code>A</code> (possibly with I/O).</li>
                      <li><strong>Trampoline:</strong> a heap-allocated loop executing <code>flatMap</code> steps with constant stack space (no StackOverflow).</li>
                    </ul>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Lightweight Execution</div>
                    <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, lineHeight: 1.6 }}>
                      <li><strong>Fiber:</strong> a user-space virtual thread scheduled cooperatively by the effect runtime (~a few hundred bytes–KB).</li>
                      <li><strong>Interpreter / Runtime:</strong> runs the blueprint at the edge of the app (<code>main</code>).</li>
                    </ul>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              With a pure <code>IO</code> description, <code>const req = httpPost(); return sequence([req, req]);</code>{' '}
              and <code>return sequence([httpPost(), httpPost()]);</code> behave identically — both execute the HTTP
              POST twice! You can freely pass <code>req</code> to <code>retry</code>, <code>timeout</code>, or{' '}
              <code>race</code> because nothing ran until the runtime interpreted it.
            </p>
          ),
        },
        {
          id: 's-8-1-1-diagram',
          title: 'Two Distinct Worlds: Program Construction vs. Runtime Execution',
          subtitle: 'Building the IO graph is pure; executing it happens once in the fiber scheduler.',
          visual: <IoConstructionVsExecutionSvg />,
          notes: (
            <p>
              Think of SQL query builders or React Virtual DOM: you build a plain data structure describing{' '}
              <em>what</em> should happen, and a specialized engine decides <em>how</em> to execute it safely,
              cancelably, and without blowing the call stack.
            </p>
          ),
        },
        {
          id: 's-8-1-1-check',
          title: 'Quick Check: Eager Future vs. Lazy IO',
          subtitle: 'Test your intuition on referential transparency.',
          visual: (
            <CheckQuestion
              prompt="You write `const op = IO.println('hi'); program = op.andThen(op);`. How many times is 'hi' printed when the runtime runs `program`?"
              options={[
                { id: 'a', label: 'Twice — IO is a reusable description executed each time it is sequenced', detail: 'Same as writing IO.println("hi").andThen(IO.println("hi")).' },
                { id: 'b', label: 'Once — the result is memoized like a Promise', detail: 'Caching requires an explicit operator like .memoize.' },
                { id: 'c', label: 'Zero times — pure IO discards duplicate steps', detail: 'Effects are ordered, never deduplicated silently.' },
                { id: 'd', label: 'Compile error — IO values are linear/move-only', detail: 'Standard IO is freely reusable.' },
              ]}
              correctId="a"
              explanation="Because IO describes a computation rather than running and caching it, sequencing the same IO value twice executes the effect twice — preserving referential transparency."
            />
          ),
          notes: (
            <p>
              If you genuinely want to run an effect once and share its result, effect runtimes provide an explicit
              <code>memoize</code> / <code>cached</code> combinator — making caching visible in the code instead of
              accidental!
            </p>
          ),
        },
      ],
    },
    {
      id: 'sec-8-1-2-sota-runtimes',
      number: '8.1.2',
      title: 'The 2024–2026 Effect Runtime Landscape',
      depth: 'sota',
      summary:
        'Compare ZIO 2, Cats Effect 3, Effect-TS, and OCaml 5 side-by-side on typed error channels, dependency injection, fiber footprint, and native delimited continuations.',
      terms: ['ZIO 2', 'Cats Effect 3', 'Effect-TS', 'OCaml 5', 'algebraic effects'],
      slides: [
        {
          id: 's-8-1-2-landscape',
          title: 'Four Modern Production Effect Runtimes Compared',
          subtitle: 'Every major ecosystem now ships a fiber-based structured-concurrency effect system.',
          visual: (
            <StateTrace
              title="2024–2026 Effect Runtimes Matrix"
              columns={['Runtime', 'Core Type / Mechanism', 'Standout Strength']}
              steps={[
                {
                  label: 'ZIO 2 (Scala / JVM)',
                  summary: 'Built-in typed error E and environment R right inside ZIO[-R, +E, +A].',
                  status: 'ok',
                  state: {
                    type: 'ZIO<R, E, A>',
                    errors: 'Typed E + untyped defects',
                    di: 'ZLayer compile-time dependency graph',
                  },
                },
                {
                  label: 'Cats Effect 3 (Scala / JVM)',
                  summary: 'Minimalist IO[A] + Typelevel typeclasses (Async, Concurrent, Temporal).',
                  status: 'ok',
                  state: {
                    type: 'IO[A]',
                    errors: 'Throwable (pair with EitherT if needed)',
                    di: 'Constructor / Tagless Final',
                  },
                },
                {
                  label: 'Effect-TS (TypeScript)',
                  summary: 'Brings ZIO-inspired typed errors, Context, Scope, and fibers to JS/TS.',
                  status: 'ok',
                  state: {
                    type: 'Effect<A, E, R>',
                    errors: 'Union-typed E (never = infallible)',
                    di: 'Layer / Context.Tag services',
                  },
                },
                {
                  label: 'OCaml 5 (Native)',
                  summary: 'Direct-style algebraic effect handlers backed by one-shot delimited continuations.',
                  status: 'normal',
                  state: {
                    type: 'Direct style (no monadic bind!)',
                    errors: 'Exceptions + Effect.perform',
                    di: 'Handlers enclose sub-computations',
                  },
                },
              ]}
            />
          ),
          notes: (
            <p>
              Notice the biggest 2024–2026 trend: <strong>direct-style algebraic effects</strong> (OCaml 5, Koka,
              experimental Scala Ox / Loom) eliminate monadic heap allocations and colored functions, while{' '}
              <strong>Effect-TS</strong> brought typed effect runtimes to mainstream web/backend TypeScript teams.
            </p>
          ),
        },
        {
          id: 's-8-1-2-code',
          title: 'Typed Effect Channels: Reading Effect<Success, Error, Env>',
          subtitle: 'One signature tells reviewers what a function returns, how it can fail, and which services it needs.',
          visual: (
            <CodeWalkthrough
              title="ZIO / Effect-TS Style Program Signature"
              filename="billing.py"
              language="python"
              code={`# Effect[A, E, R] == Reader[R, IO[Either[E, A]]]
# A = returned value, E = expected typed error, R = required services

def charge_invoice(inv_id: str):
    # Requires: DbPool & StripeClient  (R)
    # May fail with: NotFound | CardDeclined  (E)
    # Succeeds with: Receipt  (A)
    return (
        fetch_invoice(inv_id)
        .flat_map(lambda inv: stripe_charge(inv.total))
        .retry(exponential_backoff(limit=3))
        .timeout(seconds=5)
    )`}
              steps={[
                {
                  title: 'Three orthogonal channels',
                  lines: [1, 2],
                  explanation: 'Replaces tangled ReaderT R (ExceptT E IO) A stacks with a single flat runtime representation.',
                },
                {
                  title: 'Superpower combinators work on any Effect',
                  lines: [9, 12],
                  explanation: 'retry() and timeout() compose cleanly because nothing executes until main() runs the blueprint.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              When a caller handles <code>CardDeclined</code> with <code>catchTag</code>, TypeScript&apos;s union
              narrowing shrinks the error channel from <code>NotFound | CardDeclined</code> to just{' '}
              <code>NotFound</code> automatically!
            </p>
          ),
        },
        {
          id: 's-8-1-2-metrics',
          title: 'Memory Footprint: OS Threads vs. Virtual Threads vs. Effect Fibers',
          subtitle: 'Why a single JVM or Node process can juggle 500,000 concurrent fibers safely.',
          visual: (
            <MetricChart
              title="Approximate Initial Memory per Concurrent Execution Unit (lower = denser)"
              defaultScale="log"
              items={[
                { label: 'Effect Fiber (ZIO / Cats Effect 3)', sublabel: 'Heap-allocated continuation frames', value: 0.4, displayValue: '~300–500 B', tone: 'ok' },
                { label: 'Go Goroutine', sublabel: 'Growable contiguous stack', value: 2, displayValue: '~2 KB', tone: 'teal' },
                { label: 'JVM Virtual Thread (Project Loom)', sublabel: 'Continuations on carrier threads', value: 4, displayValue: '~1–8 KB', tone: 'accent' },
                { label: 'OS Kernel Thread (pthread)', sublabel: 'Virtual stack + kernel struct', value: 1024, displayValue: '~1–8 MB reserved', tone: 'danger' },
              ]}
              footnote="Order-of-magnitude illustrations; actual live footprint depends on call depth and captured closures."
            />
          ),
          notes: (
            <p>
              Fibers are cheap enough that you can spawn one per incoming RPC request, timer, or stream stage without
              thinking about thread-pool starvation — as long as blocking syscalls are explicitly shifted onto a
              blocking pool!
            </p>
          ),
        },
        {
          id: 's-8-1-2-check',
          title: 'Quick Check: What Sets OCaml 5 Apart',
          subtitle: 'Identify the key runtime innovation in OCaml 5 effect handlers.',
          visual: (
            <CheckQuestion
              prompt="How does OCaml 5 handle effects differently from monadic libraries like Cats Effect or ZIO?"
              options={[
                { id: 'a', label: 'It runs every effect on a dedicated OS kernel thread', detail: 'No, it uses lightweight fibers in user space.' },
                { id: 'b', label: 'It forbids side effects entirely like pure Haskell', detail: 'OCaml remains a pragmatic impure ML language.' },
                { id: 'c', label: 'It provides native direct-style algebraic effect handlers via one-shot delimited continuations', detail: 'No monadic flatMap wrapper is required!' },
                { id: 'd', label: 'It compiles effects down to JavaScript Promises', detail: 'OCaml 5 compiles to native machine code.' },
              ]}
              correctId="c"
              explanation="OCaml 5 added native runtime support for one-shot delimited continuations, letting libraries implement async schedulers, generators, and green threads in direct style without colored monadic functions."
            />
          ),
          notes: (
            <p>
              Direct-style handlers avoid the &quot;function coloring&quot; problem, though typed monadic runtimes like
              ZIO and Effect-TS still shine when you want typed error/dependency tracking enforced by the compiler.
            </p>
          ),
        },
      ],
    },
  ],
};
