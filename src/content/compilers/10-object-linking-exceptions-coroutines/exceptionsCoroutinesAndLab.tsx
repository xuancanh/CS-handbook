import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';
import { LinkingCoroLoweringLab } from './labs/LinkingCoroLoweringLab';

export function CoroSplitHaloSvg() {
  return (
    <svg
      viewBox="0 0 840 246"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="LLVM CoroSplit lowering a C++ stackless coroutine into a Ramp function, Resume switch state machine, and a Coroutine Frame either stack-promoted by HALO or heap-allocated on escape"
    >
      <defs>
        <marker id="comp10-coro-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      <rect
        x="8"
        y="8"
        width="824"
        height="230"
        rx="12"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="24" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
        LLVM `CoroSplit` Lowering &amp; HALO (Heap Allocation eLision Optimization)
      </text>

      {/* Left: Input Coroutine */}
      <rect x="24" y="48" width="214" height="168" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="131" y="70" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--accent)">
        Source Coroutine
      </text>
      <text x="131" y="96" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        task&lt;int&gt; f(int x) {'{'}
      </text>
      <text x="131" y="116" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        {'  int y = co_await g();'}
      </text>
      <text x="131" y="136" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        {'  co_return x + y;'}
      </text>
      <text x="131" y="156" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        {'}'}
      </text>
      <text x="131" y="192" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--accent)">
        `x` lives across suspend!
      </text>

      {/* Middle: CoroSplit Output */}
      <rect x="278" y="48" width="268" height="168" rx="9" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="412" y="70" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--purple)">
        `CoroSplit` Lowered Machine
      </text>
      <rect x="294" y="84" width="236" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="412" y="102" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        CoroFrame: {'{resume, destroy, idx, x}'}
      </text>
      <text x="412" y="118" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        2-ptr ABI header + spilled live SSA vals
      </text>

      <rect x="294" y="140" width="236" height="60" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="412" y="160" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        f.resume(frame*) / f.destroy(frame*)
      </text>
      <text x="412" y="178" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        switch(frame-&gt;idx) jumps directly
      </text>
      <text x="412" y="192" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        to post-`co_await` continuation!
      </text>

      {/* Right: HALO Decision */}
      <rect x="586" y="48" width="230" height="78" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="701" y="70" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        HALO Fires (Local Lifetime)
      </text>
      <text x="701" y="92" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        `coro.alloc` -&gt; caller `alloca`!
      </text>
      <text x="701" y="110" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        0 heap mallocs, 0 free()
      </text>

      <rect x="586" y="138" width="230" height="78" rx="9" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="701" y="160" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        HALO Cliff (Handle Escapes)
      </text>
      <text x="701" y="182" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        No inline / stored in queue
      </text>
      <text x="701" y="200" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        Falls back to `operator new`!
      </text>

      <line x1="238" y1="132" x2="274" y2="132" stroke="var(--text-muted)" strokeWidth="1.7" markerEnd="url(#comp10-coro-arr)" />
      <line x1="546" y1="102" x2="582" y2="88" stroke="var(--text-muted)" strokeWidth="1.7" markerEnd="url(#comp10-coro-arr)" />
      <line x1="546" y1="158" x2="582" y2="176" stroke="var(--text-muted)" strokeWidth="1.7" markerEnd="url(#comp10-coro-arr)" />
    </svg>
  );
}

