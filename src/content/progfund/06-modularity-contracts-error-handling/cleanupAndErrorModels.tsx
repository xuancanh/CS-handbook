import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment, MetricChart, SequenceDiagram } from '@/primitives';
import { ErrorHandlingFlowLab } from './labs/ErrorHandlingFlowLab';

export const cleanupAndErrorModelsTopic: Topic = {
  id: 'cleanup-and-error-models',
  number: '6.2',
  title: 'Deterministic Cleanup & Error Handling Models',
  summary:
    'LIFO cleanup (defer, Drop, finally, goto fail), comparing error codes, unwinding exceptions, and Result/Option, interactive flow lab, and 2024–2026 SOTA.',
  status: 'ready',
  sections: [
    {
      id: 'deterministic-cleanup',
      number: '6.2.1',
      title: 'Deterministic Cleanup: defer, Drop, RAII & finally',
      depth: 'mechanism',
      summary: 'Why releasing files, locks, and sockets must happen automatically in exact LIFO reverse order on every exit path.',
      terms: ['defer', 'Drop / RAII', 'finally', 'LIFO cleanup', 'goto cleanup', 'Resource leak'],
      slides: [
        {
          id: 'pf6-cleanup-primer',
          title: 'The Early-Return Trap That Leaks Locks and Sockets',
          subtitle: 'Garbage collectors reclaim RAM — they do NOT reliably release FDs, locks, or temp files',
          tag: 'Motivation & Primer',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-banner lab-banner--warn">
                <strong>Common myth:</strong> &ldquo;My language has a GC, so I don&apos;t need cleanup!&rdquo; Wrong! Finalizers run lazily (or never before shutdown). You can exhaust all 1,024 OS file descriptors or deadlock a mutex while 90% of heap RAM is still free.
              </div>
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">C: Single-Exit goto cleanup</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', lineHeight: 1.5 }}>
                      Centralize teardown at the bottom of the function under labels (<code className="mono">cleanup_buf</code>, <code className="mono">cleanup_fd</code>) so every error jumps downward in reverse order.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Go: defer (LIFO stack)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', lineHeight: 1.5 }}>
                      Register cleanup right beside acquisition (<code className="mono">defer f.Close()</code>). Go runs deferred calls in strict Last-In, First-Out order when the surrounding function returns.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Rust / C++: RAII &amp; Drop</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', lineHeight: 1.5 }}>
                      Bind each resource to a stack guard object. When the guard exits scope (normal return, <code className="mono">?</code>, or unwind), its destructor runs automatically — callers cannot forget it.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Python / Java: with / try-with</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', lineHeight: 1.5 }}>
                      Scoped context managers guarantee <code className="mono">__exit__</code> / <code className="mono">close()</code> even if an exception unwinds right out of the block.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p><strong>Place acquisition and cleanup on adjacent lines!</strong> Whether you write <code className="mono">defer f.Close()</code> in Go, <code className="mono">with open(...)</code> in Python, or use a <code className="mono">File</code> guard in Rust, co-locating teardown next to acquisition eliminates the mismatch that causes FD leaks when a teammate adds a new early return six months later.</p>
          ),
        },
        {
          id: 'pf6-lifo-seq',
          title: 'Sequence Diagram: Why Teardown Must Be Reverse (LIFO)',
          subtitle: 'If B depends on A, tearing down A before B corrupts or deadlocks B',
          tag: 'Sequence Trace',
          visual: (
            <SequenceDiagram
              title="Acquisition vs. LIFO Release Order"
              actors={[
                { id: 'fn', label: 'load_cfg()', sublabel: 'Stack frame' },
                { id: 'fd', label: 'OS File (fd)', sublabel: 'Resource #1' },
                { id: 'mtx', label: 'Mutex', sublabel: 'Resource #2' },
                { id: 'buf', label: 'Heap Buffer', sublabel: 'Resource #3' },
              ]}
              steps={[
                { from: 'fn', to: 'fd', label: '1. open("cfg")', detail: 'Acquires fd=7. Cleanup #3 registered (close last).' },
                { from: 'fn', to: 'mtx', label: '2. lock()', detail: 'Acquires mutex. Cleanup #2 registered (unlock second).' },
                { from: 'fn', to: 'buf', label: '3. alloc(4096)', detail: 'Allocates buffer. Cleanup #1 registered (free first).' },
                { from: 'fn', to: 'buf', label: 'parse_header() FAILS', kind: 'fault', detail: 'Malformed header! Immediate abort triggers reverse unwind.' },
                { from: 'buf', to: 'fn', label: 'free(buf) [LIFO #1]', kind: 'return', detail: 'Innermost resource freed first while mutex & fd are still valid.' },
                { from: 'mtx', to: 'fn', label: 'unlock() [LIFO #2]', kind: 'return', detail: 'Mutex released second so other threads can acquire it.' },
                { from: 'fd', to: 'fn', label: 'close(fd) [LIFO #3]', kind: 'return', detail: 'Outermost OS descriptor closed last. Zero leaks.' },
              ]}
            />
          ),
          notes: (
            <p>Watch how symmetric this is: resource acquisition forms a <strong>stack</strong>. Releasing in LIFO order guarantees that a resource (like a database transaction or buffered writer) can safely flush or log using its parent connection/file before the parent itself closes.</p>
          ),
        },
        {
          id: 'pf6-check-defer',
          title: 'Quick Check: Go defer Order & Loop Trap',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              prompt="A Go function opens 5,000 files inside a for loop and puts defer f.Close() inside the loop body. What happens?"
              options={[
                { id: 'a', label: 'Each file closes at the end of its loop iteration' },
                { id: 'b', label: 'All 5,000 files remain open until the enclosing FUNCTION returns — risking EMFILE!' },
                { id: 'c', label: 'The Go compiler rejects defer inside loops as a syntax error' },
                { id: 'd', label: 'The garbage collector closes them automatically after 10 iterations' },
              ]}
              correctId="b"
              explanation="In Go, defer is FUNCTION-scoped, not block-scoped! Placing defer f.Close() inside a loop queues 5,000 open file descriptors until the outer function returns. Fix by extracting the loop body into a helper function or closing explicitly each iteration."
            />
          ),
          notes: (
            <p>This is a real production classic! Contrast Go&apos;s function-scoped <code className="mono">defer</code> with Rust&apos;s <strong>block-scoped</strong> <code className="mono">Drop</code> (which runs immediately at the closing brace of the loop iteration).</p>
          ),
        },
      ],
    },
    {
      id: 'error-models-and-lab',
      number: '6.2.2',
      title: 'Error Codes, Exceptions & Result / Option',
      depth: 'internals',
      summary: 'Comparing control-flow visibility, runtime unwinding cost, interactive cleanup tracer, and Staff error-handling triage.',
      terms: ['Error code', 'Zero-cost exception', 'Result<T, E>', 'Option<T>', 'Unwinding', 'Idempotency'],
      slides: [
        {
          id: 'pf6-models-code',
          title: 'Code Walkthrough: Same Function in Three Error Models',
          subtitle: 'Look closely at where failure paths are visible — or hidden',
          tag: 'Code Comparison',
          visual: (
            <CodeWalkthrough
              title="Three Ways to Propagate Errors Safely"
              filename="error_models.rs"
              language="rust"
              code={`// 1. Algebraic Result<T, E> (Rust) — visible in type signature!
fn load_port(path: &str) -> Result<u16, String> {
    let text = std::fs::read_to_string(path)
        .map_err(|e| format!("read {path}: {e}"))?;
    let port: u16 = text.trim().parse()
        .map_err(|e| format!("bad port: {e}"))?;
    if port == 0 { return Err("port must be >= 1".into()); }
    Ok(port)
}

// 2. Compare with C return codes: callers can silently ignore int rc!
// 3. Compare with Exceptions: clean happy path, but EVERY call may throw
//    invisibly without appearing in the function signature.`}
              steps={[
                {
                  title: 'Result Forces Exhaustive Handling',
                  lines: [2],
                  tag: 'TYPE',
                  explanation: 'The caller literally receives a tagged union (Ok(u16) | Err(String)). They cannot accidentally read the u16 without checking whether it succeeded.',
                },
                {
                  title: '? Operator Propagates Errors With Context',
                  lines: [3, 4, 5, 6],
                  tag: 'CONTEXT',
                  explanation: 'Each ? returns Err(...) immediately if failed (running Drop on prior locals), while .map_err() attaches which file or field broke — critical for debugging!',
                },
                {
                  title: 'Explicit Domain Validation',
                  lines: [7, 8],
                  tag: 'CONTRACT',
                  explanation: 'Syntax parsing succeeded, yet port 0 violates our domain invariant — returned explicitly as Err rather than panicking.',
                },
                {
                  title: 'Compare Against Return Codes & Exceptions',
                  lines: [11, 12, 13],
                  tag: 'TRADE-OFF',
                  explanation: 'Error codes are simple and zero-magic, but easy to forget checking. Exceptions keep the happy path concise, but hide invisible exit edges that break exception safety.',
                },
              ]}
            />
          ),
          notes: (
            <p>Also distinguish <strong>recoverable errors</strong> (missing file, bad JSON, network timeout → return <code className="mono">Result</code>/error/exception) from <strong>unrecoverable bugs</strong> (violated internal invariant, corrupted memory → crash/panic cleanly and restart).</p>
          ),
        },
        {
          id: 'pf6-interactive-lab',
          title: 'Interactive Lab: Error Propagation & Cleanup Tracer',
          subtitle: 'Inject failures at any stage and verify whether fd, mutex, and buf leak',
          tag: 'Hands-On Lab',
          visual: <ErrorHandlingFlowLab />,
          notes: (
            <p>Try injecting a failure at <strong>parse</strong> across all three models: observe how a single missed <code className="mono">goto cleanup</code> in C leaves both the mutex deadlocked and the file descriptor leaked, while <code className="mono">try/finally</code> and <code className="mono">Result + Drop</code> unwind cleanly in reverse order.</p>
          ),
        },
        {
          id: 'pf6-perf-chart',
          title: 'Relative Latency: Happy Path vs. Failing Path',
          subtitle: 'Why table-based C++/JVM exceptions are fast when NOT thrown — and slow when thrown',
          tag: 'Performance Chart',
          visual: (
            <MetricChart
              title="Approximate Per-Frame Propagation Latency (Nanoseconds, Log Scale)"
              defaultScale="log"
              items={[
                { label: 'Happy path: Table-based Exception', sublabel: 'Zero branch on normal return', value: 1, displayValue: '~0–1 ns', tone: 'ok' },
                { label: 'Happy path: Error code / Result<T, E>', sublabel: '1 predicted branch / register flag', value: 2, displayValue: '~1–2 ns', tone: 'teal' },
                { label: 'Error path: Error code / Result<T, E>', sublabel: 'Simple return instruction', value: 3, displayValue: '~2–5 ns', tone: 'accent' },
                { label: 'Error path: Unwinding Exception', sublabel: 'DWARF table scan + stack trace capture', value: 2500, displayValue: '~1,000–5,000 ns', tone: 'danger' },
              ]}
              footnote="Illustrative modern x86-64 order-of-magnitude costs; capturing full stack traces adds microseconds."
            />
          ),
          notes: (
            <p>Never use exceptions for <em>expected, high-frequency control flow</em> (like parsing integers or cache misses): unwinding tables are optimized for rare failures, so throwing inside a tight loop can slow a service by 100×–1,000×.</p>
          ),
        },
        {
          id: 'pf6-math-cost',
          title: 'Expected Error-Handling Cost per Call',
          subtitle: 'Calculating the crossover error rate p where exceptions beat or lose to Result',
          tag: 'Formal Model',
          visual: (
            <Derivation
              title="Expected Cost: Exceptions vs. Result<T, E>"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Define Variables',
                  tex: 'p = \\text{error probability}, \\quad c_r = \\text{Result branch cost}, \\quad c_u = \\text{exception unwind cost}',
                  note: 'Typical values on x86-64: c_r ≈ 2 ns, c_u ≈ 2,500 ns, while exception happy path ≈ 0 ns.',
                },
                {
                  label: 'Expected Cost Comparison',
                  tex: '\\mathbb{E}[C_{\\text{exc}}] = p \\cdot c_u, \\qquad \\mathbb{E}[C_{\\text{res}}] \\approx c_r',
                  note: 'Exceptions win in raw nanoseconds only when p < c_r / c_u (roughly 0.08% failure rate — fewer than 1 in 1,250 calls!).',
                },
                {
                  label: 'Staff Rule of Thumb',
                  tex: 'p \\gtrsim 10^{-3} \\implies \\text{return explicit } \\texttt{Result} / \\texttt{Option} \\text{ or error code}',
                  note: 'Plus explicit errors remain dramatically easier to reason about during code review and refactoring.',
                },
              ]}
            />
          ),
          notes: (
            <p>In real distributed services, network timeouts, 404s, and validation errors happen far more often than 1 in 1,250 calls — which is why Go, Rust, Zig, Swift, and modern TypeScript result helpers favor explicit error values.</p>
          ),
        },
        {
          id: 'pf6-sota-check',
          title: '2024–2026 SOTA & Quick Retrieval Check',
          subtitle: 'Modern error ecosystems and Staff reliability rules',
          tag: 'SOTA + Check',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Callout kind="research" title="2024–2026 State of the Art">
                <strong>Typed error unions &amp; ergonomic propagation:</strong> Rust (<code className="mono">thiserror</code>/<code className="mono">anyhow</code> + <code className="mono">?</code>), Go 1.20+ multi-error wrapping (<code className="mono">errors.Join</code> / <code className="mono">%w</code>), Swift 6 typed <code className="mono">throws(E)</code>, and Kotlin/Scala effect systems converge on explicit, context-rich error values without sacrificing clean syntax. In production, always pair retries with <strong>idempotency keys</strong> so retrying a timed-out write cannot double-charge a user.
              </Callout>
              <Fragment index={1}>
                <CheckQuestion
                  prompt="A payment handler wraps a database transfer inside try { charge(); } catch (Exception e) { return 200; }. What is the most dangerous flaw?"
                  options={[
                    { id: 'a', label: 'Catching Exception slows down the happy path by 10x' },
                    { id: 'b', label: 'Exceptions cannot cross database connections' },
                    { id: 'c', label: 'Swallowing the exception silently hides partial failure and falsely tells the caller the charge succeeded' },
                    { id: 'd', label: 'Returning 200 leaks the heap frame immediately' },
                  ]}
                  correctId="c"
                  explanation="Silently swallowing errors ('catch and ignore') destroys observability, corrupts caller state, and makes production incidents nearly impossible to diagnose. Either handle the error meaningfully, roll back/compensate, or propagate it with structured context."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <p><strong>Golden production rule:</strong> Catch an error only where you have enough context to <em>actually resolve it</em> (retry with backoff, fall back safely, or translate to an API response). Everywhere else, attach context and propagate.</p>
          ),
        },
      ],
    },
  ],
};
