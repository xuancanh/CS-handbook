import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MetricChart,
} from '@/primitives';

function ReprCLayoutSvg() {
  return (
    <svg
      viewBox="0 0 800 185"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of C struct and Rust repr(Rust) vs repr(C) memory layout showing field reordering hazard"
    >
      {/* C / #[repr(C)] Layout */}
      <rect x="16" y="14" width="768" height="70" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="28" y="34" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        C struct &amp; Rust #[repr(C)] (Declaration Order Preserved — 16 Bytes Total)
      </text>
      <rect x="28" y="44" width="90" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="73" y="62" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        +0: flag (1B)
      </text>
      <rect x="122" y="44" width="210" height="28" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeDasharray="3 2" />
      <text x="227" y="62" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        +1..+7: 7B alignment pad
      </text>
      <rect x="336" y="44" width="434" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="553" y="62" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        +8..+15: limit (uint64_t / u64 — 8B aligned)
      </text>

      {/* #[repr(Rust)] Layout */}
      <rect x="16" y="98" width="768" height="72" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="28" y="118" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Rust #[repr(Rust)] Default (Compiler Reorders Largest-Alignment First — ABI Mismatch!)
      </text>
      <rect x="28" y="128" width="434" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="245" y="146" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        +0..+7: limit (u64 moved to front!)
      </text>
      <rect x="466" y="128" width="90" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="511" y="146" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        +8: flag
      </text>
      <rect x="560" y="128" width="210" height="28" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeDasharray="3 2" />
      <text x="665" y="146" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        +9..+15: 7B tail pad
      </text>
    </svg>
  );
}