export function SFrameVsEhFrameSvg() {
  return (
    <svg
      viewBox="0 0 840 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of traditional DWARF .eh_frame stack unwinding requiring stateful bytecode interpretation versus 2024–2026 GNU SFrame fixed-offset records enabling fast O(1) async unwinding"
    >
      <rect
        x="8"
        y="8"
        width="824"
        height="212"
        rx="12"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="24" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
        2024–2026 SOTA: `.sframe` Fast Stack Unwinding vs. DWARF `.eh_frame`
      </text>

      <rect x="24" y="48" width="386" height="156" rx="9" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="40" y="70" fontSize="9.6" fontWeight="700" fill="var(--warn)">
        Legacy `.eh_frame` (DWARF CFI Bytecode)
      </text>
      <text x="40" y="96" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        1. Binary search CIE/FDE table for PC
      </text>
      <text x="40" y="118" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        2. Allocate state machine stack &amp; execute opcodes
      </text>
      <text x="40" y="140" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        3. Unwind ALL registers even for `perf` backtrace
      </text>
      <text x="40" y="172" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Unsafe in NMI/kernel async context; 10-20% size!
      </text>

      <rect x="430" y="48" width="386" height="156" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="446" y="70" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        GNU `.sframe` (`-Wa,--gsframe` / `ld --sframe`)
      </text>
      <text x="446" y="96" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        1. Sorted flat Frame Row Entries (FRE) per PC range
      </text>
      <text x="446" y="118" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        2. Direct fixed offsets: CFA = SP/FP+off, RA, FP
      </text>
      <text x="446" y="140" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        3. Zero bytecode interpreter, ~3x smaller than .eh_frame
      </text>
      <text x="446" y="172" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Async-signal &amp; kernel-friendly O(1) per-frame step!
      </text>
    </svg>
  );
}

