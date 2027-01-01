import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
  StateTrace,
} from '@/primitives';

function AsanShadowMappingSvg() {
  return (
    <svg
      viewBox="0 0 820 185"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="AddressSanitizer 8-to-1 shadow memory encoding showing heap left redzone 0xfa, partially addressable 5-byte payload 0x05, and freed quarantine 0xfd"
    >
      <defs>
        <marker id="asanArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <text x="16" y="20" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Application Heap Memory (8 bytes per granule)
      </text>

      {/* 4 granules of 8 bytes each */}
      {[
        { x: 16, w: 185, label: 'Redzone (8B)', sub: 'Poisoned Header', tone: 'danger', shadow: '0xfa', shDesc: 'Heap Left Redzone' },
        { x: 212, w: 185, label: 'malloc(13) [0..7]', sub: 'All 8 B valid', tone: 'ok', shadow: '0x00', shDesc: '8 B addressable' },
        { x: 408, w: 185, label: 'malloc(13) [8..12] + 3B pad', sub: '5 B valid, 3 B poisoned', tone: 'warn', shadow: '0x05', shDesc: 'First 5 B addressable' },
        { x: 604, w: 200, label: 'Freed Block (Quarantine)', sub: 'After free(p)', tone: 'purple', shadow: '0xfd', shDesc: 'Freed Heap UAF Trap' },
      ].map((g) => {
        const bg = `var(--${g.tone}-soft)`;
        const bd = `var(--${g.tone})`;
        return (
          <g key={g.label}>
            <rect x={g.x} y="30" width={g.w} height="48" rx="6" fill={bg} stroke={bd} strokeWidth="1.5" />
            <text x={g.x + g.w / 2} y="50" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill={bd}>
              {g.label}
            </text>
            <text x={g.x + g.w / 2} y="67" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
              {g.sub}
            </text>

            {/* Arrow down to shadow byte */}
            <line x1={g.x + g.w / 2} y1="78" x2={g.x + g.w / 2} y2="112" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#asanArr)" />
            <text x={g.x + g.w / 2 + 28} y="98" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-faint)">
              addr &gt;&gt; 3
            </text>

            <rect x={g.x + 18} y="116" width={g.w - 36} height="52" rx="6" fill="var(--bg-elevated)" stroke={bd} strokeWidth="1.6" />
            <text x={g.x + g.w / 2} y="138" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill={bd}>
              {g.shadow}
            </text>
            <text x={g.x + g.w / 2} y="156" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
              {g.shDesc}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export const ubProvenanceSanitizersTopic: Topic = {
  id: 'ub-provenance-sanitizers',
  number: '1.2',
  title: 'Undefined Behavior, Pointer Provenance, Sanitizers & Valgrind',
  summary:
    'Understand how LLVM deletes safety checks under C/C++ UB (strict aliasing, signed overflow, null deref, dangling provenance), how Rust Strict Provenance eliminates provenance ambiguity, and how ASan/UBSan/MSan/Valgrind/MTE catch bugs in production.',
  status: 'ready',
  sections: [
    {
      id: 'ub-optimizer-deletions-aliasing',
      number: '1.2.1',
      title: 'Strict Aliasing, Signed Overflow & LLVM Optimizer Deletions',
      depth: 'mechanism',
      summary:
        'Start from first principles on what Undefined Behavior (UB) actually means, define TBAA, nsw, restrict, and pointer provenance on-canvas, and trace how compilers delete safety checks under UB.',
      prerequisites: ['Topic 1.1 (Virtual Memory & Alignment)'],
      terms: ['Undefined Behavior', 'strict aliasing', 'TBAA', 'restrict', 'signed overflow', 'DSE', 'noalias', 'pointer provenance'],
      slides: [
        {
          id: 'what-is-ub-primer',
          title: 'First Principles: What Undefined Behavior Actually Means to a Compiler',
          subtitle: 'UB is NOT "the CPU does something weird"—it is an optimization assumption that lets LLVM erase defensive checks.',
          tag: 'Basics & Primer',
          fragments: 1,
          takeaway: 'In C and C++, Undefined Behavior gives the compiler permission to assume a forbidden operation never happens—allowing it to delete NULL checks, overflow guards, and cross-type stores.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--danger)' }}>
                    Why C/C++ Has Undefined Behavior (and Why It Bites)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Not "Implementation-Defined":</strong> Hardware wraparound or missing NULL checks are{' '}
                      <em>not</em> guaranteed to behave predictably. Once a path triggers UB, the compiler may assume
                      that branch is unreachable ("time-travel" optimization).
                    </li>
                    <li>
                      <strong><code>nsw</code> (No Signed Wrap):</strong> Signed integer overflow (<code>int32_t x + 1</code>)
                      is UB in C/C++, so LLVM assumes <code>x + 1 &gt; x</code> is always mathematically true. Unsigned
                      integers wrap cleanly modulo 2^N.
                    </li>
                    <li>
                      <strong>Strict Aliasing / TBAA (Type-Based Alias Analysis):</strong> C assumes pointers of
                      unrelated types (like <code>uint32_t*</code> and <code>float*</code>) never point to the same
                      bytes—except <code>char*</code> / <code>uint8_t*</code>.
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                    restrict / noalias &amp; Pointer Provenance
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong><code>restrict</code> (C99) / <code>noalias</code> (LLVM):</strong> A promise that two
                      pointer arguments point to disjoint memory ranges so the compiler can keep values in registers and
                      vectorize loops.
                    </li>
                    <li>
                      <strong>Pointer Provenance:</strong> Optimizers treat a pointer as <code>(address, allocation_id)</code>,
                      not just a bare 64-bit integer. Guessing a neighbor object’s address by incrementing past the end of
                      another array fails provenance checks even when numeric addresses match!
                    </li>
                    <li>
                      <strong>Rust’s Advantage:</strong> Rust moves overflow to explicit wrapping/checked ops and replaces
                      C’s type-based aliasing with compiler-verified <code>&amp;mut T</code> exclusivity.
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Many engineers think Undefined Behavior only matters on weird embedded CPUs. In reality, modern compilers
              like Clang/LLVM and GCC rely on UB rules aggressively at <code>-O2</code>: every time you dereference a
              pointer, shift by ≥ 32 bits, overflow a signed <code>int</code>, or alias two incompatible pointer types,
              the optimizer feeds that fact into its solver and silently deletes &ldquo;impossible&rdquo; checks—even
              checks written right before or after the bug!
            </p>
          ),
        },
        {
          id: 'llvm-ub-time-travel-deletions',
          title: 'How LLVM Turns Undefined Behavior into Silent Security Bugs',
          subtitle: 'Step through three real C functions compiled at -O2 where defensive checks vanish completely.',
          tag: 'Compiler Contracts',
          takeaway: 'Because LLVM assumes UB never occurs on valid executions, a single null deref, signed overflow, or strict-aliasing violation causes dead-code elimination to strip your defensive checks.',
          visual: (
            <CodeWalkthrough
              title="Three Real LLVM Optimizations Triggered by C Undefined Behavior"
              filename="ub_deletions.c"
              language="c"
              code={`#include <stdint.h>
#include <stdbool.h>

// 1. Null-pointer deref deletes downstream NULL check!
int read_then_check(int *p) {
    int val = *p;               // Compiler infers: p CANNOT be NULL
    if (p == NULL) return -1;   // DELETED by LLVM InstCombine!
    return val;
}

// 2. Signed overflow check deleted at -O2
bool will_overflow(int32_t x) {
    return (x + 1) < x;         // Always folded to return false!
}

// 3. Strict aliasing (TBAA): f32* and u32* assumed disjoint
float alias_bug(uint32_t *u, float *f) {
    *f = 1.0f;
    *u = 0;                     // LLVM assumes *u cannot modify *f
    return *f;                  // Constant-folded to return 1.0f!
}`}
              steps={[
                {
                  title: 'Dereference proves non-null (Linux kernel CVE-2009-1897 pattern)',
                  lines: [5, 6, 7],
                  tag: 'Null Provenance',
                  explanation:
                    'Once *p executes, LLVM marks p as nonnull for the dominating path. The subsequent if (p == NULL) is proven dead and erased—even if mmap(0) or hardware let *p survive!',
                },
                {
                  title: 'Signed integer overflow is UB; unsigned wraps modulo 2^N',
                  lines: [12, 13],
                  tag: 'nsw (no signed wrap)',
                  explanation:
                    'LLVM lowers signed x + 1 to add nsw i32 %x, 1. Under nsw, (x + 1) < x is algebraically false for all mathematical integers, so the entire guard compiles to xor eax, eax; ret. Use uint32_t or __builtin_add_overflow.',
                },
                {
                  title: 'Strict aliasing (-fstrict-aliasing / TBAA)',
                  lines: [17, 18, 19, 20],
                  tag: 'TBAA',
                  explanation:
                    'Under C/C++ effective-type rules, a uint32_t* cannot alias a float* (only char*/unsigned char*/std::byte* may alias any object). LLVM caches 1.0f in an XMM register and ignores *u = 0!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how Rust shifts these guarantees into the type system rather than invisible UB traps:
              </p>
              <ul>
                <li>
                  <strong>Overflow:</strong> Rust panics in debug builds and specifies two&apos;s complement wrapping in release
                  builds (never UB!), plus explicit <code>checked_add</code> / <code>wrapping_add</code> /{' '}
                  <code>saturating_add</code>.
                </li>
                <li>
                  <strong>Aliasing:</strong> Instead of C&apos;s type-based aliasing (<code>-fstrict-aliasing</code>, which
                  the Linux kernel explicitly disables via <code>-fno-strict-aliasing</code>), Rust uses{' '}
                  <strong>reference uniqueness</strong>: <code>&amp;mut T</code> emits LLVM <code>noalias</code> regardless
                  of pointee type, analogous to C99 <code>restrict</code>—except verified by the borrow checker!
                </li>
              </ul>
              <Callout kind="pitfall" title="The C99 restrict Footgun">
                Adding <code>restrict</code> to two C pointer parameters promises the compiler their accessed ranges never
                overlap. Violating it silently produces corrupt vectorized SIMD output at <code>-O3</code> because C
                provides zero compile-time checking for <code>restrict</code>.
              </Callout>
            </>
          ),
        },
        {
          id: 'pointer-provenance-uaf-and-strict-provenance',
          title: 'Pointer Provenance, Use-After-Free & Rust Strict Provenance',
          subtitle: 'A pointer is NOT just an integer address—it carries hidden allocation provenance that optimizers track.',
          tag: 'Provenance Internals',
          fragments: 1,
          takeaway: 'Comparing two adjacent allocations’ addresses and guessing a pointer via int-to-ptr breaks LLVM alias analysis; keep provenance intact with ptr::with_addr() or index handles.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <StateTrace
                title="Pointer Provenance Violation Trace (One-Past-End Integer Roundtrip)"
                columns={['Program State', 'Value / Provenance', 'Optimizer Reasoning']}
                steps={[
                  {
                    label: 'Allocate p[4] and q[4]',
                    summary: 'Two separate allocations happen to sit adjacently in virtual memory: p at 0x1000..0x1010, q at 0x1010..0x1020.',
                    status: 'normal',
                    state: {
                      'p (prov #1)': '0x1000 [valid: 0x1000..0x1010]',
                      'q (prov #2)': '0x1010 [valid: 0x1010..0x1020]',
                      'p + 4 == q': 'true (numeric address 0x1010 == 0x1010)',
                    },
                  },
                  {
                    label: 'Write via (p + 4) or int-cast',
                    summary: 'Code notices (uintptr_t)(p + 4) == (uintptr_t)q and writes *(p + 4) = 99 expecting q[0] to change.',
                    status: 'fault',
                    state: {
                      'p (prov #1)': '0x1000 [provenance #1 ONLY]',
                      'q (prov #2)': '0x1010 [provenance #2 ONLY]',
                      '*(p + 4) = 99': 'UB! Dereferencing past-the-end ptr of alloc #1',
                    },
                  },
                  {
                    label: 'LLVM Alias Analysis (BasicAA)',
                    summary: 'LLVM sees provenance #1 != provenance #2, caches old q[0], and ignores the write through (p + 4)!',
                    status: 'fault',
                    state: {
                      'p (prov #1)': 'Store to (p + 4) assumed disjoint from q',
                      'q (prov #2)': 'q[0] still read as stale cached value!',
                      'Result': 'Miscompilation even though addresses matched!',
                    },
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderLeft: '4px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                    2024–2026 SOTA: Rust Strict Provenance (Stabilized in Rust 1.84) &amp; Pointer Tagging
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Pointer tagging (storing lock bits or type tags in the low alignment bits or ARM64 top byte) used to
                    cast <code>ptr as usize</code>, mask bits, and cast back <code>addr as *mut T</code>—destroying
                    provenance for Miri and CHERI hardware capabilities. Rust 1.84 stabilized{' '}
                    <code>ptr.addr()</code>, <code>ptr.with_addr(new_addr)</code>, and{' '}
                    <code>ptr.map_addr(|a| a | tag)</code>, keeping the original allocation&apos;s provenance attached to
                    the modified address!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In both the ISO C provenance study (TS 6010 / PNVI-ae-udi) and Rust&apos;s Strict Provenance model, a pointer
                has two parts: its <strong>numeric address</strong> (64 bits) and its <strong>provenance</strong> (which
                live allocation it was derived from). Once an object is freed (UAF), its provenance becomes invalid—even if
                the allocator immediately reuses the exact same virtual address for a new object!
              </p>
              <Callout kind="research" title="CHERI & Hardware Provenance">
                Hardware capability architectures like ARM Morello / CHERI enforce provenance in silicon using 129-bit
                tagged capabilities (64-bit address + 64-bit bounds/permissions + 1 validity tag bit). Code written with
                Rust Strict Provenance (<code>with_addr</code>) runs cleanly on capability hardware without rewriting
                pointer-tagging logic.
              </Callout>
            </>
          ),
        },
      ],
    },
    {
      id: 'sanitizers-valgrind-mte-triage',
      number: '1.2.2',
      title: 'ASan Shadow Memory, UBSan, MSan, Valgrind & ARM64 MTE Triage',
      depth: 'internals',
      summary:
        'Look inside AddressSanitizer’s 8:1 shadow table, MemorySanitizer’s 1:1 uninitialized bitmask, Valgrind VEX translation, and production-grade sanitizer triage flags.',
      prerequisites: ['Section 1.2.1 (UB & Pointer Provenance)'],
      terms: ['ASan', 'shadow memory', 'redzone', 'UBSan', 'MSan', 'Valgrind', 'Memcheck', 'ARM64 MTE', 'HWASan'],
      slides: [
        {
          id: 'asan-shadow-encoding-internals',
          title: 'Inside ASan: 8:1 Shadow Bytes, Redzones & Free Quarantine',
          subtitle: 'Every 8-byte aligned heap/stack granule maps to 1 shadow byte checked inline before every load/store.',
          tag: 'ASan Internals',
          takeaway: 'ASan maps addr -> (addr >> 3) + ShadowOffset so a single byte check catches 1-byte OOB writes, stack overflows, and delayed Use-After-Free.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <AsanShadowMappingSvg />
              <BitField
                title="ASan Shadow Byte Values (1 Shadow Byte = 8 Application Bytes)"
                wordWidthLabel="8-bit shadow tag"
                segments={[
                  {
                    id: 'valid8',
                    bits: '0x00',
                    name: 'All 8 Valid',
                    value: '0',
                    widthWeight: 1.2,
                    tone: 'ok',
                    description: 'All 8 bytes in this 8-byte aligned granule are addressable (fast path: shadow == 0 skips slow check!).',
                    hardwareEffect: 'Single cmpb [shadow], 0; jnz slow_check per memory access.',
                  },
                  {
                    id: 'partial',
                    bits: '0x01..0x07',
                    name: 'Partial (k bytes)',
                    value: '1..7',
                    widthWeight: 1.4,
                    tone: 'warn',
                    description: 'Only the first k bytes (e.g. 5 bytes of malloc(13)) are valid; accessing byte offset >= k traps.',
                    hardwareEffect: 'Slow path checks (addr & 7) + access_size - 1 >= shadow_val.',
                  },
                  {
                    id: 'redzone',
                    bits: '0xfa / 0xf1..f3',
                    name: 'Heap/Stack Redzone',
                    value: '< 0',
                    widthWeight: 1.4,
                    tone: 'danger',
                    description: '0xfa = Heap left redzone; 0xf1/0xf2/0xf3 = Stack left/mid/right redzones inserted around local arrays.',
                    hardwareEffect: 'Immediate __asan_report_storeN() abort with exact alloc/overflow stack trace.',
                  },
                  {
                    id: 'freed',
                    bits: '0xfd',
                    name: 'Freed Heap (UAF)',
                    value: '0xfd',
                    widthWeight: 1.2,
                    tone: 'purple',
                    description: 'ASan places freed blocks into a FIFO quarantine rather than immediately reusing addresses, poisoning shadow with 0xfd.',
                    hardwareEffect: 'Catches Use-After-Free long after free() returns, printing both free() and alloc() stacks!',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>How to read the ASan shadow diagram above:</strong> Across the top row, application heap memory
                is divided into 8-byte granules. Follow each blue arrow straight down (<code>addr &gt;&gt; 3</code>{' '}
                divides the address by 8) to the corresponding 1-byte shadow tag below:
              </p>
              <ul>
                <li>
                  <strong><code>0x00</code> (green):</strong> All 8 bytes in the granule belong to <code>malloc(13)</code>{' '}
                  bytes <code>0..7</code>—valid to read or write.
                </li>
                <li>
                  <strong><code>0x05</code> (yellow):</strong> The second granule of <code>malloc(13)</code> has only 5
                  valid bytes (<code>8..12</code>) followed by 3 unallocated padding bytes (<code>13..15</code>). Writing
                  byte 13 hits <code>(13 &amp; 7) = 5 &gt;= 0x05</code> and aborts!
                </li>
                <li>
                  <strong><code>0xfa</code> (red) &amp; <code>0xfd</code> (purple):</strong> Out-of-bounds redzones around
                  every allocation and freed blocks held in quarantine so Use-After-Free traps immediately.
                </li>
              </ul>
              <p>
                Because checking <code>*(uint8_t*)((addr &gt;&gt; 3) + offset) != 0</code> takes ~3 x86-64 instructions,
                ASan adds only ~2x CPU overhead. It reserves a huge virtual shadow table via{' '}
                <code>mmap(MAP_NORESERVE)</code> (0 physical RAM until touched), so never set tight{' '}
                <code>RLIMIT_AS</code> (<code>ulimit -v</code>) under ASan.
              </p>
            </>
          ),
        },
        {
          id: 'sanitizer-matrix-and-prod-triage',
          title: 'Sanitizer & Production Triage Matrix: ASan vs. UBSan vs. MSan vs. Valgrind vs. MTE',
          subtitle: 'Pick the right detector for the bug class—and know which ones survive production SLOs.',
          tag: 'Production Triage',
          fragments: 1,
          takeaway: 'Use UBSan trap-mode or ARM64 MTE in production; pair ASan + UBSan + libFuzzer in CI; run MSan (with instrumented deps) or Valgrind when hunting uninitialized memory.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <MetricChart
                title="Typical Runtime CPU Overhead (Lower = Closer to Production)"
                defaultScale="log"
                items={[
                  {
                    label: 'ARM64 MTE (Sync/Async HW Tags)',
                    sublabel: '4-bit pointer TBI + 4-bit 16B RAM granule tag',
                    value: 1.05,
                    displayValue: '~1.02–1.05x (Prod safe)',
                    tone: 'ok',
                  },
                  {
                    label: 'UBSan (-fsanitize=undefined -fsanitize-trap)',
                    sublabel: 'Inline traps, zero libubsan runtime bloat',
                    value: 1.15,
                    displayValue: '~1.05–1.2x (Canary safe)',
                    tone: 'teal',
                  },
                  {
                    label: 'ASan (-fsanitize=address)',
                    sublabel: '8:1 shadow + quarantine (OOB, UAF, leak)',
                    value: 2.0,
                    displayValue: '~2.0x CPU, ~2–3x RAM',
                    tone: 'accent',
                  },
                  {
                    label: 'MSan (-fsanitize=memory)',
                    sublabel: '1:1 uninit bitmask + origin tracking',
                    value: 3.0,
                    displayValue: '~3.0x (needs all .so instrumented)',
                    tone: 'warn',
                  },
                  {
                    label: 'Valgrind Memcheck (VEX JIT)',
                    sublabel: 'Unmodified binary; V-bits + A-bits',
                    value: 20,
                    displayValue: '~10–30x (CI / offline repro)',
                    tone: 'danger',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                    Production Triage Recipe (Exact Flags)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    <li><strong>CI / Fuzzing Combo:</strong> <code>-O1 -g -fno-omit-frame-pointer -fsanitize=address,undefined -fno-sanitize-recover=all</code> (Rust: <code>RUSTFLAGS=&quot;-Zsanitizer=address&quot;</code> on nightly or Miri for pure-Rust UB).</li>
                    <li><strong>Hardened Production Release:</strong> <code>-fsanitize=bounds -fsanitize-trap=bounds</code> or <code>-fstack-protector-strong</code> + <code>_FORTIFY_SOURCE=3</code> (validates dynamic buffer sizes via <code>__builtin_dynamic_object_size</code>).</li>
                    <li><strong>Third-party closed-source crash:</strong> <code>valgrind --tool=memcheck --leak-check=full --track-origins=yes ./bin</code> (no recompile needed, but watch 10–30x slowdown and custom-allocator false positives without Valgrind client requests).</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Critical MSan caveat:</strong> Unlike ASan (which can tolerate uninstrumented system libraries via
                interceptors), <strong>MemorySanitizer (MSan)</strong> tracks every single bit of initializedness across
                register copies. If your code calls an uninstrumented C library (e.g., OpenSSL or zlib built without{' '}
                <code>-fsanitize=memory</code>) that initializes an output buffer, MSan never sees those shadow bits
                cleared to 0 and fires false-positive &ldquo;use-of-uninitialized-value&rdquo; reports!
              </p>
              <Callout kind="production" title="ASan + Custom Arenas Need Manual Poisoning">
                ASan hooks <code>malloc</code>/<code>free</code>, NOT your custom arena bump pointer! If a bug reads past a
                sub-allocation inside a 4 MiB arena slab, ASan thinks the whole slab is valid—unless you explicitly call{' '}
                <code>ASAN_POISON_MEMORY_REGION</code> / <code>ASAN_UNPOISON_MEMORY_REGION</code> from{' '}
                <code>&lt;sanitizer/asan_interface.h&gt;</code>!
              </Callout>
            </>
          ),
        },
        {
          id: 'check-ub-and-sanitizers',
          title: 'Retrieval Check: Choosing the Right Sanitizer & Diagnosing UB',
          subtitle: 'Identify why an uninitialized read inside an uninstrumented DSO behaves differently under ASan, MSan, and Valgrind.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A C++ service allocates a 64-byte stack struct, skips zeroing one padding/bool field, and branches on it only under load. It also links against a prebuilt vendor libcrypto.so that you cannot recompile."
              prompt="Which diagnostic statement is accurate?"
              options={[
                {
                  id: 'a',
                  label: 'Compile with -fsanitize=address; ASan detects uninitialized stack scalar reads via 0xfa shadow bytes.',
                  detail: 'ASan tracks addressability (OOB/UAF), not uninitialized value bits.',
                },
                {
                  id: 'b',
                  label: 'Compile with -fsanitize=memory; MSan cleanly ignores uninstrumented libcrypto.so calls automatically.',
                  detail: 'MSan reports false positives whenever uninstrumented .so code writes memory MSan cannot observe.',
                },
                {
                  id: 'c',
                  label: 'Run under Valgrind Memcheck (--track-origins=yes); because Valgrind JIT-translates ALL loaded code including libcrypto.so, it tracks V-bits across the vendor library with zero false positives.',
                  detail: 'Dynamic binary instrumentation covers both the app and prebuilt .so libraries.',
                },
                {
                  id: 'd',
                  label: 'Compile with -fsanitize=undefined; UBSan tracks stack initialization bitmasks at runtime.',
                  detail: 'UBSan checks operations like signed overflow, null deref, and bad shifts, not uninitialized stack memory.',
                },
              ]}
              correctId="c"
              explanation="ASan checks spatial/temporal addressability (redzones & freed quarantine), not uninitialized reads. MSan tracks bit-level initialization, but requires every linked shared library (including libcrypto.so) to be MSan-instrumented or it triggers false positives. Valgrind Memcheck translates every executed instruction—including inside uninstrumented third-party .so files—tracking both validity (V-bits) and addressability (A-bits)."
            />
          ),
          notes: (
            <p>
              Note also that Clang&apos;s newer <code>-ftrivial-auto-var-init=zero</code> (used in Linux kernel &amp; Chrome)
              mitigates uninitialized stack disclosure bugs at negligible cost (~&lt;1%), turning unpredictable garbage
              into deterministic zeros in production.
            </p>
          ),
        },
      ],
    },
  ],
};