export const rustFfiAndSanitizersTopic: Topic = {
  id: 'rust-ffi-and-sanitizers',
  number: '7.2',
  title: 'C ↔ Rust FFI ABI Safety & Data-Race Sanitizers',
  summary:
    '#[repr(C)] layout, extern "C" vs "C-unwind" panic safety, opaque handle ownership, bindgen/cbindgen, and TSan vector-clock vs Helgrind data-race triage.',
  status: 'ready',
  sections: [
    {
      id: 'c-rust-ffi-abi-ownership',
      number: '7.2.1',
      title: 'C ↔ Rust FFI ABI Safety, Unwinding & Opaque Handles',
      depth: 'internals',
      summary:
        'Memory layout guarantees, calling conventions, unwinding across FFI boundaries, opaque handle lifecycles, and automated binding generation.',
      terms: [
        '#[repr(C)]',
        'extern "C"',
        'extern "C-unwind"',
        'catch_unwind',
        'Box::into_raw',
        'Box::from_raw',
        'bindgen',
        'cbindgen',
      ],
      slides: [
        {
          id: 'repr-c-and-calling-convention',
          title: '#[repr(C)] Layout & extern "C" Calling Conventions',
          subtitle: 'Rust makes zero layout or calling-convention promises unless explicitly pinned to the platform C ABI.',
          tag: 'ABI Contract',
          fragments: 1,
          takeaway: 'Every struct/enum crossing an FFI boundary needs #[repr(C)] (or explicit #[repr(u8)]/etc.), C primitive aliases from core::ffi, and extern "C" fn signatures.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Fragment index={0} focusMode="highlight">
                <ReprCLayoutSvg />
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                      Types, Enums &amp; Niche Pitfalls
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <li><strong>C primitives:</strong> Use <code>core::ffi::{'{'}c_int, c_char, c_void{'}'}</code> (C <code>char</code> is signed on x86-64, unsigned on ARM64 Linux!).</li>
                      <li><strong>Enums:</strong> Fieldless C enums use <code>#[repr(C)]</code> (matches C <code>int</code> width, usually 32-bit). Never pass a Rust <code>bool</code> unless verified <code>0/1</code> (reading <code>2</code> as <code>bool</code> in Rust is immediate UB!).</li>
                      <li><strong>Non-null pointers:</strong> <code>Option&lt;extern "C" fn()&gt;</code> &amp; <code>Option&lt;NonNull&lt;T&gt;&gt;</code> are guaranteed FFI-safe nullable pointers (zero-cost niche optimization).</li>
                    </ul>
                  </div>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                      extern "C" &amp; Tooling (bindgen / cbindgen)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <li><strong>Calling convention:</strong> <code>extern "C"</code> pins registers &amp; stack cleanup to the platform ABI (System V AMD64: args in <code>rdi, rsi, rdx, rcx, r8, r9</code>; return in <code>rax/rdx</code>).</li>
                      <li><strong><code>bindgen</code> (C → Rust):</strong> Parses C headers via libclang and generates exact <code>#[repr(C)]</code> bindings + compile-time layout tests (<code>size_of</code>, <code>align_of</code>, field offsets).</li>
                      <li><strong><code>cbindgen</code> (Rust → C):</strong> Emits verified <code>.h</code> headers directly from Rust <code>#[no_mangle]</code> / <code>#[repr(C)]</code> items.</li>
                    </ul>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['#[repr(C)]', 'extern "C"', 'core::ffi', 'bindgen', 'cbindgen', 'niche optimization'],
          notes: (
            <>
              <p>
                Rust’s default <code>#[repr(Rust)]</code> grants <code>rustc</code> freedom to reorder struct fields to
                minimize padding, pack enum discriminants into pointer niches, and even vary layouts across compiler
                versions. Passing a <code>#[repr(Rust)]</code> struct, a fat slice <code>&amp;[u8]</code>, or a Rust{' '}
                <code>String</code> across FFI silently corrupts registers and stack frames.
              </p>
              <p>
                Always pair <code>bindgen</code> (for consuming C libraries) or <code>cbindgen</code> (for exposing Rust
                libraries to C/C++) with automated layout assertions in CI so header drift fails at compile time rather than
                corrupting production memory.
              </p>
            </>
          ),
        },
        {
          id: 'panic-across-ffi-and-opaque-handles',
          title: 'Unwinding Panic-Across-FFI & Opaque Handle Ownership',
          subtitle: 'Transferring ownership safely across Box::into_raw / Box::from_raw while sealing unwinding at the boundary.',
          tag: 'Safety Boundary',
          fragments: 1,
          takeaway: 'Never let a Rust panic unwind across extern "C" (wrap FFI entrypoints in std::panic::catch_unwind or use panic = "abort"); transfer heap objects as opaque handles freed only by the allocating language.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Fragment index={0} focusMode="highlight">
                <CodeWalkthrough
                  title="Production-Safe Opaque Handle FFI Boundary in Rust"
                  filename="ffi_engine.rs"
                  language="rust"
                  code={`#[repr(C)]
pub struct EngineHandle { _private: [u8; 0] } // zero-sized opaque C struct

#[no_mangle]
pub extern "C" fn engine_new(cap: usize) -> *mut EngineHandle {
    let res = std::panic::catch_unwind(|| {
        let boxed = Box::new(Engine::with_capacity(cap));
        Box::into_raw(boxed) as *mut EngineHandle
    });
    res.unwrap_or(std::ptr::null_mut()) // abort-safe fallback on panic
}

#[no_mangle]
pub unsafe extern "C" fn engine_step(h: *mut EngineHandle, x: u32) -> i32 {
    let Some(engine) = (h as *mut Engine).as_mut() else { return -1; };
    std::panic::catch_unwind(std::panic::AssertUnwindSafe(|| {
        engine.step(x) as i32
    })).unwrap_or(-2)
}

#[no_mangle]
pub unsafe extern "C" fn engine_free(h: *mut EngineHandle) {
    if !h.is_null() {
        drop(Box::from_raw(h as *mut Engine)); // same Rust allocator frees it
    }
}`}
                  steps={[
                    {
                      title: 'Zero-Sized Opaque Handle Type',
                      lines: [1, 2],
                      tag: 'Encapsulation',
                      explanation:
                        'C sees `typedef struct EngineHandle EngineHandle;` (an incomplete forward-declared pointer) — C callers cannot dereference internal Rust fields or stack-allocate it.',
                    },
                    {
                      title: 'Box::into_raw Transfers Ownership',
                      lines: [5, 7, 8, 9],
                      tag: 'Ownership',
                      explanation:
                        'Box::into_raw consumes the Box without running Drop, handing raw pointer ownership to C. Always wrap fallible constructors in catch_unwind.',
                    },
                    {
                      title: 'Null Check + catch_unwind Guard',
                      lines: [14, 15, 16, 17, 18],
                      tag: 'Unwind Seal',
                      explanation:
                        'Unwinding a Rust panic out of `extern "C"` was Undefined Behavior pre-Rust 1.81 and triggers an immediate process abort in Rust 1.81+. catch_unwind converts panics to clean C error codes (-2).',
                    },
                    {
                      title: 'Reclaim on Original Allocator',
                      lines: [22, 23, 24, 25],
                      tag: 'Drop',
                      explanation:
                        'C MUST call engine_free(h) rather than libc free(h). Box::from_raw reconstructs the Box and drops Engine using Rust’s exact global allocator.',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <Callout kind="research" title='Rust 1.71+ "C-unwind" & Rust 1.81 Nounwind Enforcement'>
                  In Rust 1.71+, if you intentionally want a C++ exception or Rust panic to unwind across an FFI frame
                  (e.g., LuaJIT / C++ SEH interop), you must explicitly opt into <code>extern "C-unwind"</code>. For
                  standard <code>extern "C"</code>, Rust 1.81+ enforces nounwind semantics by aborting the process if a panic
                  reaches the boundary, turning silent stack-corruption UB into a deterministic crash.
                </Callout>
              </Fragment>
            </div>
          ),
          terms: ['catch_unwind', 'extern "C-unwind"', 'Box::into_raw', 'Box::from_raw', 'opaque handle'],
          notes: (
            <>
              <p>
                Notice <strong>aliasing &amp; thread-safety contracts</strong> on opaque handles: if C passes the same{' '}
                <code>EngineHandle*</code> concurrently from two pthreads into <code>engine_step()</code> while Rust casts
                it to <code>&amp;mut Engine</code>, Rust’s exclusive-mutable reference invariant is violated (Undefined
                Behavior even if internal fields aren’t mutated!). Either document single-thread external synchronization
                explicitly, or require interior mutability (<code>Mutex&lt;Engine&gt;</code>) and take <code>&amp;</code>{' '}
                shared references.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'tsan-helgrind-datarace-triage',
      number: '7.2.2',
      title: 'ThreadSanitizer (TSan) Vector Clocks & Helgrind Triage',
      depth: 'sota',
      summary:
        'Happens-before vector clock theory, TSan compile-time shadow memory vs Valgrind Helgrind binary instrumentation, and production data-race triage.',
      terms: [
        'ThreadSanitizer',
        'TSan',
        'Helgrind',
        'happens-before',
        'vector clock',
        'shadow memory',
        'TSAN_OPTIONS',
        'data race',
      ],
      slides: [
        {
          id: 'tsan-vs-helgrind-theory-cost',
          title: 'Happens-Before Vector Clocks: TSan vs. Helgrind',
          subtitle: 'How sanitizers prove two memory accesses lack a synchronization edge — and what that costs in CPU and RAM.',
          tag: 'Formalism & Cost',
          fragments: 1,
          takeaway: 'TSan instruments loads/stores at compile time using 64-bit shadow cells storing [TID, epoch] vector-clock timestamps (~5-10x CPU); Helgrind uses Valgrind JIT binary translation (~20-50x CPU) with zero recompile.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
                  <div style={{ minWidth: 0 }}>
                    <Derivation
                      title="TSan Happens-Before Data-Race Check"
                      revealAllByDefault={false}
                      steps={[
                        {
                          label: 'Per-Thread Vector Clock',
                          tex: 'C_t : \\text{TID} \\to \\text{Epoch}',
                          note: 'Each thread t maintains its own scalar epoch and a vector clock C_t[u] recording the latest epoch of every thread u it has synchronized with.',
                        },
                        {
                          label: 'Synchronization Edge (Unlock -> Lock)',
                          tex: 'C_{\\text{next}} \\leftarrow \\max(C_{\\text{next}}, L_m)',
                          note: 'Unlocking mutex m saves L_m = C_t; subsequent lock(m) by thread u joins L_m into C_u, creating a happens-before edge.',
                        },
                        {
                          label: 'Shadow State Check on Access',
                          tex: '\\neg(s.\\text{epoch} \\le C_t[s.\\text{tid}]) \\land (s.\\text{isWrite} \\lor \\text{isWrite})',
                          note: 'If a prior conflicting access (at least one write) has epoch strictly greater than C_t[s.tid], NO happens-before path exists -> DATA RACE!',
                        },
                      ]}
                    />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <MetricChart
                      title="Runtime Overhead vs. Uninstrumented Native Binary"
                      defaultScale="log"
                      items={[
                        {
                          label: 'Native -O2 Baseline',
                          sublabel: 'Zero instrumentation',
                          value: 1,
                          displayValue: '1x CPU · 1x RAM',
                          tone: 'ok',
                        },
                        {
                          label: 'ThreadSanitizer (TSan v2/v3)',
                          sublabel: '-fsanitize=thread (LLVM/GCC compile-time)',
                          value: 8,
                          displayValue: '~5–10x CPU · ~5–9x RAM',
                          tone: 'accent',
                        },
                        {
                          label: 'Valgrind Helgrind / DRD',
                          sublabel: 'Dynamic JIT binary translation (no recompile)',
                          value: 35,
                          displayValue: '~20–50x CPU · ~2x RAM',
                          tone: 'warn',
                        },
                      ]}
                      footnote="TSan requires recompiling code (and ideally C++ stdlib/Rust -Z sanitizer=thread) so custom atomic/mutex edges are visible; Helgrind works on stripped third-party binaries."
                    />
                  </div>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <Callout kind="invariant" title="Why TSan Has Almost Zero False Positives (With One Caveat)">
                  Unlike pure lockset detectors (Eraser) that report false positives on lock-free queues or thread handoffs,
                  TSan tracks <strong>pure happens-before</strong> via vector clocks — if two accesses race under TSan, a
                  genuine unsynchronized read/write conflict occurred in that run. Caveat: if your code bypasses pthread/C11
                  atomics using inline assembly locks or kernel <code>futex()</code> syscalls without TSan annotations,
                  TSan cannot observe the synchronization edge!
                </Callout>
              </Fragment>
            </div>
          ),
          terms: ['ThreadSanitizer', 'vector clock', 'happens-before', 'shadow memory', 'Helgrind', 'lockset'],
          notes: (
            <>
              <p>
                Every 8-byte aligned word of application memory maps to a cache of four 64-bit TSan <strong>shadow cells</strong>{' '}
                encoding <code>(tid, epoch, byte_mask, is_write)</code>. Checking each memory access takes just a few shifts
                and comparisons against the current thread’s vector clock cache.
              </p>
              <p>
                Use <strong>TSan</strong> (<code>-fsanitize=thread -g -O1</code> in C/C++, or{' '}
                <code>RUSTFLAGS=&quot;-Zsanitizer=thread&quot; cargo +nightly test -Zbuild-std</code> in Rust) in CI and
                fuzzing. Reach for <strong>Valgrind Helgrind</strong> (<code>valgrind --tool=helgrind ./bin</code>) when
                you must audit a pre-built third-party shared library you cannot recompile, or when checking lock-order
                inversions across mixed languages.
              </p>
            </>
          ),
        },
        {
          id: 'tsan-triage-and-production-checklist',
          title: 'Triaging a Real TSan Data-Race Report & Production Audit',
          subtitle: 'Reading shadow-memory collision traces, lock-order warnings, and tuning TSAN_OPTIONS.',
          tag: 'Production Triage',
          fragments: 1,
          takeaway: 'Every TSan report gives you the exact conflicting Write/Read stacks, thread creation sites, and active mutex sets — fix the missing happens-before edge, never silence it with volatile.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Fragment index={0} focusMode="highlight">
                <CodeWalkthrough
                  title="Decoding a ThreadSanitizer Data-Race Report"
                  filename="tsan_report.txt"
                  language="bash"
                  code={`TSAN_OPTIONS="halt_on_error=1 history_size=7 second_deadlock_stack=1" ./worker_test
WARNING: ThreadSanitizer: data race (pid=18422)
  Write of size 8 at 0x7b0800001040 by thread T2:
    #0 cache_update cache.c:48 (worker_test+0x4a210)
    #1 worker_loop worker.c:92 (worker_test+0x4a890)
  Previous read of size 8 at 0x7b0800001040 by main thread (mutexes: read M14):
    #0 stats_snapshot cache.c:71 (worker_test+0x4a304)
  Location is heap block of size 64 at 0x7b0800001040 allocated by main thread:
    #0 malloc ...
  Mutex M14 (0x555555702100) created at:
    #0 pthread_mutex_init ...`}
                  steps={[
                    {
                      title: 'Configure TSAN_OPTIONS for Triage',
                      lines: [1],
                      tag: 'CLI Tuning',
                      explanation:
                        'halt_on_error=1 stops on the first race (great for CI exit codes); history_size=7 expands the per-thread event ring buffer so deep stack traces aren’t truncated.',
                    },
                    {
                      title: 'Compare Access Sizes & Mutex Sets!',
                      lines: [3, 6],
                      tag: 'Root Cause',
                      explanation:
                        'Look closely: thread T2 performed Write of size 8 with NO mutexes listed, while main thread held (mutexes: read M14). T2 forgot to lock M14 — or M14 was bypassed!',
                    },
                    {
                      title: 'Allocation & Thread Birth Stacks',
                      lines: [8, 9, 10, 11],
                      tag: 'Context',
                      explanation:
                        'TSan tells you which heap block (size 64) and where Mutex M14 was initialized, pinpointing the exact data structure.',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <Callout kind="pitfall" title="Why `volatile` Does NOT Fix a Data Race">
                  In C/C++ and Rust, <code>volatile</code> only prevents compiler register-caching for MMIO/signal-flag
                  hardware accesses; it establishes <strong>zero</strong> happens-before ordering across CPU cores and
                  remains Undefined Behavior under C11/C++11/Rust memory models. Replace racy flags with{' '}
                  <code>_Atomic</code> / <code>std::atomic</code> / <code>core::sync::atomic</code> (using{' '}
                  <code>Acquire</code>/<code>Release</code> or <code>SeqCst</code>) or guard them with a mutex.
                </Callout>
              </Fragment>
            </div>
          ),
          terms: ['TSAN_OPTIONS', 'history_size', 'halt_on_error', 'volatile', 'std::atomic'],
          notes: (
            <>
              <p>
                Notice TSan also runs a built-in <strong>lock-order inversion detector</strong> (similar to Helgrind’s
                lock-graph cycle check): even if two threads never actually deadlock during a test run, acquiring{' '}
                <code>M1 -&gt; M2</code> in Thread A and <code>M2 -&gt; M1</code> in Thread B prints{' '}
                <code>WARNING: ThreadSanitizer: lock-order-inversion (potential deadlock)</code>, catching latent ABBA
                deadlocks before they reach production!
              </p>
            </>
          ),
        },
        {
          id: 'check-ffi-tsan-triage',
          title: 'Retrieval Check: Rust FFI Safety & TSan Report Analysis',
          subtitle: 'Verify ABI invariants, unwinding rules, and data-race diagnosis.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A Rust library exposes `pub extern 'C' fn parse_cfg(cfg: RustCfg, cb: *mut Ctx)` where `RustCfg` lacks `#[repr(C)]`. During stress testing under TSan, `parse_cfg` panics on malformed input and TSan also flags: `Write of size 4 at 0x7b04... by T3 (no mutexes)` vs `Previous read of size 4 by T1 (mutexes: M9)`."
              prompt="Which combination correctly fixes ALL three issues?"
              options={[
                {
                  id: 'a',
                  label: 'Mark `RustCfg` fields `volatile`, use `pthread_atfork()`, and free `cb` from C with `libc::free()`',
                  detail: 'volatile creates cross-core happens-before synchronization',
                },
                {
                  id: 'b',
                  label: 'Change `extern "C"` to `extern "Rust"`, ignore the panic, and increase `TSAN_OPTIONS="history_size=0"`',
                  detail: 'history_size=0 suppresses TSan reports safely',
                },
                {
                  id: 'c',
                  label: 'Add `#[repr(C)]` to `RustCfg` (verified via cbindgen/bindgen), wrap `parse_cfg` in `catch_unwind` returning an error code (preventing FFI unwind UB/abort), and synchronize T3’s write using Mutex M9 or Rust/C11 atomics',
                  detail: 'Pins ABI layout, seals unwinding at the FFI boundary, and establishes a happens-before edge',
                },
                {
                  id: 'd',
                  label: 'Run Valgrind Helgrind instead of TSan because TSan reports false positives on missing mutexes',
                  detail: 'TSan uses lockset-only heuristics with frequent false positives',
                },
              ]}
              correctId="c"
              explanation="Without #[repr(C)], rustc may reorder fields in RustCfg relative to C’s declaration order. Letting a Rust panic unwind across extern 'C' is UB (or aborts in Rust 1.81+), so wrap FFI entrypoints in std::panic::catch_unwind and return an error code. Finally, TSan’s vector-clock check shows T3 wrote to the shared 4-byte field without holding Mutex M9 (or using an atomic), meaning a true unsynchronized data race exists."
            />
          ),
          terms: ['#[repr(C)]', 'catch_unwind', 'ThreadSanitizer', 'data race', 'happens-before'],
          notes: (
            <p>
              Combining <code>#[repr(C)]</code> + <code>bindgen</code>/<code>cbindgen</code>, <code>catch_unwind</code>{' '}
              boundaries, opaque handle ownership discipline, and TSan in CI forms the standard systems-programming defense
              for mixed C/C++/Rust services.
            </p>
          ),
        },
      ],
    },
  ],
};
