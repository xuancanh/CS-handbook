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
        LLVM CoroSplit Lowering &amp; HALO (Heap Allocation Elision Optimization)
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
        x lives across suspend!
      </text>

      {/* Middle: CoroSplit Output */}
      <rect x="278" y="48" width="268" height="168" rx="9" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="412" y="70" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--purple)">
        CoroSplit Lowered Machine
      </text>
      <rect x="294" y="84" width="236" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="412" y="102" textAnchor="middle" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Frame: {'{resume, destroy, promise, idx, x}'}
      </text>
      <text x="412" y="118" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        2-ptr ABI header + promise + live locals
      </text>

      <rect x="294" y="140" width="236" height="60" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="412" y="160" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        f.resume(frame*) / f.destroy(frame*)
      </text>
      <text x="412" y="178" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        switch(frame-&gt;idx) jumps directly
      </text>
      <text x="412" y="192" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        to post-co_await continuation!
      </text>

      {/* Right: HALO Decision */}
      <rect x="586" y="48" width="230" height="78" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="701" y="70" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        HALO Fires (Local Lifetime)
      </text>
      <text x="701" y="92" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        coro.alloc -&gt; caller alloca!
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
        Falls back to operator new!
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
        2024–2026 SOTA: .sframe Fast Stack Unwinding vs. DWARF .eh_frame
      </text>

      <rect x="24" y="48" width="386" height="156" rx="9" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="40" y="70" fontSize="9.6" fontWeight="700" fill="var(--warn)">
        Legacy .eh_frame (DWARF CFI Bytecode)
      </text>
      <text x="40" y="96" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        1. Binary search CIE/FDE table for PC
      </text>
      <text x="40" y="118" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        2. Allocate state machine stack &amp; execute opcodes
      </text>
      <text x="40" y="140" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        3. Unwind ALL registers even for perf backtrace
      </text>
      <text x="40" y="172" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Unsafe in NMI/kernel async context; 10-20% size!
      </text>

      <rect x="430" y="48" width="386" height="156" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="446" y="70" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        GNU .sframe (-Wa,--gsframe / ld --sframe)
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
    'Decode Itanium C++ ABI two-phase stack unwinding (.eh_frame + LSDA) and unwind-table bloat vs. -fno-exceptions; trace LLVM CoroSplit stackless coroutine lowering, HALO heap elision, and heap-elision cliffs; examine 2024–2026 SFrame unwinding and symmetric transfer; audit binaries with readelf; and practice in LinkingCoroLoweringLab.',
  status: 'ready',
  sections: [
    {
      id: 'itanium-ehframe-lsda-and-corosplit',
      number: '8.2.1',
      title: 'Two-Phase Unwinding (.eh_frame / LSDA), Unwind Bloat & CoroSplit / HALO',
      depth: 'internals',
      summary:
        'Trace how Itanium C++ ABI exception handling achieves zero happy-path instructions via .eh_frame + LSDA tables, weigh table bloat against -fno-exceptions, and lower stackless coroutines via LLVM CoroSplit and HALO.',
      prerequisites: ['Section 8.1.2 (PIC, GOT, PLT & Parallel Linkers)'],
      terms: [
        'Itanium ABI Two-Phase Unwinding',
        '.eh_frame & LSDA (.gcc_except_table)',
        '-fno-exceptions & Unwind Bloat',
        'LLVM CoroSplit',
        'HALO (Heap Allocation Elision)',
      ],
      slides: [
        {
          id: 'itanium-two-phase-ehframe-lsda',
          title: 'Itanium C++ ABI Two-Phase Unwinding: .eh_frame & LSDA',
          subtitle:
            'How zero-cost exceptions eliminate runtime try overhead by encoding stack restoration and catch tables off-line',
          tag: 'Internals · Exception ABI',
          fragments: 2,
          takeaway:
            'Zero-cost exceptions emit zero setup instructions on try entry; on throw, _Unwind_RaiseException runs Phase 1 (Search via .eh_frame + LSDA) and Phase 2 (Cleanup destructors + landing pad jump).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SequenceDiagram
                title="Itanium C++ ABI _Unwind_RaiseException Two-Phase Protocol"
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
                    <div className="panel-box-title">1. .eh_frame &amp; DWARF CFI (CIE + FDE)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      The <strong>Itanium C++ ABI</strong> defines the standard exception unwinding
                      protocol on Linux/x86-64. <strong>.eh_frame</strong> stores a shared Common
                      Information Entry (CIE) plus one Frame Description Entry (FDE) per function.
                      Each FDE holds <strong>DWARF CFI</strong> (Call Frame Information) bytecode
                      mapping any <code>PC</code> to the stack frame base (<code>CFA</code>,
                      Canonical Frame Address) and saved registers (<code>rbx, r12–r15, rbp</code>).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. LSDA (.gcc_except_table) &amp; Landing Pads
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      The <strong>LSDA</strong> (Language-Specific Data Area) maps every throwing{' '}
                      <code>call</code> PC range to a <strong>landing pad</strong> (a hidden block
                      of code that runs local destructors or enters a <code>catch</code> handler)
                      plus an action list of exception type pointers checked by the language
                      personality routine (<code>__gxx_personality_v0</code>).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                &ldquo;Zero-cost exceptions&rdquo; sound magical, but the name really means{' '}
                <em>zero runtime instructions on the happy path when nothing throws</em>. Older
                designs pushed a hidden record onto a thread-local linked list every time code
                entered a <code>try</code> block (similar to <code>setjmp</code>). By contrast, the{' '}
                <strong>Itanium C++ ABI</strong> moves all bookkeeping into read-only side tables
                baked into the ELF binary: <code>.eh_frame</code> (telling the unwinder how to
                restore registers and step to the caller) and the <strong>LSDA</strong> inside{' '}
                <code>.gcc_except_table</code> (telling the language runtime which{' '}
                <strong>landing pad</strong> handles a throw from a given call site).
              </p>
              <p>
                Follow the sequence diagram top-to-bottom to see why throwing runs in{' '}
                <strong>two phases</strong>. In <strong>Phase 1 (Search)</strong>,{' '}
                <code>_Unwind_RaiseException</code> walks up the call stack <em>read-only</em>: for
                each return address, it binary-searches <code>.eh_frame</code> for the matching FDE,
                evaluates <strong>DWARF CFI</strong> bytecode to reconstruct the caller&apos;s
                registers, and asks <code>__gxx_personality_v0</code> to check the LSDA for a
                matching <code>catch</code>. Why not run destructors immediately? Because if no
                frame catches the exception, C++ calls <code>std::terminate()</code> with the
                original crashing stack completely intact for core-dump debugging! Once a handler is
                found, <strong>Phase 2 (Cleanup)</strong> walks from the throw site up to the
                catching frame a second time, jumping into each intermediate function&apos;s landing
                pad to run RAII destructors (like <code>~Guard()</code>) before resuming via{' '}
                <code>_Unwind_Resume</code>. Inside LLVM IR, this is why throwing calls use{' '}
                <code>invoke ... to label %normal unwind label %lpad</code> instead of plain{' '}
                <code>call</code>: the optimizer must not hoist side effects across potential unwind
                edges!
              </p>
            </div>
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
          title: 'Unwind-Table Bloat & Code-Motion Penalties vs. -fno-exceptions',
          subtitle:
            'Why zero-cost exceptions still inflate .eh_frame/.gcc_except_table by 10–25%, inhibit optimization, and stall on throw',
          tag: 'Internals · Trade-Off Analysis',
          fragments: 2,
          takeaway:
            'Exception tables add 10–25% binary/page bloat, restrict code motion and tail calls across throwing invoke edges, and cost ~2–10 microseconds per thrown exception; -fno-exceptions recovers both size and ILP.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Typical Binary Footprint & Error-Path Cost: C++ Exceptions vs. Expected<T,E>"
                defaultScale="log"
                items={[
                  {
                    label: 'Happy-path try entry cost',
                    sublabel: 'Table-driven .eh_frame + LSDA executes 0 setup instructions',
                    value: 0.1,
                    displayValue: '0 instructions',
                    tone: 'ok',
                  },
                  {
                    label: 'Expected<T, E> branch error return',
                    sublabel: '1 conditional jump (test/jz) + inline error code return',
                    value: 2,
                    displayValue: '~1–3 ns',
                    tone: 'ok',
                  },
                  {
                    label: 'C++ throw + Two-Phase Unwind',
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
                      Even if a binary never throws at runtime, <code>.eh_frame</code> +{' '}
                      <code>.gcc_except_table</code> consume <strong>10–25% of ELF binary size</strong>{' '}
                      (often larger than <code>.text</code> in heavy template C++!). Worse, every
                      non-<code>noexcept</code> call inside an RAII scope becomes an{' '}
                      <code>invoke</code> branch—blocking tail-call optimization and keeping values
                      live across landing pads.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why LLVM/Embedded/Kernels Use -fno-exceptions
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Compiling with <strong>-fno-exceptions</strong> disables C++ throw/catch and
                      deletes <code>.gcc_except_table</code> completely, turns <code>invoke</code>{' '}
                      back into plain <code>call</code>, unlocks tail calls, and favors explicit{' '}
                      <code>std::expected&lt;T, E&gt;</code> / <code>Result&lt;T, E&gt;</code> value
                      returns with predictable 1–3 ns error paths!
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="production" title="Don't Forget noexcept on Move Constructors!">
                If exceptions ARE enabled, forgetting <code>noexcept</code> on a class&apos;s move
                constructor forces <code>std::vector::push_back</code> to <strong>copy</strong>{' '}
                instead of move during reallocation to uphold the strong exception guarantee!
              </Callout>
            </div>
          ),
          notes: (
            <div>
              <p>
                The logarithmic bar chart above reveals the true trade-off behind &ldquo;zero-cost&rdquo;
                exceptions. When no error occurs, entering a <code>try</code> block executes zero
                instructions—beating even a single conditional branch checking an error return code.
                When an error <em>does</em> occur, however, throwing is roughly{' '}
                <strong>1,000x to 5,000x slower</strong> than returning{' '}
                <code>std::expected&lt;T, E&gt;</code> (~1,500–10,000 ns vs. ~1–3 ns) because
                two-phase unwinding performs two stack walks, binary searches FDE tables, evaluates
                DWARF CFI bytecode, often touches cold DRAM pages, and in older glibc versions
                contends on a global mutex inside <code>dl_iterate_phdr</code>!
              </p>
              <p>
                Just as important is the hidden cost you pay even when you <em>never</em> throw:
                unwind tables inflate binary size by 10–25%, and every potentially throwing call
                inside a scope with local destructors splits the control-flow graph with an unwind
                edge to a landing pad. That constrains instruction scheduling, increases register
                pressure, and prevents tail-call elimination. Systems codebases like LLVM itself,
                embedded firmware, and OS kernels compile with <strong>-fno-exceptions</strong> to
                eliminate LSDA tables and restore simpler control flow. One subtle flag distinction:
                <code>-fno-exceptions</code> removes <code>.gcc_except_table</code> (catch/LSDA
                data), whereas on x86-64 Linux <code>.eh_frame</code> is <em>still</em> emitted by
                default so crash backtraces and C interoperability work—pass{' '}
                <code>-fno-asynchronous-unwind-tables</code> only if you explicitly do not need
                DWARF-based unwinding.
              </p>
            </div>
          ),
          terms: ['-fno-exceptions & Unwind Bloat'],
        },
        {
          id: 'llvm-corosplit-and-halo',
          title: 'Stackless Coroutines (LLVM CoroSplit) & HALO Heap-Elision Cliffs',
          subtitle:
            'Compiling co_await into a switch-based state machine and understanding when Heap Allocation Elision (HALO) succeeds or falls off a cliff',
          tag: 'Internals · Coroutine Lowering',
          fragments: 0,
          takeaway:
            'LLVM CoroSplit splits stackless coroutines at suspend points into a Ramp function, f.resume() state machine, and {resume, destroy, promise, idx, locals} frame; HALO stack-promotes the frame only when inlined and non-escaping.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CoroSplitHaloSvg />
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                  gap: '0.55rem',
                }}
              >
                <div className="panel-box" style={{ padding: '0.55rem 0.7rem', minWidth: 0 }}>
                  <div className="panel-box-title">Stackless Coroutine</div>
                  <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                    Unlike a thread or fiber (which allocates a dedicated multi-KB/MB OS stack), a{' '}
                    <strong>stackless coroutine</strong> pauses by simply returning to its caller.
                    Only variables live across <code>co_await</code> are saved in a tiny struct.
                  </p>
                </div>
                <div className="panel-box" style={{ padding: '0.55rem 0.7rem', minWidth: 0 }}>
                  <div className="panel-box-title">LLVM CoroSplit Frame</div>
                  <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                    <strong>CoroSplit</strong> rewrites the coroutine into a struct holding{' '}
                    <strong>resume</strong> and <strong>destroy</strong> function pointers, a{' '}
                    <strong>promise</strong> object (controls return/exception/suspend policy), the
                    suspend index, and spilled locals.
                  </p>
                </div>
                <div className="panel-box" style={{ padding: '0.55rem 0.7rem', minWidth: 0 }}>
                  <div className="panel-box-title">HALO (CoroElide)</div>
                  <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                    <strong>HALO</strong> (Heap Allocation Elision Optimization) replaces{' '}
                    <code>operator new</code> for the coroutine frame with a cheap caller stack{' '}
                    <code>alloca</code>—when escape analysis proves the frame cannot outlive its
                    caller.
                  </p>
                </div>
              </div>
              <CodeWalkthrough
                title="Conceptual Lowered C Equivalent of LLVM CoroSplit Output"
                filename="coro_split_ir.c"
                language="c"
                code={`// Conceptual lowered C equivalent of LLVM CoroSplit output:
struct f_frame {
  void (*resume)(struct f_frame *);   // ABI slot 0 (std::coroutine_handle)
  void (*destroy)(struct f_frame *);  // ABI slot 1
  struct task_promise promise;        // Return value / exception / policy
  int suspend_idx;                    // Current state: 0=start, 1=after g()
  int x;                              // Spilled local live across co_await!
};

void f_resume(struct f_frame *fr) {
  switch (fr->suspend_idx) {
    case 0: fr->suspend_idx = 1; if (await_g_suspends(fr)) return; /* fallthru */
    case 1: int y = read_g_result(); complete_promise(&fr->promise, fr->x + y);
  }
}`}
                steps={[
                  {
                    title: 'Uniform Coroutine Handle ABI',
                    lines: [2, 3, 4],
                    tag: 'Frame Header',
                    explanation:
                      'Every C++20/LLVM coroutine frame begins with {resume_fn, destroy_fn} so std::coroutine_handle<>::resume() is just an indirect call through slot 0 of the frame pointer!',
                  },
                  {
                    title: 'Promise & Cross-Suspend Spilling',
                    lines: [5, 6, 7],
                    tag: 'CoroFrame',
                    explanation:
                      'The promise stores co_return results and unhandled exceptions; any variable live across co_await (x) is placed in the frame struct, while temporary values stay in CPU registers.',
                  },
                  {
                    title: 'State-Machine Resume Switch',
                    lines: [10, 11, 12, 13],
                    tag: 'CoroSplit',
                    explanation:
                      'Suspending updates suspend_idx and returns to the caller; calling resume() jumps straight back to case 1 with x intact.',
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
            <div>
              <p>
                A regular function stores its local variables on the CPU call stack because the
                function runs to completion before returning. A <strong>stackless coroutine</strong>{' '}
                breaks that rule: at <code>co_await g()</code>, it pauses and returns control to its
                caller—popping its stack frame—yet later it must wake up with local variable{' '}
                <code>x</code> still intact! As shown in the purple box of the diagram above,{' '}
                <strong>LLVM CoroSplit</strong> solves this without allocating a separate megabyte
                OS stack. It outlines the function into three pieces: a <em>ramp</em> function that
                creates and initializes the coroutine frame, a <em>resume</em> state machine
                switching on <code>suspend_idx</code>, and a <em>destroy</em> routine for cleanup.
                Every frame starts with the same two function pointers (<code>resume</code> and{' '}
                <code>destroy</code>) so generic schedulers can drive any coroutine uniformly,
                followed by the <strong>promise</strong> object (which bridges{' '}
                <code>co_return</code> values and exceptions back to the caller), the integer state
                index, and only those local variables actually live across a suspension point.
              </p>
              <p>
                Timing inside the compiler pipeline is subtle: <code>CoroSplit</code> runs in the
                middle-end (CGSCC pass) <em>after</em> dead-code elimination and scalar
                simplification so useless locals are already gone (minimizing frame byte size!), yet{' '}
                <em>before</em> register allocation so the ramp, resume, and destroy functions each
                get clean independent registers. Finally, notice the green-vs-red fork on the right
                of the diagram: <strong>HALO</strong> (<code>CoroElide</code>) removes the heap{' '}
                <code>operator new</code> call by putting the frame on the caller&apos;s stack—but
                only if the ramp gets inlined and escape analysis proves destruction happens before
                the caller returns. Any escape (a container, virtual call, or un-inlined TU boundary)
                sends performance straight off the heap-elision cliff back to dynamic allocation.
              </p>
            </div>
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
          terms: ['LLVM CoroSplit', 'HALO (Heap Allocation Elision)'],
        },
        {
          id: 'check-ch8-2-1',
          title: 'Diagnostic Check: Two-Phase Unwinding & Coroutine HALO Cliffs',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.2.1',
          fragments: 0,
          takeaway:
            'Itanium ABI walks .eh_frame + LSDA in two phases (Search then Cleanup); LLVM CoroSplit stores cross-suspend locals in a frame that HALO stack-promotes only when inlined and non-escaping.',
          visual: (
            <CheckQuestion
              scenario="An engineer writes a microbenchmark where sync_wait(compute_async(x)) runs with zero malloc calls, then refactors it to push 100 compute_async(x) tasks into std::vector<Task<int>> for concurrent epoll execution—causing operator new allocations to spike."
              prompt="Why did operator new suddenly appear after moving the tasks into std::vector?"
              options={[
                {
                  id: 'a',
                  label: 'Moving the task into std::vector pushed the coroutine lifetime past the caller frame, breaking HALO escape preconditions so CoroElide fell back to heap operator new',
                  detail: 'HALO requires the coroutine\'s ramp to inline AND its frame lifetime to be strictly bounded without escaping.',
                },
                {
                  id: 'b',
                  label: 'std::vector disables .eh_frame generation, forcing LLVM to heap-allocate landing pads',
                  detail: 'Exception unwinding metadata shares the coroutine heap frame.',
                },
                {
                  id: 'c',
                  label: 'Stackless coroutines always allocate a 64 KiB OS stack inside std::vector',
                  detail: 'C++20 coroutines are stackful fibers once stored in containers.',
                },
                {
                  id: 'd',
                  label: 'The compiler only applies CoroSplit when a coroutine is stored in a container',
                  detail: 'sync_wait runs without CoroSplit state machines.',
                },
              ]}
              correctId="a"
              explanation="In sync_wait(compute_async(x)), compute_async's ramp was inlined and its handle destroyed before sync_wait returned—allowing LLVM's CoroElide (HALO) to allocate the {resume, destroy, promise, idx, locals} frame on the caller's stack. Once stored in std::vector<Task<int>>, the coroutine frame outlives and escapes the loop iteration dynamically, so HALO cannot prove a bounded stack lifetime and falls back to operator new."
            />
          ),
          notes: (
            <div>
              <p>
                Option <strong>(a)</strong> nails the classic HALO heap-elision cliff: in{' '}
                <code>sync_wait(compute_async(x))</code>, the coroutine starts, suspends, resumes,
                and is destroyed completely inside the caller&apos;s lifetime, so{' '}
                <code>CoroElide</code> safely replaces <code>operator new</code> with a stack{' '}
                <code>alloca</code>. Pushing tasks into a <code>std::vector</code> escapes the
                handle dynamically across iterations, breaking that proof. Options (b), (c), and (d)
                are misconceptions: exception metadata never shares a coroutine frame, C++20
                coroutines remain stackless even in containers, and <code>CoroSplit</code> always
                runs on coroutines regardless of storage. Next, Section 8.2.2 explores 2024–2026
                advances (<code>SFrame</code> and symmetric transfer), production{' '}
                <code>readelf</code> audits, and the interactive lab.
              </p>
            </div>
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
        'Study 2024–2026 SFrame fast stack unwinding and musttail symmetric transfer for coroutines, run production readelf .eh_frame / .plt audits, and explore all four presets in LinkingCoroLoweringLab.',
      prerequisites: ['Section 8.2.1 (Two-Phase Unwinding & LLVM CoroSplit/HALO)'],
      terms: ['SFrame (.sframe)', 'Symmetric Transfer (musttail)', 'readelf .eh_frame Audit'],
      slides: [
        {
          id: 'sota-sframe-and-symmetric-transfer',
          title: '2024–2026 SOTA: SFrame Unwinding & Coroutine Symmetric Transfer',
          subtitle:
            'Replacing slow DWARF CFI bytecode interpretation with flat .sframe offsets, and eliminating O(N) coroutine stack overflow via musttail',
          tag: 'SOTA · 2024–2026 Toolchains',
          fragments: 2,
          takeaway:
            'GNU .sframe enables kernel/profiler O(1) stack unwinding without frame pointers or DWARF interpreters; symmetric transfer uses musttail jumps between coroutine handles to maintain O(1) stack depth.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SFrameVsEhFrameSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. GNU SFrame (Binutils 2.40+ / Linux Perf)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Forcing <code>-fno-omit-frame-pointer</code> spends a register and prologue
                      instructions on every function, yet running a full DWARF{' '}
                      <code>.eh_frame</code> bytecode interpreter inside Linux kernel/NMI{' '}
                      <code>perf</code> handlers is too slow and complex. <strong>SFrame</strong>{' '}
                      (Simple Frame format in <code>.sframe</code> via <code>-Wa,--gsframe</code>)
                      stores sorted flat Frame Row Entries (FRE) holding direct <code>CFA</code>,{' '}
                      <code>RA</code> (return address), and <code>FP</code> offsets—enabling safe,
                      fast, O(1) per-frame unwinding!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Symmetric Transfer (musttail Tail-Call Chains)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In naive async loops, resuming coroutine <code>A</code> synchronously resumes{' '}
                      <code>B</code>, which resumes <code>A</code>—growing the OS call stack{' '}
                      <code>O(N)</code> until <code>SIGSEGV</code>! C++20{' '}
                      <strong>symmetric transfer</strong> lets <code>await_suspend()</code> return
                      the next <code>std::coroutine_handle&lt;&gt;</code>. LLVM lowers that return
                      with <strong>musttail</strong> (a mandatory sibling tail-call guarantee) into
                      a bare jump (<code>jmp *(%rax)</code>) that reuses one stack frame forever!
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="research" title="Why musttail Requires Identical Calling Signatures">
                Because LLVM&apos;s <code>CoroSplit</code> enforces a uniform{' '}
                <code>void(void* frame)</code> signature across all coroutine <code>.resume()</code>{' '}
                functions, x86-64 / AArch64 backends can legally emit sibling tail-jumps (
                <code>jmp</code> / <code>br</code>) with zero stack growth—even across separate
                translation units!
              </Callout>
            </div>
          ),
          notes: (
            <div>
              <p>
                This slide highlights two modern toolchain upgrades solving classic pain points from
                Sections 8.1 and 8.2. First, compare the two side-by-side panels in the{' '}
                <code>.sframe</code> diagram above. Profilers like Linux <code>perf</code> need to
                unwind call stacks tens of thousands of times per second inside interrupt context,
                where allocating memory or executing complex bytecode is forbidden. Frame pointers (
                <code>-fno-omit-frame-pointer</code>) make unwinding trivial, but cost a register
                and extra prologue/epilogue instructions everywhere. Traditional DWARF{' '}
                <code>.eh_frame</code> avoids frame pointers, yet requires a stateful bytecode
                interpreter and can consume 10–20% of binary size. <strong>SFrame</strong> strikes
                the sweet spot: it emits flat, sorted rows giving just the three numbers a stack
                walker needs (<code>CFA</code>, return address <code>RA</code>, and frame pointer{' '}
                <code>FP</code>), cutting metadata size by roughly 3x with zero interpreter loop!
              </p>
              <p>
                Second, look at <strong>symmetric transfer</strong> for stackless coroutines. If
                coroutine A&apos;s <code>await_suspend()</code> directly calls{' '}
                <code>B.resume()</code>, and B synchronously completes and calls{' '}
                <code>A.resume()</code>, each hop pushes a real CPU stack frame—crashing with a
                stack overflow after ~100,000 iterations! Returning the next{' '}
                <code>std::coroutine_handle&lt;&gt;</code> instead lets LLVM tag the dispatch with{' '}
                <strong>musttail</strong>, guaranteeing a direct <code>jmp</code> that reuses the
                same stack slot indefinitely. Note one historical pitfall: older compilers dropped
                tail calls at <code>-O0</code> debug builds, which could still overflow stacks;
                modern Clang/LLVM preserve mandatory <code>musttail</code> even without
                optimizations.
              </p>
            </div>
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
          title: 'Staff Prod Forensics: Auditing .eh_frame, .plt & GC Sections with readelf',
          subtitle:
            'Inspecting section bloat, verifying relocation/PLT hardening, and decoding DWARF FDE unwind records in production ELF binaries',
          tag: 'Production · ELF Forensics',
          fragments: 2,
          takeaway:
            'Use readelf -SW, readelf --debug-dump=frames-interp, and readelf -d to audit .eh_frame/LSDA bloat, confirm Full RELRO (BIND_NOW), and verify --gc-sections stripping.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
                <div className="panel-box-title">Tool Quick-Reference</div>
                <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  <strong>readelf</strong> (from GNU Binutils) inspects ELF headers, sections,
                  symbols, dynamic tags, and DWARF unwind tables directly from the binary without
                  running it. <strong>objdump -d</strong> disassembles machine instructions inside a
                  chosen section (such as <code>.plt</code>), and <strong>bloaty</strong> ranks
                  binary size by section or C++ symbol.
                </p>
              </div>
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
                      'Checks whether .eh_frame + .gcc_except_table exceed 15–25% of .text, signaling heavy template unwind metadata bloat.',
                  },
                  {
                    title: 'Inspect Interpreted FDE Rules',
                    lines: [5, 6],
                    tag: 'frames-interp',
                    explanation:
                      'Decodes the DWARF CFA state machine for each function so you can verify prologue/epilogue unwind correctness (e.g., after hand-written assembly or post-link optimizers).',
                  },
                  {
                    title: 'Verify RELRO & PLT Posture',
                    lines: [9, 10],
                    tag: 'Security Check',
                    explanation:
                      'BIND_NOW + GNU_RELRO segment confirms GOT is read-only at runtime; empty or absent .plt confirms -fno-plt succeeded.',
                  },
                  {
                    title: 'Inspect Reclaimed Dead Sections',
                    lines: [13, 14],
                    tag: '--gc-sections',
                    explanation:
                      '--print-gc-sections prints every unreachable .text.* and .rodata.* section stripped from the final ELF binary.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Diagnosing Silent perf Broken Stacks</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      If flamegraphs show truncated <code>[unknown]</code> frames, run{' '}
                      <code>readelf --debug-dump=frames-interp</code> on your binary or JIT library:
                      missing or malformed <code>.eh_frame</code> CFI (or omitting{' '}
                      <code>-fno-omit-frame-pointer</code> when using frame-pointer unwinding)
                      breaks stack walks!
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
                      <strong>20–40%</strong> off C++ service and edge firmware ELF footprints with
                      zero runtime slowdown!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                Every concept in this chapter is directly observable on real Linux binaries—you
                never have to take a compiler flag on faith. Walk through the four commands in{' '}
                <code>audit_elf_binary.sh</code> as a repeatable checklist whenever you investigate
                binary bloat, missing profiler stacks, or security audits. Command 1 (
                <code>readelf -SW</code>, where <code>-S</code> prints sections and <code>-W</code>{' '}
                prevents line truncation) compares the exact byte sizes of <code>.text</code>,{' '}
                <code>.eh_frame</code>, <code>.gcc_except_table</code>, <code>.plt</code>, and{' '}
                <code>.got</code>. Seeing <code>.eh_frame</code> plus{' '}
                <code>.gcc_except_table</code> rival <code>.text</code> is an immediate red flag
                for template-heavy C++.
              </p>
              <p>
                Command 2 (<code>--debug-dump=frames-interp</code>) runs the DWARF CFI interpreter
                inside <code>readelf</code> itself and prints a human-readable table showing how{' '}
                <code>CFA</code> and saved registers evolve instruction by instruction—invaluable
                when flamegraphs suddenly truncate at <code>[unknown]</code>. Command 3 checks the
                dynamic section (<code>readelf -d</code>) for <code>BIND_NOW</code> (confirming Full
                RELRO) and runs <code>objdump -d -j .plt</code> to verify whether{' '}
                <code>-fno-plt</code> eliminated PLT stubs. Command 4 logs every section reclaimed
                by <code>--gc-sections</code>; for deeper symbol-by-symbol attribution across{' '}
                <code>.eh_frame</code>, <code>.debug_*</code>, and <code>.text</code>, pair{' '}
                <code>readelf</code> with Google&apos;s{' '}
                <code>bloaty ./service -d sections,symbols</code>.
              </p>
            </div>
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
            'Linking, exception unwinding, and stackless coroutine lowering bridge machine codegen to safe, compact, observable ELF execution.',
          visual: <LinkingCoroLoweringLab />,
          notes: (
            <div>
              <p>
                Work through all four presets in order, always locking in a prediction at{' '}
                <strong>Step 0 (Predict)</strong> before advancing. In{' '}
                <strong>Preset 1 (PIC / GOT / PLT vs -fno-plt)</strong>, watch how{' '}
                <code>.got.plt[3]</code> initially bounces back into the PLT stub to trigger{' '}
                <code>_dl_runtime_resolve</code> on Call #1, then collapses to a 2-hop warm call on
                Call #2, and finally becomes a 1-hop read-only <code>call *GOT(%rip)</code> under{' '}
                <code>-fno-plt</code> + Full RELRO. In{' '}
                <strong>Preset 2 (--gc-sections &amp; COMDAT)</strong>, trace how COMDAT drops
                duplicate template instantiations before mark-sweep GC deletes unreachable{' '}
                <code>.text.*</code> sections and how <code>lld</code>/<code>mold</code> parallelize
                the pipeline.
              </p>
              <p>
                Then switch to <strong>Preset 3 (.eh_frame &amp; LSDA Unwind)</strong> to compare
                zero happy-path setup against the two-walk cost of throwing and see how{' '}
                <code>-fno-exceptions</code> or <code>.sframe</code> changes the trade-off. Finally,
                in <strong>Preset 4 (CoroSplit &amp; HALO Cliff)</strong>, observe how cross-suspend
                local <code>x</code> moves into the lowered coroutine frame, when{' '}
                <code>CoroElide</code> promotes it to the stack versus falling back to{' '}
                <code>operator new</code>, and how symmetric transfer turns chained{' '}
                <code>co_await</code> loops into constant O(1)-stack <code>musttail</code> jumps.
              </p>
            </div>
          ),
        },
        {
          id: 'check-ch8-2-2',
          title: 'Diagnostic Check: Symmetric Transfer, SFrame & readelf Audits',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.2.2',
          fragments: 0,
          takeaway:
            'Symmetric transfer uses musttail jumps to keep coroutine chains O(1) stack depth; .sframe provides flat fixed-offset unwinding far faster and simpler than DWARF CFI.',
          visual: (
            <CheckQuestion
              scenario="A high-concurrency C++20 async engine crashes with a stack overflow (SIGSEGV) after chaining 100,000 synchronous co_await iterations, and concurrently perf profiling shows heavy CPU spent unwinding frames without -fno-omit-frame-pointer."
              prompt="Which pair of fixes addresses BOTH the coroutine stack overflow and fast FP-free unwinding?"
              options={[
                {
                  id: 'a',
                  label: 'Compile with -fno-exceptions and -Wl,--icf=all',
                  detail: 'Identical Code Folding removes stack frames from coroutine resume stubs.',
                },
                {
                  id: 'b',
                  label: 'Replace lld with mold and enable -fno-plt',
                  detail: 'Parallel linking eliminates recursive await_suspend frames.',
                },
                {
                  id: 'c',
                  label: 'Force lazy PLT binding so .got.plt trampolines reset RSP on every co_await',
                  detail: '_dl_runtime_resolve clears the coroutine call stack periodically.',
                },
                {
                  id: 'd',
                  label: 'Return std::coroutine_handle<> from await_suspend (symmetric transfer / musttail jump) and emit .sframe (-Wa,--gsframe) for flat O(1) unwinding',
                  detail: 'Symmetric transfer compiles chained resumptions into jmp tail calls (O(1) stack), while SFrame replaces DWARF CFI bytecode for fast unwinding.',
                },
              ]}
              correctId="d"
              explanation="When await_suspend returns void and manually calls next.resume(), each hop pushes a new stack frame—overflowing the stack at ~100K synchronous completions. Symmetric transfer returns next (std::coroutine_handle<>) so LLVM emits a musttail jump (constant O(1) stack). Meanwhile, .sframe encodes flat fixed CFA/RA/FP offsets so unwinders avoid slow DWARF .eh_frame bytecode interpretation even without frame pointers."
            />
          ),
          notes: (
            <div>
              <p>
                Option <strong>(d)</strong> directly matches both symptoms: returning{' '}
                <code>std::coroutine_handle&lt;&gt;</code> enables symmetric transfer via{' '}
                <code>musttail</code> jumps (keeping coroutine chains at constant O(1) stack depth),
                while emitting <code>.sframe</code> replaces stateful DWARF CFI bytecode evaluation
                with flat fixed-offset records suitable for high-frequency profiling without frame
                pointers. Options (a), (b), and (c) mix unrelated linker flags that never remove
                recursive coroutine call frames or speed up runtime unwinding. With object emission,
                relocations, parallel linking, exceptions, coroutines, and <code>readelf</code>{' '}
                forensics mastered, you are ready for <strong>Chapter 9: Equality Saturation
                (E-Graphs), Superoptimization &amp; Formal Verification</strong>.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
