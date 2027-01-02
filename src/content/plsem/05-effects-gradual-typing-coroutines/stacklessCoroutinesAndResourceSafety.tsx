import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { EffectsAndGradualTypingLab } from './labs/EffectsAndGradualTypingLab';

function StacklessVsStackfulSvg() {
  return (
    <svg
      viewBox="0 0 820 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Stackless Finite-State Machine coroutines in Rust versus Stackful coroutines in Go and Java Project Loom"
    >
      {/* Left: Stackless FSM */}
      <rect
        x="12"
        y="10"
        width="388"
        height="212"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--ok)"
        strokeWidth="1.6"
      />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        A. Stackless Finite-State Machine (FSM): Rust / C++20
      </text>
      <text x="28" y="48" fontSize="9.4" fill="var(--text-muted)">
        Compiler lowers each .await into an enum variant; runs on OS stack
      </text>

      <rect x="28" y="62" width="356" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="40" y="80" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        enum TaskFsm &#123; Start(Args), WaitA(Buf, FutA), Done &#125;
      </text>
      <text x="40" y="96" fontSize="9" fill="var(--text-secondary)">
        Exact sizeof = max variant size (~64–256 B); zero per-task stack!
      </text>
      <text x="40" y="110" fontSize="8.8" fill="var(--text-muted)">
        Only variables live across .await are stored inside the struct
      </text>

      <rect x="28" y="128" width="356" height="38" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="206" y="145" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--text)">
        Calls C Foreign Function Interface (FFI) Directly on OS Stack
      </text>
      <text x="206" y="159" textAnchor="middle" fontSize="8.7" fill="var(--text-muted)">
        Trade-off: Colored `async` signatures; cannot yield inside C callbacks
      </text>

      <rect x="28" y="174" width="356" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="206" y="191" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--accent)">
        Best at 10^6 Tasks &amp; Embedded / No-Alloc Kernel Targets
      </text>
      <text x="206" y="204" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        Requires Pin&lt;&amp;mut T&gt; when local references cross .await yield points
      </text>

      {/* Right: Stackful Coroutines */}
      <rect
        x="420"
        y="10"
        width="388"
        height="212"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--purple)"
        strokeWidth="1.6"
      />
      <text x="436" y="32" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        B. Stackful Coroutines: Go Goroutines &amp; JVM Loom
      </text>
      <text x="436" y="48" fontSize="9.4" fill="var(--text-muted)">
        Each task owns a movable user-space call stack (2 KiB+ or heap chunk)
      </text>

      <rect x="436" y="62" width="356" height="58" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="448" y="80" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        G &#123; stack: [2 KiB..1 GiB], sched: &#123;SP, PC, BP&#125; &#125;
      </text>
      <text x="448" y="96" fontSize="9" fill="var(--text-secondary)">
        Park/resume swaps stack/instruction registers; runtime copies stack on grow
      </text>
      <text x="448" y="110" fontSize="8.8" fill="var(--text-muted)">
        Java Virtual Machine (JVM) Loom freezes frames into heap StackChunks
      </text>

      <rect x="436" y="128" width="356" height="38" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="614" y="145" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--warn)">
        FFI (cgo / Java Native Interface) Must Switch to 8 MiB OS Stack
      </text>
      <text x="614" y="159" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        Small 2 KiB stack overflows in C code + runtime cannot relocate C pointers
      </text>

      <rect x="436" y="174" width="356" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="614" y="191" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--ok)">
        Zero Function Coloring: Yield From Arbitrary Call Depth
      </text>
      <text x="614" y="204" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        Existing synchronous stdlib libraries work seamlessly inside virtual threads
      </text>
    </svg>
  );
}

function StructuredConcurrencySvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of unstructured fire-and-forget spawning leaking orphaned tasks versus Structured Concurrency nurseries bounding task lifetimes to lexical scopes"
    >
      {/* Left: Unstructured */}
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
        A. Unstructured Spawn (go func / tokio::spawn)
      </text>
      <text x="28" y="48" fontSize="9.4" fill="var(--text-muted)">
        &quot;Concurrency’s Go-To Statement&quot;: child task outlives parent scope
      </text>

      <rect x="28" y="62" width="356" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="40" y="80" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        fn handle_req() &#123; spawn(bg_job); return; &#125;
      </text>
      <text x="40" y="96" fontSize="8.9" fill="var(--text-secondary)">
        Parent returns at `&#125;` while `bg_job` still holds socket / lock!
      </text>

      <rect x="28" y="114" width="356" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="40" y="132" fontSize="9.4" fontWeight="700" fill="var(--danger)">
        3 Failure Modes: Orphan Leaks, Lost Errors, Broken Backpressure
      </text>
      <text x="40" y="148" fontSize="8.8" fill="var(--text-secondary)">
        Cannot use borrowed `&amp;T` stack refs (`spawn` demands `'static`)
      </text>

      <rect x="28" y="166" width="356" height="38" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="206" y="183" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        Manual Cancellation Plumbing (context.Context / CancelToken)
      </text>
      <text x="206" y="197" textAnchor="middle" fontSize="8.7" fill="var(--text-muted)">
        Forgetting 1 cancel check leaks goroutines indefinitely in production
      </text>

      {/* Right: Structured Concurrency */}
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
        B. Structured Concurrency (Nursery / TaskGroup / Scope)
      </text>
      <text x="436" y="48" fontSize="9.4" fill="var(--text-muted)">
        Control-Flow Graph (CFG) joins all child tasks before scope exit
      </text>

      <rect x="436" y="62" width="356" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="448" y="80" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        async with TaskGroup() as tg: tg.create_task(sub)
      </text>
      <text x="448" y="96" fontSize="8.9" fill="var(--text-secondary)">
        Scope exit implicitly awaits, joins, and propagates exceptions upward
      </text>

      <rect x="436" y="114" width="356" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="448" y="132" fontSize="9.4" fontWeight="700" fill="var(--accent)">
        Fail-Fast Sibling Cancellation + Safe Stack Borrowing
      </text>
      <text x="448" y="148" fontSize="8.8" fill="var(--text-secondary)">
        If Task A errors, nursery cancels Task B before closing `&#125;`
      </text>

      <rect x="436" y="166" width="356" height="38" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="614" y="183" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--text)">
        Python 3.11 TaskGroup · Kotlin CoroutineScope · Java JEP 505
      </text>
      <text x="614" y="197" textAnchor="middle" fontSize="8.7" fill="var(--text-muted)">
        Enables scoped non-`'static` borrows (`std::thread::scope`) cleanly
      </text>
    </svg>
  );
}