export const exceptionsCoroutinesAndLabTopic: Topic = {
  id: 'exceptions-coroutines-and-lab',
  number: '8.2',
  title: 'Zero-Cost Exceptions, Coroutine Lowering, SOTA & Lab',
  summary:
    'Decode Itanium C++ ABI two-phase stack unwinding (.eh_frame + LSDA) and unwind-table bloat vs. `-fno-exceptions`; trace LLVM CoroSplit stackless coroutine lowering, HALO heap elision, and heap-elision cliffs; examine 2024–2026 SFrame unwinding and symmetric transfer; audit binaries with `readelf`; and practice in LinkingCoroLoweringLab.',
  status: 'ready',
  sections: [
    {
      id: 'itanium-ehframe-lsda-and-corosplit',
      number: '8.2.1',
      title: 'Two-Phase Unwinding (.eh_frame / LSDA), Unwind Bloat & CoroSplit / HALO',
      depth: 'internals',
      summary:
        'Trace how Itanium C++ ABI exception handling achieves zero happy-path instructions via `.eh_frame` + LSDA tables, weigh table bloat against `-fno-exceptions`, and lower stackless coroutines via LLVM `CoroSplit` and HALO.',
      prerequisites: ['Section 8.1.2 (PIC, GOT, PLT & Parallel Linkers)'],
      terms: [
        'Itanium ABI Two-Phase Unwinding',
        '.eh_frame & LSDA (.gcc_except_table)',
        '-fno-exceptions & Unwind Bloat',
        'LLVM CoroSplit',
        'HALO (Heap Allocation eLision)',
      ],
      slides: [
        {
          id: 'itanium-two-phase-ehframe-lsda',
          title: 'Itanium C++ ABI Two-Phase Unwinding: `.eh_frame` & LSDA',
          subtitle:
            'How "zero-cost" exceptions eliminate runtime `try` overhead by encoding stack restoration and catch tables off-line',
          tag: 'Internals · Exception ABI',
          fragments: 2,
          takeaway:
            'Zero-cost exceptions emit zero setup instructions on `try` entry; on `throw`, `_Unwind_RaiseException` runs Phase 1 (Search via `.eh_frame` + LSDA) and Phase 2 (Cleanup destructors + landing pad jump).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SequenceDiagram
                title="Itanium C++ ABI `_Unwind_RaiseException` Two-Phase Protocol"
                actors={[
                  { id: 'thr', label: 'throw Err{}', sublabel: '__cxa_throw' },
                  { id: 'unw', label: 'libunwind / libgcc', sublabel: '.eh_frame FDEs' },
                  { id: 'pers', label: '__gxx_personality_v0', sublabel: 'LSDA Table' },
                  { id: 'pad', label: 'Landing Pads', sublabel: 'Cleanup / Catch' },
                ]}
                steps={[
                  {
                    from: 'thr',
                    to: 'unw',
                    label: 'Phase 1 (Search): _Unwind_RaiseException',
                    detail: 'Walks return PCs top-down without mutating user stack or running destructors.',
                    cost: 'Read-only walk',
                  },
                  {
                    from: 'unw',
                    to: 'pers',
                    label: 'Binary-search FDE -> query LSDA for PC',
                    detail: 'DWARF CFI bytecode virtualizes SP/callee-saved regs; personality checks if call site has matching catch type.',
                    cost: 'CFI eval',
                  },
                  {
                    from: 'pers',
                    to: 'unw',
                    label: 'Catch handler found in outer() -> _URC_HANDLER_FOUND',
                    detail: 'Stops Phase 1. If NO frame catches, calls std::terminate() immediately with intact stack for core dump!',
                    cost: 'Stop Search',
                  },
                  {
                    from: 'unw',
                    to: 'pad',
                    label: 'Phase 2 (Cleanup): Jump to each ~Guard() landing pad',
                    detail: 'Re-walks frames from thrower up to outer(), installing register context and running RAII destructors -> _Unwind_Resume.',
                    cost: '2nd walk + jump',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. `.eh_frame` (CIE + FDE)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Contains a Common Information Entry (CIE) plus one Frame Description Entry
                      (FDE) per function. Each FDE encodes a tiny DWARF state machine mapping any
                      instruction address <code>PC</code> to the Canonical Frame Address (
                      <code>CFA</code>) and saved register offsets (<code>rbx, r12–r15, rbp</code>).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. LSDA (`.gcc_except_table`)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      The Language-Specific Data Area maps every throwing <code>call</code> PC range
                      to a <strong>Landing Pad</strong> address and an action record chain (RAII
                      cleanup vs. <code>catch (Type&amp;)</code> RTTI pointer). LLVM uses{' '}
                      <code>invoke</code> / <code>landingpad</code> IR instructions to model this!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Notice why LLVM IR separates <code>call</code> (cannot unwind) from{' '}
              <code>invoke ... to label %normal unwind label %lpad</code>: any exception thrown
              inside <code>invoke</code> jumps immediately along the unwind edge to{' '}
              <code>%lpad</code>, preventing unsafe code motion across potential unwind exits!
            </p>
          ),
          references: [
            {
              label: 'Itanium C++ ABI: Exception Handling Specification (Level I & II)',
              authors: 'CodeSourcery / Itanium ABI Working Group',
              venue: 'Itanium C++ ABI Standard',
              year: 2001,
              note: 'Specifies _Unwind_RaiseException two-phase search/cleanup and LSDA personality routines.',
            },
          ],
          terms: ['Itanium ABI Two-Phase Unwinding', '.eh_frame & LSDA (.gcc_except_table)'],
        },
        {
          id: 'unwind-bloat-vs-fno-exceptions',
          title: 'Unwind-Table Bloat & Code-Motion Penalties vs. `-fno-exceptions`',
          subtitle:
            'Why "zero-cost" exceptions still inflate `.rodata`/`.eh_frame` by 10–25%, inhibit optimization, and stall on `throw`',
          tag: 'Internals · Trade-Off Analysis',
          fragments: 2,
          takeaway:
            'Exception tables add 10–25% binary/page bloat, restrict code motion and tail calls across throwing `invoke` edges, and cost ~2–10 µs per thrown exception; `-fno-exceptions` recovers both size and ILP.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Typical Binary Footprint & Error-Path Cost: C++ Exceptions vs. Expected<T,E>"
                defaultScale="log"
                items={[
                  {
                    label: 'Happy-path `try` entry cost',
                    sublabel: 'Table-driven `.eh_frame` + LSDA executes 0 setup instructions',
                    value: 0.1,
                    displayValue: '0 instructions',
                    tone: 'ok',
                  },
                  {
                    label: 'Expected<T, E> branch error return',
                    sublabel: '1 conditional jump (`test/jz`) + inline error code return',
                    value: 2,
                    displayValue: '~1–3 ns',
                    tone: 'ok',
                  },
                  {
                    label: 'C++ `throw` + Two-Phase Unwind',
                    sublabel: 'FDE binary search + DWARF CFI eval x2 + glibc dl_iterate_phdr / cache miss',
                    value: 4500,
                    displayValue: '~1,500–10,000 ns!',
                    tone: 'danger',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Size Bloat &amp; Compiler Constraints</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Even if a binary never throws at runtime, `.eh_frame` + `.gcc_except_table`
                      consume <strong>10–25% of ELF binary size</strong> (often larger than{' '}
                      <code>.text</code> in heavy template C++!). Worse, every non-<code>noexcept</code>{' '}
                      call inside a <code>try</code> or RAII scope becomes an <code>invoke</code>{' '}
                      branch—blocking tail-call optimization and keeping values live in landing pads!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why LLVM/Embedded/Kernels Use `-fno-exceptions`
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Building with <code>-fno-exceptions</code> (and{' '}
                      <code>-fno-asynchronous-unwind-tables</code> when backtraces use frame
                      pointers) eliminates <code>.gcc_except_table</code> completely, turns{' '}
                      <code>invoke</code> back into clean <code>call</code>, unlocks tail calls, and
                      favors deterministic <code>std::expected&lt;T, E&gt;</code> /{' '}
                      <code>Result&lt;T, E&gt;</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="production" title="Don't Forget `noexcept` on Move Constructors!">
                If exceptions ARE enabled, forgetting <code>noexcept</code> on a class&apos;s move
                constructor forces <code>std::vector::push_back</code> to <strong>copy</strong>{' '}
                instead of move during reallocation to uphold the strong exception guarantee!
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Note the difference between <code>-fno-exceptions</code> and{' '}
              <code>-fno-unwind-tables</code>: <code>-fno-exceptions</code> removes LSDA catch
              metadata (<code>.gcc_except_table</code>), whereas on x86-64 System V ABI{' '}
              <code>.eh_frame</code> unwind tables are STILL emitted by default for{' '}
              <code>backtrace()</code> / C interoperability unless{' '}
              <code>-fno-asynchronous-unwind-tables</code> is also passed!
            </p>
          ),
          terms: ['-fno-exceptions & Unwind Bloat'],
        },
        {
          id: 'llvm-corosplit-and-halo',
          title: 'Stackless Coroutines (`LLVM CoroSplit`) & HALO Heap-Elision Cliffs',
          subtitle:
            'Compiling `co_await` into a switch-based state machine and understanding when Heap Allocation Elision (HALO) succeeds or falls off a cliff',
          tag: 'Internals · Coroutine Lowering',
          fragments: 0,
          takeaway:
            '`LLVM CoroSplit` splits coroutines at suspend points into a Ramp function, `f.resume()` state machine, and `{resume, destroy, idx, locals}` frame; HALO stack-promotes the frame only when inlined and non-escaping.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CoroSplitHaloSvg />
              <CodeWalkthrough
                title="LLVM Coroutine Intrinsics Before & After `CoroSplit`"
                filename="coro_split_ir.c"
                language="c"
                code={`// Conceptual lowered C equivalent of LLVM CoroSplit output:
struct f_frame {
  void (*resume)(struct f_frame *);   // ABI slot 0 (std::coroutine_handle)
  void (*destroy)(struct f_frame *);  // ABI slot 1
  int suspend_idx;                    // Current state: 0=start, 1=after g()
  int x;                              // Spilled local live across co_await!
};

void f_resume(struct f_frame *fr) {
  switch (fr->suspend_idx) {
    case 0: fr->suspend_idx = 1; if (await_g_suspends(fr)) return; /* fallthru */
    case 1: int y = read_g_result(); complete_promise(fr->x + y);
  }
}`}
                steps={[
                  {
                    title: 'Uniform Coroutine Handle ABI',
                    lines: [2, 3, 4],
                    tag: 'Frame Header',
                    explanation:
                      'Every C++20/LLVM coroutine frame begins with `{resume_fn, destroy_fn}` so `std::coroutine_handle<>::resume()` is just an indirect call to `*(void(**)(void*))handle`!',
                  },
                  {
                    title: 'Cross-Suspend Register Spilling',
                    lines: [5, 6],
                    tag: 'CoroFrame',
                    explanation:
                      'Any variable live across a `co_await` (`x`) is placed in the frame struct; variables used only between suspends stay on the ephemeral CPU stack/registers.',
                  },
                  {
                    title: 'State-Machine Resume Switch',
                    lines: [9, 10, 11, 12],
                    tag: 'CoroSplit',
                    explanation:
                      'Suspending updates `suspend_idx` and returns to the caller; calling `resume()` jumps straight back to `case 1`.',
                  },
                ]}
              />
              <Callout kind="pitfall" title="HALO Heap-Elision Cliffs in Production">
                <strong>HALO</strong> (<code>CoroElide</code>) replaces{' '}
                <code>@llvm.coro.alloc</code> with a caller stack <code>alloca</code> ONLY if:
                (1) the coroutine&apos;s Ramp function is inlined into its caller, and (2) the
                caller proves <code>coro.destroy()</code> dominates every return path with no
                escape. Separate compilation without ThinLTO, storing tasks in a{' '}
                <code>std::vector</code>, or dispatching onto a thread pool immediately triggers the{' '}
                <strong>heap-elision cliff</strong>—falling back to <code>operator new</code>!
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Note why <code>CoroSplit</code> runs during the CGSCC middle-end pass (after initial
              scalar simplification, before final codegen): we want dead code removed BEFORE
              deciding which locals are live across suspension points (minimizing frame bytes!),
              yet we must split BEFORE register allocation so each sub-function (<code>ramp</code>,{' '}
              <code>resume</code>, <code>destroy</code>) gets independent registers.
            </p>
          ),
          references: [
            {
              label: 'C++ Coroutines: Under the Covers (LLVM CoroSplit & HALO)',
              authors: 'Nishanov, G.',
              venue: 'CppCon / LLVM Dev Meeting (WG21 P0981R0)',
              year: 2018,
              note: 'Details LLVM coroutine intrinsics, CoroSplit frame layout, and HALO heap allocation elision.',
            },
          ],
          terms: ['LLVM CoroSplit', 'HALO (Heap Allocation eLision)'],
        },
        {
          id: 'check-ch8-2-1',
          title: 'Diagnostic Check: Two-Phase Unwinding & Coroutine HALO Cliffs',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.2.1',
          fragments: 0,
          takeaway:
            'Itanium ABI walks `.eh_frame` + LSDA in two phases (Search then Cleanup); LLVM CoroSplit stores cross-suspend locals in a frame that HALO stack-promotes only when inlined and non-escaping.',
          visual: (
            <CheckQuestion
              scenario="An engineer writes a microbenchmark where `sync_wait(compute_async(x))` runs with zero `malloc` calls, then refactors it to push 100 `compute_async(x)` tasks into `std::vector<Task<int>>` for concurrent `epoll` execution—causing `operator new` allocations to spike."
              prompt="Why did `operator new` suddenly appear after moving the tasks into `std::vector`?"
              options={[
                {
                  id: 'a',
                  label: 'Moving the task into `std::vector` pushed the coroutine lifetime past the caller frame, breaking HALO escape preconditions so `CoroElide` fell back to heap `operator new`',
                  detail: 'HALO requires the coroutine\'s ramp to inline AND its frame lifetime to be strictly bounded without escaping.',
                },
                {
                  id: 'b',
                  label: '`std::vector` disables `.eh_frame` generation, forcing LLVM to heap-allocate landing pads',
                  detail: 'Exception unwinding metadata shares the coroutine heap frame.',
                },
                {
                  id: 'c',
                  label: 'Stackless coroutines always allocate a 64 KiB OS stack inside `std::vector`',
                  detail: 'C++20 coroutines are stackful fibers once stored in containers.',
                },
                {
                  id: 'd',
                  label: 'The compiler only applies `CoroSplit` when a coroutine is stored in a container',
                  detail: '`sync_wait` runs without `CoroSplit` state machines.',
                },
              ]}
              correctId="a"
              explanation="In `sync_wait(compute_async(x))`, `compute_async`'s ramp was inlined and its handle destroyed before `sync_wait` returned—allowing LLVM's `CoroElide` (HALO) to allocate the `{resume, destroy, idx, locals}` frame on the caller's stack. Once stored in `std::vector<Task<int>>`, the coroutine frame outlives/escapes the loop iteration dynamically, so HALO cannot prove a bounded stack lifetime and falls back to `operator new`."
            />
          ),
          notes: (
            <p>
              Section 8.2.2 now covers 2024–2026 SOTA (<code>SFrame</code> compact unwinding and
              coroutine <strong>symmetric transfer</strong>), real <code>readelf</code> audits, and
              the interactive <code>LinkingCoroLoweringLab</code>!
            </p>
          ),
        },
      ],
    },
    {
      id: 'sframe-symmetric-transfer-readelf-and-lab',
      number: '8.2.2',
      title: '2024–2026 SOTA (SFrame & Symmetric Transfer), readelf Audits & Lab',
      depth: 'sota',
      summary:
        'Study 2024–2026 SFrame fast stack unwinding and `musttail` symmetric transfer for coroutines, run production `readelf` `.eh_frame` / `.plt` audits, and explore all four presets in LinkingCoroLoweringLab.',
      prerequisites: ['Section 8.2.1 (Two-Phase Unwinding & LLVM CoroSplit/HALO)'],
      terms: ['SFrame (.sframe)', 'Symmetric Transfer (musttail)', 'readelf .eh_frame Audit'],
      slides: [
        {
          id: 'sota-sframe-and-symmetric-transfer',
          title: '2024–2026 SOTA: `SFrame` Unwinding & Coroutine Symmetric Transfer',
          subtitle:
            'Replacing slow DWARF CFI bytecode interpretation with flat `.sframe` offsets, and eliminating $O(N)$ coroutine stack overflow via `musttail`',
          tag: 'SOTA · 2024–2026 Toolchains',
          fragments: 2,
          takeaway:
            'GNU `.sframe` enables kernel/profiler O(1) stack unwinding without frame pointers or DWARF interpreters; symmetric transfer uses `musttail` jumps between coroutine handles to maintain O(1) stack depth.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SFrameVsEhFrameSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. GNU `SFrame` (Binutils 2.40+ / Linux Perf)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Forcing <code>-fno-omit-frame-pointer</code> across all binaries costs
                      registers/instructions, yet interpreting full DWARF <code>.eh_frame</code>{' '}
                      bytecode inside Linux NMI/<code>perf</code> handlers is too complex and slow.{' '}
                      <strong>SFrame</strong> (<code>.sframe</code> section via{' '}
                      <code>-Wa,--gsframe</code>) stores compact, sorted Frame Row Entries giving
                      direct <code>CFA</code>, <code>RA</code>, and <code>FP</code> offsets—enabling
                      fast, safe, kernel-space unwinding!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Symmetric Transfer (`musttail` Tail-Call Chains)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In naive async loops, resuming coroutine <code>A</code> synchronously resumes{' '}
                      <code>B</code>, which resumes <code>A</code>—growing the OS call stack{' '}
                      <code>O(N)</code> until <code>SIGSEGV</code>! C++20{' '}
                      <strong>symmetric transfer</strong> lets <code>await_suspend()</code> return
                      the next <code>std::coroutine_handle&lt;&gt;</code>, which LLVM lowers to a{' '}
                      <code>musttail</code> jump (<code>jmp *(%rax)</code>) reusing a single stack
                      frame indefinitely!
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="research" title="Why `musttail` Requires Identical Calling Signatures">
                Because LLVM&apos;s <code>CoroSplit</code> enforces a uniform{' '}
                <code>void(void* frame)</code> signature across all coroutine <code>.resume()</code>{' '}
                functions, x86-64 / AArch64 backends can legally emit sibling tail-jumps (
                <code>jmp</code> / <code>br</code>) with zero stack growth—even across separate
                translation units!
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Note that in debug builds (<code>-O0</code>), compilers historically disabled tail-call
              optimization, which could still overflow stacks on deep coroutine loops unless{' '}
              <code>[[clang::musttail]]</code> / LLVM&apos;s mandatory <code>musttail</code> IR tag
              is preserved at <code>-O0</code> (fixed in modern Clang/LLVM!).
            </p>
          ),
          references: [
            {
              label: 'GNU SFrame Format Specification (Binutils 2.41–2.43 / Linux Kernel RFC)',
              authors: 'Sardar, I. / GNU Binutils Contributors',
              venue: 'sourceware.org/binutils SFrame Spec',
              year: 2024,
              note: 'Defines compact sorted Frame Row Entries (FRE) for fast async/kernel unwinding without DWARF.',
            },
            {
              label: 'C++ Extensions for Coroutines: Symmetric Transfer (P0913R0)',
              authors: 'Nishanov, G. & Baker, L.',
              venue: 'ISO C++ Standards Committee (C++20)',
              year: 2018,
              note: 'Standardizes returning coroutine_handle<> from await_suspend for O(1) tail-call resumption.',
            },
          ],
          terms: ['SFrame (.sframe)', 'Symmetric Transfer (musttail)'],
        },
        {
          id: 'prod-readelf-ehframe-audit',
          title: 'Staff Prod Forensics: Auditing `.eh_frame`, `.plt` & GC Sections with `readelf`',
          subtitle:
            'Inspecting section bloat, verifying relocation/PLT hardening, and decoding DWARF FDE unwind records in production ELF binaries',
          tag: 'Production · ELF Forensics',
          fragments: 2,
          takeaway:
            'Use `readelf -S`, `readelf --debug-dump=frames-interp`, and `readelf -d` to audit `.eh_frame`/LSDA bloat, confirm Full RELRO (`BIND_NOW`), and verify `--gc-sections` stripping.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CodeWalkthrough
                title="Production ELF Audit: Section Sizes, .eh_frame FDEs & RELRO/PLT Verification"
                filename="audit_elf_binary.sh"
                language="bash"
                code={`# 1. Measure .text vs .eh_frame vs .gcc_except_table bloat:
readelf -SW ./service | grep -E 'Name|\\.text|\\.eh_frame|\\.gcc_except|\\.plt|\\.got'

# 2. Decode interpreted DWARF Call Frame Information (.eh_frame FDEs):
readelf --debug-dump=frames-interp ./service | head -n 30
# Shows CFA=rsp+8, rbx=[cfa-16], rbp=[cfa-24] per PC range!

# 3. Verify Full RELRO (BIND_NOW) and check if .plt stubs remain:
readelf -d ./service | grep -E 'BIND_NOW|FLAGS'
objdump -d -j .plt ./service | head -n 20

# 4. Log exact sections reclaimed by linker dead-code GC:
clang++ -ffunction-sections -fdata-sections -fuse-ld=lld \\
  -Wl,--gc-sections -Wl,--print-gc-sections main.o util.o -o service`}
                steps={[
                  {
                    title: 'Audit Section Size Ratios',
                    lines: [2],
                    tag: 'readelf -SW',
                    explanation:
                      'Checks whether `.eh_frame` + `.gcc_except_table` exceed 15–25% of `.text`, signaling heavy template unwind metadata bloat.',
                  },
                  {
                    title: 'Inspect Interpreted FDE Rules',
                    lines: [5, 6],
                    tag: 'frames-interp',
                    explanation:
                      'Decodes the DWARF CFA state machine for each function so you can verify prologue/epilogue unwind correctness (e.g., after hand-written asm or BOLT!).',
                  },
                  {
                    title: 'Verify RELRO & PLT Posture',
                    lines: [9, 10],
                    tag: 'Security Check',
                    explanation:
                      '`BIND_NOW` + `GNU_RELRO` segment confirms GOT is read-only at runtime; empty/absent `.plt` confirms `-fno-plt` succeeded.',
                  },
                  {
                    title: 'Inspect Reclaimed Dead Sections',
                    lines: [13, 14],
                    tag: '--gc-sections',
                    explanation:
                      '`--print-gc-sections` prints every unreachable `.text.*` and `.rodata.*` stripped from the final ELF binary.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Diagnosing Silent `perf` Broken Stacks</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      If flamegraphs show truncated <code>[unknown]</code> frames, run{' '}
                      <code>readelf --debug-dump=frames-interp</code> on your binary/JIT DSO: missing
                      or malformed <code>.eh_frame</code> CFI (or missing <code>-fno-omit-frame-pointer</code>{' '}
                      when using FP unwinding) breaks stack walks!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Sizing Rule for Embedded &amp; Edge Binaries
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Combining <code>-ffunction-sections -fdata-sections -Wl,--gc-sections</code>,{' '}
                      <code>-Wl,--icf=safe</code>, and <code>-fno-exceptions</code> regularly trims{' '}
                      <strong>20–40%</strong> off C++ service and edge firmware ELF footprints
                      with zero runtime slowdown!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              For cross-checking binary size attribution down to individual C++ symbols and
              sections (`.eh_frame` vs. `.debug_*` vs. `.text`), Google&apos;s{' '}
              <code>bloaty</code> (<code>bloaty ./service -d sections,symbols</code>) pairs
              naturally with <code>readelf</code>!
            </p>
          ),
          terms: ['readelf .eh_frame Audit'],
        },
        {
          id: 'linking-coro-lowering-lab',
          title: 'Interactive Lab: PIC/GOT/PLT, --gc-sections, .eh_frame & CoroSplit',
          subtitle:
            'Predict → Observe → Explain (POE) across lazy PLT resolution vs. -fno-plt, COMDAT/section GC, two-phase unwinding & HALO coroutine cliffs',
          tag: 'Interactive Lab · POE',
          fragments: 0,
          takeaway:
            'Linking, exception unwinding, and stackless coroutine lowering bridge SSA codegen to safe, compact OS ELF execution.',
          visual: <LinkingCoroLoweringLab />,
          notes: (
            <p>
              Run all four presets starting at <strong>0. Predict</strong>: trace lazy PLT Call #1
              vs. Call #2 and `-fno-plt` (Preset 1), COMDAT + `--gc-sections` + `lld`/`mold` (Preset
              2), Itanium two-phase unwinding (Preset 3), and `CoroSplit` + HALO vs. symmetric
              transfer (Preset 4).
            </p>
          ),
        },
        {
          id: 'check-ch8-2-2',
          title: 'Diagnostic Check: Symmetric Transfer, SFrame & readelf Audits',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.2.2',
          fragments: 0,
          takeaway:
            'Symmetric transfer uses `musttail` jumps to keep coroutine chains O(1) stack depth; `.sframe` provides flat fixed-offset unwinding orders of magnitude faster and simpler than DWARF CFI.',
          visual: (
            <CheckQuestion
              scenario="A high-concurrency C++20 async engine crashes with a stack overflow (`SIGSEGV`) after chaining 100,000 synchronous `co_await` iterations, and concurrently `perf` profiling shows heavy CPU spent unwinding frames without `-fno-omit-frame-pointer`."
              prompt="Which pair of fixes addresses BOTH the coroutine stack overflow and fast FP-free unwinding?"
              options={[
                {
                  id: 'a',
                  label: 'Compile with `-fno-exceptions` and `-Wl,--icf=all`',
                  detail: 'Identical Code Folding removes stack frames from coroutine resume stubs.',
                },
                {
                  id: 'b',
                  label: 'Replace `lld` with `mold` and enable `-fno-plt`',
                  detail: 'Parallel linking eliminates recursive `await_suspend` frames.',
                },
                {
                  id: 'c',
                  label: 'Force lazy PLT binding so `.got.plt` trampolines reset `RSP` on every `co_await`',
                  detail: '`_dl_runtime_resolve` clears the coroutine call stack periodically.',
                },
                {
                  id: 'd',
                  label: 'Return `std::coroutine_handle<>` from `await_suspend` (symmetric transfer / `musttail` jump) and emit `.sframe` (`-Wa,--gsframe`) for flat O(1) unwinding',
                  detail: 'Symmetric transfer compiles chained resumptions into `jmp` tail calls (O(1) stack), while SFrame replaces DWARF CFI bytecode for fast unwinding.',
                },
              ]}
              correctId="d"
              explanation="When `await_suspend` returns `void` and manually calls `next.resume()`, each hop pushes a new stack frame—overflowing the stack at ~100K synchronous completions. Symmetric transfer returns `next` (`std::coroutine_handle<>`) so LLVM emits a `musttail` jump (constant O(1) stack). Meanwhile, `.sframe` encodes flat fixed CFA/RA/FP offsets so unwinders avoid slow DWARF `.eh_frame` bytecode interpretation even without frame pointers."
            />
          ),
          notes: (
            <p>
              With Object Emission, Relocations, Parallel Linking, Exceptions, and Coroutines
              mastered, you are ready for{' '}
              <strong>
                Chapter 9: Equality Saturation (E-Graphs), Superoptimization &amp; Formal
                Verification
              </strong>
              —where we solve the phase-ordering paradox and formally verify that compiler passes
              never introduce silent miscompilations!
            </p>
          ),
        },
      ],
    },
  ],
};