export const stacklessCoroutinesAndResourceSafetyTopic: Topic = {
  id: 'stackless-coroutines-resource-safety',
  number: '8.2',
  title: 'Stackless State Machines, Stackful Coroutines & Linear Resource Safety',
  summary:
    'Desugaring async/await into Rust pinned Finite-State Machines vs. Go goroutines and Java Project Loom virtual threads, scaling to 10^6 concurrent tasks (RAM and Foreign Function Interface stack-switching costs), Structured Concurrency nurseries, and Rust Affine AsyncDrop / cancellation-safety escape hatches.',
  status: 'ready',
  sections: [
    {
      id: 'stackless-vs-stackful-coroutines',
      number: '8.2.1',
      title: 'Stackless State Machines vs. Stackful Coroutines',
      depth: 'mechanism',
      summary:
        'How compilers transform async/await into flat pinned state machines (Rust, C++20) versus user-space relocatable stacks (Go, Project Loom), why Pin<&mut T> prevents self-referential corruption, and quantitative RAM/FFI trade-offs at 10^6 concurrent tasks.',
      prerequisites: [
        'Chapter 7 (Rust Affine Ownership, Pin/Borrow Checker)',
        'Basic call stack registers (Stack Pointer SP, Base Pointer BP)',
      ],
      terms: [
        'Stackless Coroutine',
        'Stackful Coroutine',
        'Pin<&mut T>',
        'Self-Referential Struct',
        'Foreign Function Interface (FFI)',
      ],
      slides: [
        {
          id: 'stackless-vs-stackful-architecture',
          title: 'Stackless State Machines vs. Stackful Coroutines',
          subtitle:
            'Comparing compiler-generated Finite-State Machines (FSM) on the Operating System (OS) stack against user-space virtual thread stacks',
          tag: 'Mechanism · Coroutine Architectures',
          fragments: 2,
          takeaway:
            'Stackless coroutines compile yield points into compact flat enums sharing the OS worker stack (minimum RAM, zero FFI switch), while stackful coroutines allocate per-task virtual stacks to suspend from arbitrary call depths without function coloring.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <StacklessVsStackfulSvg />

              <Fragment index={1}>
                <Callout kind="invariant" title="Asymmetric Yield Depth: The Core Architectural Split">
                  A <strong>stackful</strong> coroutine (Go goroutine, Java Project Loom virtual thread) can suspend
                  deep inside a 10-frame helper chain without annotating intermediate frames—because saving the stack
                  pointer preserves all 10 frames automatically. A <strong>stackless</strong> coroutine (Rust{' '}
                  <code>async</code>, C++20 <code>co_await</code>) can only suspend at explicit <code>.await</code>{' '}
                  points in its own body, forcing every caller frame to become a nested state machine variant.
                </Callout>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="production" title="Project Loom (Java 21+) vs. Go Stack Growth">
                  Go starts each goroutine with a contiguous <code>2 KiB</code> stack and <strong>copies</strong> the
                  entire stack to a 2× larger buffer on overflow (rewriting internal stack pointers). Java{' '}
                  <strong>Project Loom</strong> virtual threads instead store suspended call frames in variable-sized
                  heap <code>StackChunk</code> objects managed by the Garbage Collector (GC), matching frame footprint
                  closely to active depth.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how Topic 1 (Colored Functions) and Topic 2 (Stackless vs. Stackful) intersect directly:
                stackless <code>async/await</code> trades <strong>viral function coloring</strong> for{' '}
                <strong>static memory layout &amp; zero heap stack allocation</strong>. Stackful runtimes eliminate
                coloring at the cost of runtime stack-management machinery and Foreign Function Interface (FFI)
                impedance mismatch.
              </p>
            </>
          ),
          terms: ['Stackless Coroutine', 'Stackful Coroutine'],
        },
        {
          id: 'rust-async-pin-desugaring',
          title: 'Inside Rust async fn: Pin<&mut T>, Self-Referential Structs & Poll',
          subtitle:
            'Why local borrows held across an .await turn generated state machines into self-referential !Unpin structs',
          tag: 'Internals · Rust Future Desugaring',
          fragments: 1,
          takeaway:
            'When a Rust async fn borrows a local variable across an .await, the desugared Finite-State Machine enum holds an internal pointer into its own struct fields; Pin<&mut F> guarantees its memory address never moves after the first poll.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="How rustc Desugars async fn Into a Pinned Finite-State Machine"
                filename="async_pin_fsm.rs"
                language="rust"
                code={`// User code: local array borrowed across .await!
async fn read_header(sock: &Socket) -> u8 {
    let buf = [0u8; 64];         // Lives on enum frame!
    sock.read(&mut buf).await;   // Yield point: &mut buf held!
    buf[0]
}

// Compiler-generated state machine (conceptual):
enum ReadHeaderFsm<'a> {
    Start { sock: &'a Socket },
    WaitRead {
        buf: [u8; 64],
        // SELF-REFERENTIAL! Points into Self::WaitRead.buf above!
        fut: ReadFuture<'self_addr>,
    },
    Done,
}`}
                steps={[
                  {
                    title: 'Local Variable Lives Inside the State Machine',
                    lines: [2, 3],
                    tag: 'inline frame',
                    explanation:
                      'Because `buf` is used on line 5 after `.await`, `buf` cannot live on the temporary worker OS thread stack—it becomes a field inside `ReadHeaderFsm::WaitRead`.',
                  },
                  {
                    title: 'Borrow Across .await Creates Self-Reference',
                    lines: [4, 11, 12, 13, 14],
                    tag: '!Unpin',
                    explanation:
                      'The child future `ReadFuture` holds `&mut buf`—a pointer pointing right back into `ReadHeaderFsm` itself! If caller code executed `std::mem::swap(&mut fsm1, &mut fsm2)`, the raw address of `buf` would change and `fut` would dangle!',
                  },
                  {
                    title: 'Pin<&mut F> Locks the Memory Address',
                    lines: [9, 10, 14],
                    tag: 'Pin invariant',
                    explanation:
                      '`Future::poll(self: Pin<&mut Self>, cx: &mut Context)` requires a pinned mutable reference. For `!Unpin` types, safe Rust statically forbids extracting `&mut Self` from `Pin<&mut Self>`, preventing moves (`mem::swap` / `Vec` realloc) until `Drop` completes.',
                  },
                ]}
              />

              <Fragment index={1}>
                <Callout kind="invariant" title="Unpin vs. !Unpin: Zero-Cost for Normal Types">
                  Ordinary Rust types (<code>i32</code>, <code>String</code>, <code>Vec&lt;T&gt;</code>) implement the
                  auto-trait <code>Unpin</code>, meaning pinning imposes <strong>zero restriction</strong>—you can
                  still move them freely. Only self-referential compiler generators (<code>async fn</code> bodies
                  holding borrows across <code>.await</code>) opt out via <code>PhantomPinned</code> (
                  <code>!Unpin</code>), requiring <code>Box::pin</code> (heap) or <code>tokio::pin!</code> (stack)
                  before polling.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly this connects Chapter 7 (Ownership &amp; Moves) to Chapter 8 (Async Coroutines): in
                C++, moving a non-trivial object runs a custom move constructor, whereas in Rust every move is a bitwise{' '}
                <code>memcpy</code>! That bitwise-move assumption forced Rust to introduce <code>Pin&lt;P&gt;</code> so
                self-referential async state machines remain sound without losing fast bitwise moves everywhere else.
              </p>
            </>
          ),
          terms: ['Pin<&mut T>', 'Self-Referential Struct', 'Future::poll'],
          references: [
            {
              label: 'Pin API (RFC 2349) & Rust Async Book',
              authors: 'Boats (Without Boats) & Rust Async Working Group',
              venue: 'Rust Language RFC 2349 / std::pin',
              year: 2018,
            },
          ],
        },
        {
          id: 'million-tasks-ram-and-ffi',
          title: 'Scaling to 10⁶ Concurrent Tasks: RAM & FFI Stack-Switching Cost',
          subtitle:
            'Quantitative Random-Access Memory (RAM) footprint and Foreign Function Interface (FFI) penalties across OS threads, Go, Java Loom, and Rust',
          tag: 'Trade-Off · 10^6 Tasks & FFI',
          fragments: 2,
          takeaway:
            'At 10^6 suspended tasks, Rust stackless state machines consume ~190 MiB of RAM vs. ~2.3 GiB for 2 KiB Go goroutines, and Rust runs synchronous C FFI directly on the worker OS stack without Go’s g0 stack-switch tax.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Estimated Memory Footprint for 1,000,000 Suspended Tasks (Idle I/O Connections)"
                defaultScale="log"
                items={[
                  {
                    label: 'Rust Stackless async (Tokio)',
                    sublabel: '~128 B Finite-State Machine (FSM) + header (~192 B/task)',
                    value: 192,
                    displayValue: '~192 MiB',
                    tone: 'ok',
                  },
                  {
                    label: 'Java Virtual Threads (Project Loom)',
                    sublabel: 'Shallow parked StackChunk + Continuation (~0.8 KiB/task)',
                    value: 800,
                    displayValue: '~800 MiB',
                    tone: 'accent',
                  },
                  {
                    label: 'Go Goroutines (2 KiB min stack)',
                    sublabel: '2,048 B initial stack + runtime g struct (~2.3 KiB/task)',
                    value: 2300,
                    displayValue: '~2.3 GiB',
                    tone: 'purple',
                  },
                  {
                    label: 'OS Kernel Threads (Linux pthread)',
                    sublabel: 'Operating System (OS) stack pages + task_struct (~64 KiB+/task)',
                    value: 64000,
                    displayValue: '~64+ GiB',
                    tone: 'danger',
                  },
                ]}
                footnote="Illustrative baseline footprints for shallow parked network tasks; deeper call stacks increase Go/Loom stack memory and nested Rust `.await` enum sizes proportionally."
              />

              <Fragment index={1}>
                <Callout kind="pitfall" title="The FFI Stack-Switching Trap (cgo / JNI vs. Executor Starvation)">
                  In <strong>Go</strong>, a <code>2 KiB</code> goroutine stack cannot safely execute arbitrary C code
                  (C assumes megabytes of stack and knows nothing about Go stack growth or GC stack maps). Every{' '}
                  <code>cgo</code> call must switch onto the OS thread&apos;s <code>8 MiB</code> system stack (
                  <code>g0</code>) and detach the logical processor <code>P</code>—making tight FFI loops ~10×–30×
                  slower than plain Go calls. <strong>Rust</strong> runs directly on the worker&apos;s full OS stack
                  (zero FFI switch overhead!), <em>unless</em> the C call blocks on synchronous I/O and starves other
                  tasks sharing that executor thread (solved via <code>spawn_blocking</code>).
                </Callout>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="production" title="Note on Stackless Code Bloat & Inline-All-The-Way-Down">
                  If a single deep Rust <code>async fn</code> pipeline nests 15 large buffers across <code>.await</code>{' '}
                  points, the outer <code>enum</code> becomes the <em>sum/max of all nested futures</em> (sometimes
                  reaching several KiB on the stack before moving to heap!). Production Rust teams use{' '}
                  <code>Box::pin</code> on rare cold/error branches to keep hot-path future structs under ~256 bytes.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice also the <strong>Java Project Loom pinning</strong> historical pitfall: in JDK 21, entering a{' '}
                <code>synchronized</code> monitor block pinned a virtual thread to its OS carrier thread during blocking
                I/O; <strong>JEP 491 (JDK 24, 2025)</strong> eliminated monitor pinning so virtual threads unmount
                cleanly even inside <code>synchronized</code> blocks!
              </p>
              <p>
                Read the log-scale chart top-to-bottom as a memory-density rule of thumb: moving from Linux kernel
                threads (~64 KiB+ reserved/committed pages) to Go goroutines (2 KiB minimum stack) saves ~25× RAM, and
                moving to Rust stackless FSMs (~192 B for a shallow task) saves another ~12×—letting a single 4 GiB
                node park a million idle connections comfortably.
              </p>
            </>
          ),
          terms: ['Foreign Function Interface (FFI)', 'cgo Stack Switch', 'Executor Starvation'],
        },
        {
          id: 'check-stackless-vs-stackful',
          title: 'Diagnostic Check: Self-Referential Pinning, 10⁶ Tasks & FFI Cost',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 8.2.1',
          fragments: 0,
          takeaway:
            'Rust requires `Pin<&mut F>` because local borrows held across `.await` create self-referential state machines; Go pays a `g0` stack-switch tax across `cgo` FFI boundaries while Rust runs C FFI directly on the worker OS stack.',
          visual: (
            <CheckQuestion
              scenario="A high-frequency telemetry service handles 500,000 idle WebSocket tasks and calls a non-blocking C compression library (`zstd`) per message."
              prompt="Which runtime behavior accurately explains Rust stackless `async` vs. Go stackful goroutines here?"
              options={[
                {
                  id: 'a',
                  label:
                    'Rust `async fn` allocates a 2 KiB heap stack per WebSocket task and requires a `g0` OS stack switch on every `zstd` C FFI call',
                  detail: 'Rust uses relocatable user stacks identical to Go goroutines.',
                },
                {
                  id: 'b',
                  label:
                    'Rust `Pin<&mut F>` prevents `zstd` from reading `buf`, whereas Go compiles `async` functions into self-referential enums with zero stack allocation',
                  detail: 'Go uses stackless enums while Rust uses stackful goroutines.',
                },
                {
                  id: 'c',
                  label:
                    'Rust lowers each task to a compact `enum` FSM (~hundreds of bytes) that runs non-blocking `zstd` C FFI directly on the worker OS stack with zero stack-switch tax, while `Pin` keeps self-referential borrows across `.await` sound',
                  detail: 'Compact per-task state + direct OS-stack FFI execution, guarded by Pin.',
                },
                {
                  id: 'd',
                  label:
                    'Because Go goroutines are stackless, calling `cgo` inside a goroutine causes `std::mem::forget` leaks unless pinned',
                  detail: 'Go requires Pin<&mut G> before calling C functions.',
                },
              ]}
              correctId="c"
              explanation="Rust compiles each `async fn` into a flat Finite-State Machine `enum` whose size reflects only variables live across `.await` points—keeping 500k–1M idle tasks in a fraction of the RAM of 2 KiB+ stackful goroutines. Because `Future::poll` runs directly on the worker thread's normal OS stack, fast non-blocking C FFI calls (`zstd`) execute with zero stack-switch overhead (unlike Go `cgo`, which must switch from the small goroutine stack onto the OS thread `g0` stack). Meanwhile, `Pin<&mut F>` protects any self-referential pointers inside the enum from moving in memory."
            />
          ),
          notes: (
            <>
              <p>
                Always ask two questions when sizing concurrency runtimes: (1) <em>How many concurrent tasks sit idle?</em>{' '}
                (drives RAM per task), and (2) <em>How hot is FFI / blocking C library usage?</em> (drives stack-switch vs.
                executor-starvation strategy).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'structured-concurrency-linear-safety',
      number: '8.2.2',
      title: 'Structured Concurrency & Linear/Affine Resource Safety',
      depth: 'sota',
      summary:
        'Preventing orphaned background tasks and leaked locks via Structured Concurrency nurseries (Python TaskGroup, Kotlin CoroutineScope, Java StructuredTaskScope), and diagnosing the Affine escape hatch in Rust async (`AsyncDrop` leaks, `mem::forget`, and cancellation-safety bugs).',
      prerequisites: [
        'Section 8.2.1 (Stackless FSMs & Pin)',
        'Chapter 7 (Affine <= 1 vs. Linear = 1 Substructural Types)',
      ],
      terms: [
        'Structured Concurrency',
        'AsyncDrop',
        'Cancellation Safety',
        'Affine Escape Hatch',
      ],
      slides: [
        {
          id: 'structured-concurrency-nurseries',
          title: 'Structured Concurrency: Bounding Task Lifetimes to Lexical Scopes',
          subtitle:
            'Eliminating orphaned tasks, silent error drops, and broken backpressure with Trio nurseries, Python TaskGroup & Java Enhancement Proposal (JEP 505)',
          tag: 'SOTA · Structured Concurrency',
          fragments: 2,
          takeaway:
            'Structured Concurrency enforces the invariant that every child task spawned inside a nursery/scope must terminate (complete or cancel) before control leaves that lexical block, restoring RAII reasoning and safe stack borrowing.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <StructuredConcurrencySvg />

              <Fragment index={1}>
                <Callout kind="invariant" title="Single-Entry, Single-Exit Control Flow for Concurrency">
                  Just as structured loops (<code>if</code>/<code>while</code>) replaced arbitrary <code>GOTO</code> jumps
                  so functions have clear Control-Flow Graph (CFG) boundaries, <strong>Structured Concurrency</strong>{' '}
                  (Nathaniel Smith, 2018) enforces a strict tree of task lifetimes: a parent block cannot exit until its
                  nursery joins all children, preventing resource leaks and propagating errors deterministically.
                </Callout>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="production" title="Production Adoption (2023–2026): Python, Kotlin & Java">
                  <strong>Python 3.11+</strong> standardized <code>asyncio.TaskGroup</code> (wrapping exceptions in{' '}
                  <code>ExceptionGroup</code> via PEP 654); <strong>Kotlin</strong> enforces{' '}
                  <code>coroutineScope</code>; and <strong>Java</strong> evolved <code>StructuredTaskScope</code> from
                  JEP 453 (JDK 21) through <strong>JEP 505 (JDK 25)</strong> so failing subtasks cancel siblings
                  automatically before closing the scope.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk left-to-right across the diagram above: on the left, unstructured fire-and-forget spawning lets a
                child task outlive its parent lexical block, so an early error or return leaks sockets, locks, and
                memory silently. On the right, a structured nursery/scope acts like a concurrency barrier—control cannot
                exit the closing brace until every child finishes or is cancelled.
              </p>
              <p>
                Notice why Rust&apos;s standard <code>tokio::spawn</code> is still <em>unstructured</em> (returning a
                detached <code>JoinHandle</code> that keeps running even if dropped!)—which is why production Rust teams
                wrap spawned tasks in <code>tokio::task::JoinSet</code> or cancellation-guarded scopes so dropping a
                parent request aborts all child work cleanly.
              </p>
            </>
          ),
          terms: ['Structured Concurrency'],
          references: [
            {
              label: 'Notes on structured concurrency, or: Go statement considered harmful',
              authors: 'Smith, N. J.',
              venue: 'vorpus.org',
              year: 2018,
            },
            {
              label: 'JEP 453 / JEP 505: Structured Concurrency',
              authors: 'Bateman, A. & Pressler, R. (OpenJDK)',
              venue: 'Java Development Kit (JDK) Enhancement Proposals',
              year: 2025,
            },
          ],
        },
        {
          id: 'async-drop-and-cancellation-safety',
          title: 'The Affine Escape Hatch: AsyncDrop Leaks & Cancellation Safety',
          subtitle:
            'Why synchronous Drop::drop + std::mem::forget break async cleanup—and how Python finally, Go defer, and io_uring compare',
          tag: 'Internals & SOTA · Resource Safety',
          fragments: 1,
          takeaway:
            'Because Rust is Affine (<= 1 use, allowing mem::forget) and Drop::drop is synchronous, cancelling an async future via select! cannot await async cleanup (e.g. DB rollback or TLS close)—creating real production leaks and buffer-lifetime bugs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Production Cancellation Trap: Synchronous Drop & Affine mem::forget in Async Rust"
                filename="async_drop_pitfall.rs"
                language="rust"
                code={`async fn transfer(db: &Pool, cancel_rx: Receiver<()>) {
    let mut tx = db.begin().await; // Holds open DB transaction!
    tokio::select! {
        _ = tx.commit() => {}     // Case A: normal commit
        _ = cancel_rx.recv() => { // Case B: cancelled mid-flight!
            // tx is dropped SYNCHRONOUSLY here!
            // Drop::drop(&mut tx) CANNOT .await ROLLBACK!
        }
    }
    // Also: std::mem::forget(tx) is SAFE Rust (Affine <= 1)!
}`}
                steps={[
                  {
                    title: 'Async Resource Acquired Across Yield Points',
                    lines: [1, 2],
                    tag: 'open handle',
                    explanation:
                      '`tx` represents an open database transaction or Transport Layer Security (TLS) stream requiring an asynchronous network flush (`ROLLBACK` / `close_notify`) to clean up cleanly.',
                  },
                  {
                    title: 'Select Cancellation Invokes Synchronous Drop',
                    lines: [3, 4, 5, 6, 7, 8],
                    tag: 'AsyncDrop gap',
                    explanation:
                      'When `cancel_rx` wins `tokio::select!`, the losing `tx.commit()` future is dropped immediately. Because Rust’s `Drop::drop(&mut self)` is synchronous, it cannot `.await` a clean `ROLLBACK`—forcing either a detached background task (breaking backpressure!) or leaking the lock until timeout.',
                  },
                  {
                    title: 'Affine (<= 1) Permits std::mem::forget Safely',
                    lines: [10],
                    tag: 'no strict linear',
                    explanation:
                      'Because Rust has Affine types (not strict Linear `= 1`), `std::mem::forget(fut)` is 100% safe! A caller can drop or forget a pinned future mid-flight without running `AsyncDrop`—which is fatal if a kernel `io_uring` submission still holds a pointer to that future’s stack buffer!',
                  },
                ]}
              />

              <Fragment index={1}>
                <Callout kind="research" title="2024–2026 SOTA: AsyncDrop, `compio`/`monoio` & Go/Python Comparison">
                  In <strong>Python</strong> (<code>async with</code> / <code>try ... finally: await cleanup()</code>) and
                  <strong>Go</strong> (stackful <code>defer conn.Close()</code>), cleanup runs naturally inside the
                  coroutine&apos;s own suspension context (though Python tasks must shield cleanup from repeated{' '}
                  <code>CancelledError</code>!). In <strong>Rust</strong>, 2024–2026 work explores{' '}
                  <code>AsyncDrop</code> + <code>Leak</code> bounds—and production <code>io_uring</code> runtimes (
                  <code>tokio-uring</code>, <code>compio</code>, <code>monoio</code>) solve the buffer-drop hazard by{' '}
                  <strong>moving ownership of heap buffers into the driver</strong> rather than borrowing stack frames
                  across <code>.await</code>!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <code>tokio-uring</code> / <code>compio</code> / <code>monoio</code> require passing owned{' '}
                <code>Vec&lt;u8&gt;</code> (<code>Buf</code>) rather than <code>&amp;mut [u8]</code>: with POSIX{' '}
                <code>epoll</code> (readiness-based), dropping a future cancels interest safely because the kernel never
                writes into your buffer until you call <code>read()</code>; with Linux <code>io_uring</code>{' '}
                (completion-based), the kernel DMA engine holds your buffer pointer asynchronously—so Affine{' '}
                <code>mem::forget</code> or cancellation would cause a kernel <strong>use-after-free</strong> unless the
                runtime owns the buffer until the completion queue entry returns!
              </p>
            </>
          ),
          terms: ['AsyncDrop', 'Cancellation Safety', 'Affine Escape Hatch'],
          references: [
            {
              label: 'Asynchronous Destructors & AsyncDrop Design Notes',
              authors: 'Boats (Without Boats)',
              venue: 'without.boats/blog',
              year: 2023,
            },
          ],
        },
      ],
    },
    {
      id: 'effects-gradual-coroutines-capstone',
      number: '8.2.3',
      title: 'Staff Synthesis, Interactive POE Lab & Final Check',
      depth: 'sota',
      summary:
        'Synthesizing Staff/Principal architectural decisions across Algebraic Effects, Gradual Typing, and Coroutine runtimes, exploring all mechanisms hands-on in the Step-0 POE EffectsAndGradualTypingLab, and verifying mastery with a concluding diagnostic check.',
      prerequisites: ['Sections 8.1.1–8.2.2'],
      terms: [
        'Predict–Observe–Explain (POE)',
        'Tail-Resumptive Fast Path',
        'Wrapper Tax',
        'Structured Concurrency',
      ],
      slides: [
        {
          id: 'staff-architecture-synthesis',
          title: 'Staff/Principal Architecture Synthesis: Designing & Selecting Runtimes',
          subtitle:
            'Connecting Type Theory, Compiler Lowering & Production Trade-Offs across Effects, Gradual Typing, and Coroutines',
          tag: 'Staff App · Decision Framework',
          fragments: 1,
          takeaway:
            'Principal engineers choose language semantics by matching workload invariants: effect/stackful models eliminate coloring, shallow/erased + I/O validation avoids Takikawa’s wrapper tax, and stackless FSMs maximize task density while demanding strict cancellation discipline.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <StateTrace
                title="Staff/Principal Semantic Trade-Off Matrix Across Production Workloads"
                columns={['Architectural Axis', 'High-Density / Embedded / Systems', 'Ergonomic Cloud / Mixed-Team Services']}
                steps={[
                  {
                    label: '1. Effects & Coloring',
                    summary: 'Managing IO, Async, State, and Error composition without boilerplate.',
                    status: 'normal',
                    state: {
                      'Rust / C++20': 'Colored async/await; zero hidden runtime fibers',
                      'OCaml 5 / Koka': 'Direct-style effect handlers; 1-shot fibers or evidence passing',
                      'Staff Guideline': 'Isolate sync CPU cores from async/effectful I/O shells',
                    },
                  },
                  {
                    label: '2. Gradual Typing Edge',
                    summary: 'Balancing migration ergonomics against Takikawa wrapper overhead.',
                    status: 'ok',
                    state: {
                      'TypeScript / pyright': 'Full erasure (0% wrapper tax) + explicit zod/pydantic at I/O edges',
                      'Hack (HHVM) / Luau': 'VM-integrated runtime checks + Sound Dynamic optimization',
                      'Deep Guarded (Racket)': 'Full blame soundness, watch 50/50 hot-loop proxy chains',
                    },
                  },
                  {
                    label: '3. Coroutine Memory & FFI',
                    summary: 'Sizing 10^6 connections, FFI calls, and cancellation safety.',
                    status: 'ok',
                    state: {
                      'Rust Stackless FSM': '~192 MiB / 10^6 tasks; 0 FFI stack switch; watch AsyncDrop!',
                      'Go / Java Loom': '~0.8–2.3 GiB / 10^6 tasks; zero coloring; cgo g0 switch tax',
                      'Universal Invariant': 'Enforce Structured Concurrency (TaskGroup / Scope / JoinSet)',
                    },
                  },
                ]}
              />

              <Fragment index={1}>
                <Callout kind="production" title="Connecting Chapters 1–8: The Full PL Semantics Stack">
                  Notice how every chapter built toward this synthesis: Chapter 2&apos;s{' '}
                  <strong>continuations &amp; closures</strong> and Chapter 3&apos;s{' '}
                  <strong>denotational refinement &amp; ITrees</strong> became Chapter 8&apos;s{' '}
                  <strong>delimited effect handlers &amp; async state machines</strong>; Chapter 4&apos;s{' '}
                  <strong>Progress &amp; Preservation</strong>, Chapter 5&apos;s{' '}
                  <strong>System F / existential boundaries</strong>, and Chapter 6&apos;s{' '}
                  <strong>semantic logical relations</strong> explained <strong>effect rows</strong>,{' '}
                  <strong>gradual blame soundness</strong>, and <code>unsafe</code> library invariants; and Chapter 7&apos;s{' '}
                  <strong>Affine ownership &amp; Pin</strong> explained both zero-copy FFI and why{' '}
                  <code>AsyncDrop</code> leaks when linear cleanup is missing!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In Staff/Principal design reviews, never argue language features in isolation (&quot;Rust vs. Go&quot; or
                &quot;TypeScript vs. Sound Types&quot;). Frame every choice in terms of the exact{' '}
                <strong>semantic invariants and cost cliffs</strong> covered in this chapter: memory per idle task,
                C/FFI boundary frequency, hot-loop gradual proxy crossings, and cancellation/drop cleanup guarantees.
              </p>
            </>
          ),
          terms: ['Structured Concurrency', 'Wrapper Tax', 'AsyncDrop'],
        },
        {
          id: 'effects-gradual-typing-lab',
          title: 'Interactive Lab: Effect Resume Stacks, Gradual Casts & Stackless Async FSM',
          subtitle:
            'Predict–Observe–Explain (POE) at Step 0: step through Koka/OCaml 5 resume stacks, Sound Gradual blame casts, TypeScript erasure, and Rust Future::poll state machines',
          tag: 'Interactive Lab · POE Tracer',
          fragments: 0,
          takeaway:
            'Effect handlers resume 1-shot delimited continuations in place, sound gradual boundaries trap mismatches via blame proxies while erasure leaks silently, and Rust async lowers yield points into compact pinned enum FSMs.',
          visual: <EffectsAndGradualTypingLab />,
          notes: (
            <>
              <p>
                Work through all four presets using <strong>Predict → Observe → Explain (POE)</strong>:
              </p>
              <ol>
                <li>
                  <strong>Effect Handler Resume:</strong> Trace how <code>perform ask(&quot;port&quot;)</code> captures{' '}
                  <code>[compute: ? + 80]</code> into one-shot continuation <code>k</code> and resumes with{' '}
                  <code>8000</code> to yield <code>8080</code>.
                </li>
                <li>
                  <strong>Sound Gradual Blame:</strong> Watch higher-order proxy wrapping catch{' '}
                  <code>&quot;oops&quot; : Str ≠ Int</code> at the boundary and blame positive provider label{' '}
                  <code>l+</code>.
                </li>
                <li>
                  <strong>Unsound Erasure (TS):</strong> Observe TypeScript erase <code>any</code> completely—emitting
                  zero wrappers so <code>n + 10</code> silently evaluates to <code>&quot;42px10&quot;</code>.
                </li>
                <li>
                  <strong>Stackless Async FSM:</strong> Follow <code>FetchSumFsm</code> storing only live fields across{' '}
                  <code>Poll::Pending</code> without allocating a per-task call stack.
                </li>
              </ol>
            </>
          ),
          terms: ['Predict–Observe–Explain (POE)', 'Delimited Continuation', 'Blame Tracking', 'Stackless Coroutine'],
        },
        {
          id: 'check-coroutines-resource-safety',
          title: 'Diagnostic Check: AsyncDrop, Cancellation Safety & Structured Concurrency',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 8.2.3',
          fragments: 0,
          takeaway:
            'Because Rust has Affine (not strict Linear) types and synchronous `Drop`, cancelling a future via `select!` or forgetting it cannot await asynchronous cleanup—making explicit Structured Concurrency scopes and completion-buffer ownership essential.',
          visual: (
            <CheckQuestion
              scenario="A Rust service uses `tokio_uring` (completion-based kernel `io_uring`) and passes a borrowed stack buffer `&mut local_buf` to an async read future inside `tokio::select!`. Halfway through the kernel Direct Memory Access (DMA) read, a timeout arm wins `select!` and drops the read future."
              prompt="Why is passing `&mut local_buf` to a completion-based async `io_uring` read unsound under Rust’s Affine `select!` cancellation model?"
              options={[
                {
                  id: 'a',
                  label:
                    'Because `tokio::select!` switches the coroutine onto a 2 KiB Go-style `g0` stack, invalidating `&mut local_buf`',
                  detail: 'Rust async executors use Go stack relocation.',
                },
                {
                  id: 'b',
                  label:
                    'Because Rust enforces strict Linear (`= 1`) types, so `select!` refuses to compile any branch that could drop a future',
                  detail: 'Linear types prevent dropping unused futures at compile time.',
                },
                {
                  id: 'c',
                  label:
                    'Because `Pin<&mut F>` automatically runs `AsyncDrop::drop().await` before returning from `select!`, deadlocking the OS thread',
                  detail: 'Rust stably executes asynchronous destructors inside select!.',
                },
                {
                  id: 'd',
                  label:
                    'Because dropping the future invokes synchronous `Drop` (which cannot `.await` kernel `io_uring` cancellation completion), freeing `local_buf` while the kernel DMA engine may still write into its address—causing a use-after-free unless the runtime takes owned buffer custody',
                  detail: 'Affine synchronous Drop cannot pause for async kernel cancellation; owned heap buffers (`Buf`) solve this.',
                },
              ]}
              correctId="d"
              explanation="In readiness-based `epoll`, dropping a future stops calling `read()`, so the kernel never touches `local_buf` asynchronously. In completion-based `io_uring`, however, the kernel holds a raw pointer to the buffer until the asynchronous completion event arrives. Because Rust is Affine (`<= 1`) with synchronous `Drop::drop` (and allows `mem::forget`), dropping a `select!`-cancelled future frees the stack frame immediately without `.await`-ing kernel cancellation—producing a use-after-free! That is why production `io_uring` runtimes (`tokio-uring`, `compio`, `monoio`) transfer owned `Vec<u8>` buffer custody to the runtime driver."
            />
          ),
          notes: (
            <>
              <p>
                This brings together the entire PL Semantics curriculum: <strong>Affine vs. Linear</strong> substructural
                types (Chapter 7) directly govern what invariants an async runtime can safely expose at the OS kernel
                boundary (Chapter 8)!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
