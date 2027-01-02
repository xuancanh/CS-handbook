import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';
import { TypeCheckingAndAbiLayoutLab } from './labs/TypeCheckingAndAbiLayoutLab';

function StructPaddingComparisonSvg() {
  return (
    <svg
      viewBox="0 0 840 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Memory layout comparison showing C source-order struct taking 24 bytes with 10 padding bytes versus Rust reordered struct taking 16 bytes"
    >
      <rect x="8" y="8" width="824" height="220" rx="12" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="24" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Natural Alignment Rules: Source-Order C Layout (24 B) vs. Compiler-Reordered Rust Layout (16 B)
      </text>

      {/* Row A: Bad C layout */}
      <text x="24" y="56" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        A. repr(C) — struct Bad &#123; bool a; u64 b; u8 c; &#125; → sizeof = 24 B, align = 8 B (14 B wasted!)
      </text>
      {/* 24 bytes scaled: 1 byte = 32px -> 768px (x=24..792) */}
      <rect x="24" y="66" width="32" height="40" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="40" y="90" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">a</text>

      <rect x="58" y="66" width="220" height="40" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="4 2" strokeWidth="1.4" />
      <text x="168" y="90" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        7 B internal pad [1..7]
      </text>

      <rect x="280" y="66" width="254" height="40" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="407" y="90" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        u64 b [8..15]
      </text>

      <rect x="536" y="66" width="32" height="40" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="552" y="90" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">c</text>

      <rect x="570" y="66" width="222" height="40" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" strokeDasharray="4 2" strokeWidth="1.4" />
      <text x="681" y="90" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        7 B tail pad [17..23]
      </text>

      {/* Row B: Good Reordered layout */}
      <text x="24" y="138" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        B. repr(Rust) — sorted descending by align &#123; u64 b; bool a; u8 c; &#125; → sizeof = 16 B, align = 8 B
      </text>
      <rect x="24" y="148" width="254" height="40" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="151" y="172" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        u64 b [0..7]
      </text>

      <rect x="280" y="148" width="32" height="40" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="296" y="172" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">a</text>

      <rect x="314" y="148" width="32" height="40" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="330" y="172" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">c</text>

      <rect x="348" y="148" width="186" height="40" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" strokeDasharray="4 2" strokeWidth="1.4" />
      <text x="441" y="172" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        6 B tail pad [10..15]
      </text>

      <rect x="546" y="148" width="246" height="40" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="669" y="172" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Saved 8 B/elem (33% RAM &amp; L1 cache!)
      </text>

      <text x="24" y="212" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Invariant: offset(field_i) % align(field_i) == 0  AND  sizeof(S) % max_i(align(field_i)) == 0
      </text>
    </svg>
  );
}

function VtableVsFatPointerSvg() {
  return (
    <svg
      viewBox="0 0 840 242"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of C++ embedded vptr object layout versus Rust non-intrusive fat pointer dynamic dispatch"
    >
      <defs>
        <marker id="vt-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="vt-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="8" y="8" width="824" height="226" rx="12" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="24" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Dynamic Dispatch Layouts: C++ Embedded vptr vs. Rust Non-Intrusive Fat Pointer (&amp;dyn Trait)
      </text>

      {/* Left: C++ */}
      <rect x="22" y="46" width="388" height="174" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="38" y="68" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        A. C++ Virtual Method Table (VTable): Embedded vptr
      </text>

      <rect x="38" y="84" width="150" height="82" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="113" y="102" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Circle Object (24 B)
      </text>
      <rect x="46" y="110" width="134" height="22" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="113" y="125" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        +0: vptr (8 B!)
      </text>
      <text x="113" y="148" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        +8: f64 x, +16: f64 y
      </text>

      <line x1="188" y1="121" x2="226" y2="121" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#vt-arr)" />

      <rect x="230" y="84" width="164" height="82" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="312" y="102" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        .rodata Circle::vtable
      </text>
      <text x="240" y="120" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        [-16] offset-to-top
      </text>
      <text x="240" y="135" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        [-8]  RTTI typeinfo*
      </text>
      <text x="240" y="151" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        [+0]  &amp;Circle::area
      </text>

      <text x="38" y="196" fontSize="9.2" fill="var(--text-secondary)">
        Thin 8 B pointer (Shape*), but every instance pays +8 B for vptr.
      </text>

      {/* Right: Rust */}
      <rect x="430" y="46" width="388" height="174" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="446" y="68" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        B. Rust &amp;dyn Trait: 16 B Fat Pointer (No Struct Bloat)
      </text>

      <rect x="446" y="84" width="150" height="60" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="521" y="102" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        &amp;dyn Shape (16 B)
      </text>
      <text x="456" y="120" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">
        +0: data_ptr ──────►
      </text>
      <text x="456" y="135" fontSize="9" fontFamily="var(--font-mono)" fill="var(--purple)">
        +8: vtable_ptr ───►
      </text>

      <rect x="634" y="78" width="168" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="718" y="96" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Circle (16 B only!)
      </text>
      <text x="718" y="112" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        +0: f64 x, +8: f64 y
      </text>

      <rect x="634" y="130" width="168" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="718" y="147" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        &lt;Circle as Shape&gt;::VT
      </text>
      <text x="644" y="162" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        drop_in_place, size, align
      </text>
      <text x="644" y="176" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        [+24] &amp;Circle::area
      </text>

      <line x1="596" y1="115" x2="630" y2="100" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#vt-arr-ok)" />
      <line x1="596" y1="132" x2="630" y2="154" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#vt-arr)" />

      <text x="446" y="205" fontSize="9.1" fill="var(--text-secondary)">
        Types (u64, [f64; 2]) gain traits later with zero vptr overhead!
      </text>
    </svg>
  );
}

function StackFrameAnatomySvg() {
  return (
    <svg
      viewBox="0 0 840 248"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="System V AMD64 stack frame layout showing high-to-low memory growth, caller stack arguments, return address, saved RBP frame pointer, callee-saved registers, and 128-byte Red Zone"
    >
      <rect x="8" y="8" width="824" height="232" rx="12" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="24" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        System V AMD64 Stack Frame Anatomy (Stack Grows Downward Toward Lower Addresses)
      </text>

      {/* Left: Stack Memory */}
      <text x="44" y="54" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        HIGH ADDR (Caller)
      </text>

      <rect x="44" y="62" width="380" height="26" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="234" y="79" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        [%rbp + 16]: 7th+ int stack args (16 B aligned pre-CALL)
      </text>

      <rect x="44" y="92" width="380" height="26" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="234" y="109" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        [%rbp + 8]: Return Addr (pushed by call; rsp%16 == 8)
      </text>

      <rect x="44" y="122" width="380" height="26" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="234" y="139" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        [%rbp + 0]: Saved Caller %rbp  (restores %rsp % 16 == 0!)
      </text>

      <rect x="44" y="152" width="380" height="34" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="234" y="167" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Saved Callee-Saved Regs (%rbx, %r12–%r15) + Locals / Spills
      </text>
      <text x="234" y="180" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        [%rsp] sits at bottom of aligned frame
      </text>

      <rect x="44" y="190" width="380" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeDasharray="4 2" />
      <text x="234" y="208" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        [%rsp - 1 .. %rsp - 128]: 128 B Red Zone (Leaf-Only Scratch!)
      </text>

      {/* Right: Register Contract Panel */}
      <rect x="444" y="48" width="372" height="174" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="460" y="70" fontSize="10.6" fontWeight="700" fill="var(--text)">
        Caller-Saved vs. Callee-Saved Partition
      </text>
      <text x="460" y="92" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Caller-Saved (Volatile across call):
      </text>
      <text x="460" y="108" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        x86-64: rax, rcx, rdx, rsi, rdi, r8–r11, xmm0–xmm15
      </text>
      <text x="460" y="123" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ARM64:  x0–x18, v0–v7, v16–v31 (plus LR x30)
      </text>

      <text x="460" y="150" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Callee-Saved (Must be restored before ret):
      </text>
      <text x="460" y="166" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        x86-64: rbx, rbp, rsp, r12–r15
      </text>
      <text x="460" y="181" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ARM64:  x19–x28, x29 (FP), sp, low 64b of v8–v15
      </text>
      <text x="460" y="206" fontSize="9" fill="var(--text-muted)">
        Leaf functions favor caller-saved regs to skip prologue push/pop!
      </text>
    </svg>
  );
}

export const dataLayoutAndCallingConventionsTopic: Topic = {
  id: 'data-layout-calling-conventions',
  number: '3.2',
  title: 'Data Layout, Calling Conventions & Application Binary Interfaces (ABI)',
  summary:
    'Lowering typed values into aligned memory and CPU register contracts: struct padding and field reordering, niche enums, vtables, System V AMD64 vs. ARM64 (AAPCS64) calling conventions, fleet frame pointers, tail calls, and Foreign Function Interface (FFI) safety.',
  status: 'ready',
  sections: [
    {
      id: 'sec-struct-layout-padding-vtables',
      number: '3.2.1',
      title: 'Data Layout in Memory: Alignment, Padding, Reordering & Vtables',
      depth: 'internals',
      summary:
        'Natural alignment rules, internal and tail padding math, Rust repr(Rust) field reordering and niche optimization, C++ embedded vtables vs. Rust fat pointers, and cache-line packing diagnostics.',
      prerequisites: ['sec-type-systems-bidirectional-variance'],
      terms: [
        'Natural Alignment & Padding',
        'repr(C) vs. repr(Rust)',
        'Niche Optimization',
        'Virtual Method Table (VTable) & Fat Pointer',
        'Cache-Line Packing (pahole)',
      ],
      slides: [
        {
          id: 'natural-alignment-and-padding-rules',
          title: 'Struct Memory Layout: Natural Alignment, Internal & Tail Padding',
          subtitle:
            'Why Central Processing Units (CPUs) align loads to powers of two and how source-order struct fields can silently waste 40–50% of memory bandwidth',
          tag: 'Basics + Formal Rules · Memory Layout',
          fragments: 2,
          takeaway:
            'Every field must sit at an offset divisible by its alignment, and total sizeof must be a multiple of max field alignment—creating internal padding between fields and tail padding at the end.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <StructPaddingComparisonSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <Derivation
                    title="Exact Offset & Sizeof Formula for struct Bad { bool a; u64 b; u8 c; }"
                    revealAllByDefault={false}
                    steps={[
                      {
                        label: 'Alignment Rule for Field i',
                        tex: '\\text{offset}_i = \\left\\lceil \\frac{\\text{cursor}}{\\text{align}_i} \\right\\rceil \\cdot \\text{align}_i',
                        note: 'Hardware memory buses fetch aligned 4/8/16B words; misaligned accesses split across cache lines or trap on strict architectures.',
                      },
                      {
                        label: 'Place a (1B) and b (8B)',
                        tex: '\\text{off}(a) = 0, \\quad \\text{cursor}=1 \\implies \\text{off}(b) = \\lceil 1/8 \\rceil \\cdot 8 = 8 \\text{ (7 B pad)}',
                        note: '7 dead bytes [1..7] inserted before 8-byte u64 b.',
                      },
                      {
                        label: 'Place c (1B) & Apply Tail Padding',
                        tex: '\\text{off}(c) = 16, \\quad \\text{sizeof}(S) = \\left\\lceil \\frac{17}{\\max_i \\text{align}_i} \\right\\rceil \\cdot 8 = 24\\text{ B}',
                        note: 'Tail padding [17..23] ensures that in Bad arr[10], arr[1].b at byte 24+8=32 stays 8-byte aligned!',
                      },
                    ]}
                  />
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <Callout kind="invariant" title="Why Tail Padding Exists (Array Stride Invariant)">
                    Without 7 bytes of tail padding, <code>sizeof(Bad)</code> would be 17 bytes. In
                    an array <code>Bad arr[2]</code>, <code>arr[1]</code> would start at byte 17,
                    putting <code>arr[1].b</code> at offset 25—violating 8-byte alignment! Therefore{' '}
                    <code>sizeof(T)</code> is ALWAYS a multiple of <code>alignof(T)</code>.
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Now that every expression has a verified static type, the compiler must decide where
                its bits actually live in RAM. An <strong>Application Binary Interface (ABI)</strong>{' '}
                is the machine-level contract governing struct byte offsets, padding, register usage,
                and stack frames so independently compiled functions agree on every byte.
              </p>
              <ol>
                <li>
                  <strong>Why natural alignment exists:</strong> CPUs fetch memory in aligned 4-, 8-,
                  or 16-byte chunks. Under <strong>natural alignment</strong>, a field of size{' '}
                  <MathFormula tex="k" /> must sit at a byte offset divisible by{' '}
                  <MathFormula tex="k" /> (so a <code>u64</code> starts at 0, 8, 16, …). Placing a{' '}
                  <code>u64</code> at byte 1 forces extra bus cycles, splits a single load across
                  two cache lines, or triggers a hardware fault on strict RISC cores.
                </li>
                <li>
                  <strong>Trace Row A (repr(C) — 24 B):</strong> C and C++ promise to keep fields in
                  exact source declaration order. Placing <code>bool a</code> (1 B) at offset 0 leaves
                  the cursor at byte 1, forcing <strong>7 bytes of internal padding</strong> [1..7]
                  before <code>u64 b</code> [8..15]. Then <code>u8 c</code> sits at byte 16.
                </li>
                <li>
                  <strong>Why tail padding is mandatory:</strong> At byte 17, you might expect{' '}
                  <code>sizeof(Bad) = 17</code>. Walk through an array <code>Bad arr[2]</code>: if
                  each element were 17 bytes, <code>arr[1]</code> would start at byte 17, placing{' '}
                  <code>arr[1].b</code> at offset 25 — breaking 8-byte alignment! Rounding total size
                  up to a multiple of max alignment (8) appends <strong>7 bytes of tail padding</strong>{' '}
                  [17..23], giving 24 B total.
                </li>
                <li>
                  <strong>Trace Row B (repr(Rust) — 16 B):</strong> Sorting fields descending by
                  alignment (<code>b</code>, then <code>a</code>, then <code>c</code>) removes all
                  internal padding, cutting the struct from 24 B to 16 B — saving 33% RAM and fitting
                  more elements into every 64-byte L1 cache line.
                </li>
              </ol>
            </>
          ),
          references: [
            {
              label: 'The Lost Art of Structure Packing',
              authors: 'Raymond, E. S.',
              venue: 'catb.org Technical Monograph',
              year: 2014,
              note: 'Classic hands-on guide to struct alignment, padding elimination, and pointer slop.',
            },
          ],
          terms: ['Natural Alignment & Padding'],
        },
        {
          id: 'rust-repr-reordering-and-niche-enums',
          title: 'Compiler Reordering (repr(Rust)) & Discriminated Union Niche Packing',
          subtitle:
            'How modern compilers sort fields automatically, randomize layouts to catch ABI assumptions, and fold enum tags into unused bit-patterns (niches)',
          tag: 'Mechanism + SOTA · Layout Optimization',
          fragments: 2,
          takeaway:
            'Rust’s default repr(Rust) sorts fields to minimize padding (and supports -Z randomize-layout to catch unsafe UB), while niche optimization eliminates discriminant tags on Option<&T>, Result<(), E>, and enums.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <BitField
                title="Discriminated Enum Layout: Explicit 16-Byte Tag vs. 8-Byte Niche-Packed Option<&T>"
                wordWidthLabel="64-bit representation comparison"
                defaultSelectedId="niche"
                segments={[
                  {
                    id: 'c-tag',
                    bits: '127:120',
                    name: 'C tag (u8)',
                    value: '0 | 1',
                    widthWeight: 1,
                    tone: 'purple',
                    description: 'Explicit 1-byte discriminant for C/repr(C) tagged union { u8 tag; T* ptr; }.',
                    hardwareEffect: 'Forces 7 bytes of alignment padding before the 8-byte pointer.',
                  },
                  {
                    id: 'c-pad',
                    bits: '119:64',
                    name: 'Padding (7 B)',
                    value: 'uninit',
                    widthWeight: 2,
                    tone: 'danger',
                    description: 'Dead bytes required so ptr sits at an 8-byte aligned offset.',
                    hardwareEffect: 'Doubles memory footprint to 16 B; halves L1 cache capacity.',
                  },
                  {
                    id: 'c-ptr',
                    bits: '63:0',
                    name: 'Payload ptr',
                    value: '0x7fff...',
                    widthWeight: 3,
                    tone: 'ok',
                    description: '64-bit virtual address payload.',
                    hardwareEffect: 'C caller must explicitly check tag before dereferencing.',
                  },
                  {
                    id: 'niche',
                    bits: '63:0 (Rust)',
                    name: 'Option<&T> Niche',
                    value: '0x0 = None',
                    widthWeight: 3,
                    tone: 'teal',
                    description: 'Safe &T / Box<T> / NonNull<T> forbids null (0x0). Rust’s layout engine repurposes 0x0 to represent None with ZERO tag bytes!',
                    hardwareEffect: 'Fits in 1 machine register (%rax / x0); sizeof = 8 B total!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Multi-Level Niche Propagation</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Niches compose across structs! A <code>bool</code> only uses values{' '}
                      <code>0</code> and <code>1</code> (254 invalid bit-patterns!). So{' '}
                      <code>Option&lt;bool&gt;</code> is still <strong>1 byte</strong> (using{' '}
                      <code>2</code> for <code>None</code>), and{' '}
                      <code>enum State &#123; A, B(NonZeroU64) &#125;</code> is <strong>8 bytes</strong>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <Callout kind="research" title="2024–2026 SOTA: -Z randomize-layout &amp; Undefined Layout">
                    Because <code>repr(Rust)</code> makes zero Application Binary Interface (ABI)
                    stability guarantees, Rust ships <code>-Z randomize-layout</code> in Continuous
                    Integration (CI) fuzzers to intentionally scramble struct field order per build,
                    exposing unsafe code that illegally casts <code>repr(Rust)</code> pointers across
                    Foreign Function Interface (FFI) boundaries.
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Click each segment of the <code>BitField</code> diagram above to compare how C and
                Rust lay out a nullable pointer or tagged enum in memory:
              </p>
              <ol>
                <li>
                  <strong>Explicit C Tagged Union (16 B):</strong> A manual C struct{' '}
                  <code>&#123; u8 tag; T* ptr; &#125;</code> stores a 1-byte discriminant at the
                  front, forcing <strong>7 bytes of dead alignment padding</strong> before the
                  8-byte pointer. That doubles memory usage to 16 B and forces two machine registers
                  to pass the value by value.
                </li>
                <li>
                  <strong>Rust Niche Optimization (8 B):</strong> A <strong>niche</strong> is an
                  invalid bit-pattern that a type&apos;s invariant guarantees can never occur in a
                  valid value. Safe references (<code>&amp;T</code>), owned boxes (<code>Box&lt;T&gt;</code>),
                  and <code>NonNull&lt;T&gt;</code> can <em>never</em> hold address <code>0x0</code>.
                  The compiler silently repurposes <code>0x0</code> to encode <code>None</code> —
                  zero tag byte, zero padding, and the entire <code>Option&lt;&amp;T&gt;</code> fits
                  in one 64-bit register!
                </li>
                <li>
                  <strong>Multi-level propagation &amp; UB hazard:</strong> Niches compose through
                  nested types: <code>bool</code> only permits 0 and 1, leaving 254 spare values so{' '}
                  <code>Option&lt;bool&gt;</code> remains 1 byte. The flip side is strictness: if
                  unsafe code ever writes <code>0</code> into a <code>NonZeroU64</code> or{' '}
                  <code>&amp;T</code>, the compiler interprets it as <code>None</code> — immediate
                  Undefined Behavior! That is why <code>-Z randomize-layout</code> exists in CI: it
                  scrambles <code>repr(Rust)</code> field order to catch unsafe code assuming C-like
                  offsets.
                </li>
              </ol>
            </>
          ),
          references: [
            {
              label: 'The Rust Reference: Type Layout & Representations',
              authors: 'The Rust Project Developers',
              venue: 'doc.rust-lang.org/reference/type-layout.html',
              year: 2024,
              note: 'Documents repr(Rust), repr(C), repr(packed), and discriminant/niche layout rules.',
            },
          ],
          terms: ['repr(C) vs. repr(Rust)', 'Niche Optimization'],
        },
        {
          id: 'vtables-and-fat-pointers',
          title: 'Dynamic Dispatch in Memory: C++ VTables vs. Rust Fat Pointers',
          subtitle:
            'Embedded vptr headers and multiple-inheritance this pointer thunks vs. non-intrusive 16-byte (data_ptr, vtable_ptr) wide pointers',
          tag: 'Internals · Polymorphic Layout',
          fragments: 2,
          takeaway:
            'C++ embeds a vptr inside every polymorphic object (keeping pointers 8 bytes), whereas Rust/Go keep concrete structs unbloated and attach the vtable pointer alongside the data pointer in a 16-byte fat pointer.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <VtableVsFatPointerSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">C++ Multiple Inheritance &amp; this Thunks</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      When <code>class D : public A, public B</code> has virtual methods in both
                      bases, <code>D</code> embeds <strong>two</strong> <code>vptr</code>s. Casting{' '}
                      <code>D*</code> to <code>B*</code> shifts the pointer by{' '}
                      <code>+sizeof(A)</code>; calling an overridden method runs a tiny{' '}
                      <strong>adjustor thunk</strong> (<code>sub rdi, sizeof(A); jmp D::fn</code>).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Trade-Off: Cache Footprint vs. Pointer Size
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In a <code>Vec&lt;Circle&gt;</code> of 10M objects, C++ pays 80 MB just for
                      redundant <code>vptr</code> fields even when called statically. Rust pays{' '}
                      <strong>0 bytes</strong> per element and only widens pointers to 16 B when
                      explicitly coerced to <code>&amp;dyn Trait</code> (fitting in 2 registers!).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Whenever a program invokes a method on an unknown concrete type at runtime (dynamic
                dispatch), the compiler needs a <strong>Virtual Method Table (VTable)</strong> — a
                read-only array of function pointers stored in <code>.rodata</code>. The diagram
                contrasts the two classic strategies for finding that table:
              </p>
              <ol>
                <li>
                  <strong>Left — C++ Embedded vptr (Intrusive):</strong> Every instance of a class
                  with at least one <code>virtual</code> method stores a hidden 8-byte pointer
                  called a <strong>vptr</strong> at offset <code>+0</code>. Passing a{' '}
                  <code>Shape*</code> pointer stays a thin 8-byte register, but <em>every</em>{' '}
                  <code>Circle</code> grows from 16 B to 24 B — even if you store 10 million circles
                  in a contiguous vector and never dispatch dynamically! Under the Itanium C++ ABI,
                  the two slots <em>before</em> the vtable pointer (<code>[-8]</code> and{' '}
                  <code>[-16]</code>) store Run-Time Type Information (RTTI) and{' '}
                  <em>offset-to-top</em> so <code>dynamic_cast</code> can recover the full object.
                </li>
                <li>
                  <strong>Right — Rust &amp; Go Fat Pointer (Non-Intrusive):</strong> A{' '}
                  <strong>fat pointer</strong> (wide pointer) keeps concrete structs like{' '}
                  <code>Circle</code> completely free of hidden headers (16 B only) and bundles two
                  pointers at the reference site: <code>(data_ptr, vtable_ptr)</code> = 16 B, which
                  still fits cleanly in two 64-bit registers! That design also lets primitive types
                  like <code>u64</code> or <code>[f64; 2]</code> implement new traits retroactively
                  without modifying their memory layout.
                </li>
              </ol>
              <p>
                Watch Fragment 1 for C++ multiple inheritance: when a class inherits from two
                polymorphic bases <code>A</code> and <code>B</code>, it embeds two <code>vptr</code>s
                and uses tiny <strong>adjustor thunks</strong> to subtract <code>sizeof(A)</code>{' '}
                from <code>this</code> before jumping into the overridden method body.
              </p>
            </>
          ),
          references: [
            {
              label: 'Itanium C++ ABI Specification (Virtual Table Layout)',
              authors: 'CodeSourcery / LLVM / GCC Maintainers',
              venue: 'itanium-cxx-abi.github.io',
              year: 2023,
              note: 'Defines vptr placement, negative-offset RTTI/offset-to-top fields, and multiple-inheritance thunks.',
            },
          ],
          terms: ['Virtual Method Table (VTable) & Fat Pointer'],
        },
        {
          id: 'staff-cache-line-packing-and-pahole',
          title: 'Staff Application: Cache-Line Packing, False Sharing & pahole Audits',
          subtitle:
            'Cutting Level 1 (L1) cache misses and multi-core cache-line bouncing in high-frequency packet/telemetry structs using pahole, -Wpadded, and static size assertions',
          tag: 'Staff App · Memory Performance',
          fragments: 1,
          takeaway:
            'At Staff/Principal scale, struct layout drives L1 cache hit rates and cross-core false sharing; use pahole and compile-time size assertions to lock hot structs inside a single 64-byte cache line.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CodeWalkthrough
                title="Auditing & Packing a 128B Hot Struct Down to 64B (One Cache Line) via pahole"
                filename="hot_packet_audit.c"
                language="c"
                code={`#include <stdint.h>
#include <stdalign.h>

// BEFORE: 56 bytes (spills quickly once more fields are added) -> 21 B wasted holes!
struct ConnMetricsBad {
  uint8_t  state;        // offset 0  (1B) + 7B pad!
  uint64_t rx_bytes;     // offset 8  (8B)
  uint16_t port;         // offset 16 (2B) + 6B pad!
  uint64_t tx_bytes;     // offset 24 (8B)
  uint32_t conn_id;      // offset 32 (4B) + 4B pad!
  uint64_t last_seen_ns; // offset 40 (8B)
  uint8_t  flags;        // offset 48 (1B) + 7B tail pad! -> sizeof = 56 B!
};

// AFTER: Reordered + hot/cold split + static_assert lock (32 bytes -> 2 per 64B line!)
struct ConnMetricsGood {
  uint64_t rx_bytes;     // offset 0  (8B)
  uint64_t tx_bytes;     // offset 8  (8B)
  uint64_t last_seen_ns; // offset 16 (8B)
  uint32_t conn_id;      // offset 24 (4B)
  uint16_t port;         // offset 28 (2B)
  uint8_t  state;        // offset 30 (1B)
  uint8_t  flags;        // offset 31 (1B) -> 0 bytes wasted! sizeof = 32 B!
};
_Static_assert(sizeof(struct ConnMetricsGood) <= 64, "Must fit 1 cache line!");`}
                steps={[
                  {
                    title: 'Diagnosing Padding Holes with pahole & -Wpadded',
                    lines: [5, 6, 7, 8, 9, 10, 11, 12],
                    tag: 'pahole -C',
                    explanation:
                      'Running pahole -C ConnMetricsBad binary.o reads DWARF debug types and highlights every hole (/* XXX 7 bytes hole */). Crossing 64 bytes doubles L1 cache-line fills per array element!',
                  },
                  {
                    title: 'Zero-Hole Descending Alignment Sort',
                    lines: [16, 17, 18, 19, 20, 21, 22],
                    tag: '0 B Waste',
                    explanation:
                      'Ordering u64 (8B) → u32 (4B) → u16 (2B) → u8 + u8 packs all 32 payload bytes into 32 bytes cleanly—fitting TWO structs per 64-byte L1 cache line.',
                  },
                  {
                    title: 'Compile-Time CI Guardrail',
                    lines: [24],
                    tag: 'Static Assert',
                    explanation:
                      'Pinning _Static_assert(sizeof(...) <= 64) (or Rust const _: () = assert!(size_of::<T>() <= 64);) prevents future PRs from silently regressing struct density.',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="pitfall" title="False Sharing: When Packing Too Tightly Hurts">
                  When two <strong>distinct CPU cores</strong> concurrently increment adjacent{' '}
                  <code>atomic_u64</code> counters packed into the <em>same</em> 64-byte cache
                  line, Modified-Exclusive-Shared-Invalid (MESI) cache-coherency invalidations ping-pong the line between cores! For
                  per-core counters, intentionally separate fields with{' '}
                  <code>alignas(64)</code> (<code>#[repr(align(64))]</code>), whereas for
                  read-mostly/single-owner hot structs, pack tightly.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three steps of <code>hot_packet_audit.c</code> above as a practical
                production checklist:
              </p>
              <ol>
                <li>
                  <strong>1. Measure real binaries with pahole:</strong> In <code>ConnMetricsBad</code>,
                  small integers interleaved between <code>uint64_t</code> fields create 24 bytes of
                  dead holes (7 + 6 + 4 + 7 = 24 B wasted out of 56 B — over 42% air!). Running{' '}
                  <code>pahole --holes=1</code> against a release binary with DWARF debug symbols
                  prints the exact offset and hole size of every struct in seconds.
                </li>
                <li>
                  <strong>2. Reorder descending by alignment:</strong> Placing all 8-byte fields
                  first, then 4-, 2-, and 1-byte fields shrinks the exact same payload from 56 B
                  down to <strong>32 B</strong> with zero holes — fitting <em>two</em> connection
                  records inside every single 64-byte L1 cache line instead of barely one.
                </li>
                <li>
                  <strong>3. Guard against regressions &amp; avoid packed traps:</strong> Lock the
                  budget with <code>_Static_assert</code> so future pull requests fail immediately
                  at compile time if a field addition bloats the struct past 64 B. Crucially,{' '}
                  <strong>never</strong> fix holes with <code>__attribute__((packed))</code> on hot
                  paths: misaligned loads hurt CPU throughput and taking the address of a misaligned
                  field is Undefined Behavior in both C and Rust! And remember the{' '}
                  <strong>false sharing</strong> exception in the callout: counters written
                  simultaneously by different CPU cores must be deliberately <em>separated</em> to
                  distinct 64-byte lines with <code>alignas(64)</code>.
                </li>
              </ol>
            </>
          ),
          references: [
            {
              label: 'Systems Performance: Enterprise and the Cloud (2nd Edition)',
              authors: 'Gregg, B.',
              venue: 'Addison-Wesley, Ch. 6 (CPUs & Memory Cache Lines)',
              year: 2020,
              note: 'Analyzes L1 cache-line alignment, false sharing, and hardware performance counters.',
            },
          ],
          terms: ['Cache-Line Packing (pahole)'],
        },
        {
          id: 'check-struct-layout-niche',
          title: 'Diagnostic Check: Struct Padding Math & Niche Optimization',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 3.2.1',
          fragments: 0,
          takeaway:
            'C struct layout respects declaration order with internal + tail padding; Rust can reorder fields and pack Option<&T> / Option<NonNull<T>> into 8 bytes via null-pointer niches.',
          visual: (
            <CheckQuestion
              scenario="Consider C struct S { uint8_t a; uint32_t b; uint8_t c; }; vs. Rust struct R { a: u8, b: u32, c: u8 } and Option<&u64> on a 64-bit machine."
              prompt="What are sizeof(struct S) in C, size_of::<R>() in Rust, and size_of::<Option<&u64>>() in Rust?"
              options={[
                {
                  id: 'a',
                  label: 'C sizeof(S) = 12 B; Rust size_of::<R>() = 8 B; Option<&u64> = 8 B',
                  detail: 'C: a@0 +3pad + b@4..7 + c@8 +3tail = 12B. Rust reorders b@0..3, a@4, c@5 +2tail = 8B; niche packs Option<&u64> into 8B.',
                },
                {
                  id: 'b',
                  label: 'C sizeof(S) = 9 B; Rust size_of::<R>() = 6 B; Option<&u64> = 16 B',
                  detail: 'Structs omit tail padding unless placed inside an array.',
                },
                {
                  id: 'c',
                  label: 'C sizeof(S) = 12 B; Rust size_of::<R>() = 12 B; Option<&u64> = 9 B',
                  detail: 'Rust keeps source order by default unless #[repr(packed)] is added.',
                },
                {
                  id: 'd',
                  label: 'C sizeof(S) = 16 B; Rust size_of::<R>() = 8 B; Option<&u64> = 16 B',
                  detail: 'All structs on 64-bit CPUs align to 8 bytes automatically.',
                },
              ]}
              correctId="a"
              explanation="In C (repr(C)), a (1B) sits at offset 0, forcing 3B internal padding before 4B-aligned b at [4..7], then c at offset 8, plus 3B tail padding to reach a multiple of max_align=4 → 12 B. Rust repr(Rust) sorts b (4B) first, followed by a (1B) and c (1B) + 2B tail → 8 B. Finally, &u64 cannot be null (0x0), so Rust encodes None as 0x0 inside the 8-byte pointer!"
            />
          ),
          notes: (
            <p>
              Double-check every single byte offset by hand to make the rule permanent: in C,{' '}
              <code>a</code> lands at 0, <code>b</code> needs a multiple of 4 so bytes 1–3 are
              padding and <code>b</code> occupies 4–7, <code>c</code> lands at 8, and total size 9
              rounds up to the next multiple of 4 → <strong>12 B</strong>. Rust reorders{' '}
              <code>b</code> to 0–3, <code>a</code> to 4, <code>c</code> to 5, rounding 6 up to{' '}
              <strong>8 B</strong>. And because safe <code>&amp;u64</code> cannot be null,{' '}
              <code>None</code> reuses bit-pattern <code>0x0</code> inside those same 8 bytes. Next
              in Section 3.2.2, we see how the ABI carries these exact sized values across function
              calls!
            </p>
          ),
        },
      ],
    },
    {
      id: 'sec-calling-conventions-abi-ffi',
      number: '3.2.2',
      title: 'Calling Conventions, Application Binary Interfaces (ABI) & FFI Safety',
      depth: 'sota',
      summary:
        'Register classes and stack alignment in System V AMD64 vs. ARM64 (AAPCS64), frame pointers for fleet-wide perf/eBPF unwinding, tail-call invariants, Itanium C++ mangling, and FFI ABI safety.',
      prerequisites: ['sec-struct-layout-padding-vtables'],
      terms: [
        'System V AMD64 vs. AAPCS64 ABI',
        'Caller-Saved vs. Callee-Saved Registers',
        '128-Byte Red Zone',
        'Frame Pointer (-fno-omit-frame-pointer)',
        'Tail-Call Optimization (TCO)',
        'Itanium C++ Name Mangling & FFI',
      ],
      slides: [
        {
          id: 'stack-frame-and-caller-vs-callee-saved',
          title: 'Anatomy of a Stack Frame & Register Save Partition',
          subtitle:
            'How caller-saved vs. callee-saved register splits minimize memory traffic, and why 16-byte stack alignment must hold before every call',
          tag: 'Basics + Internals · Call Frames',
          fragments: 2,
          takeaway:
            'Partitioning registers into caller-saved (volatile) and callee-saved (preserved) lets leaf functions run without stack spills while preserving caller state across deep calls; 16-byte stack alignment guards SIMD instructions.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <StackFrameAnatomySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Why Partition Registers?</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If <em>all</em> registers were caller-saved, callers would spill every live
                      variable around every call; if <em>all</em> were callee-saved, every tiny leaf
                      helper would push/pop registers it touches. Splitting into ~half caller-saved
                      and ~half callee-saved balances both!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <Callout kind="pitfall" title="16-Byte Stack Alignment &amp; SSE Segfaults">
                    On x86-64, <code>call</code> pushes an 8-byte return address, leaving{' '}
                    <code>%rsp % 16 == 8</code> at callee entry. If a hand-written assembly stub
                    calls <code>printf</code> without pushing an 8-byte reg or{' '}
                    <code>sub $8, %rsp</code>, GCC/Clang&apos;s aligned 16-byte Streaming SIMD
                    Extensions (SSE) spill <code>movaps [rsp], xmm0</code> triggers a{' '}
                    <strong>SIGSEGV general protection fault</strong>!
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the stack diagram from top (high addresses) to bottom (low addresses) — remember
                that on both x86-64 and ARM64, the call stack grows <em>downward</em> toward lower
                memory addresses whenever values are pushed.
              </p>
              <ol>
                <li>
                  <strong>Return address &amp; 16-byte alignment:</strong> Before executing{' '}
                  <code>call</code>, the caller guarantees <code>%rsp % 16 == 0</code>. The x86-64{' '}
                  <code>call</code> instruction pushes the 8-byte return address onto the stack, so
                  at the very first instruction of the callee, <code>%rsp % 16 == 8</code>. Pushing
                  the caller&apos;s 8-byte frame pointer <code>%rbp</code> brings{' '}
                  <code>%rsp</code> right back to a 16-byte boundary! Forgetting that alignment in
                  hand-written assembly causes 16-byte SIMD moves like <code>movaps</code> to fault
                  immediately with a SIGSEGV.
                </li>
                <li>
                  <strong>Why split caller-saved vs. callee-saved?</strong> Think of it as an
                  economic contract. A <strong>caller-saved</strong> (volatile) register may be
                  freely overwritten by any function you call — ideal for short-lived scratch values
                  inside leaf functions that never call anything else. A <strong>callee-saved</strong>{' '}
                  (preserved) register must hold its original value when the callee returns — ideal
                  for loop counters or pointers that must survive across many nested calls.
                </li>
                <li>
                  <strong>The 128-byte Red Zone (dashed green box):</strong> On System V AMD64 user
                  space, the 128 bytes directly <em>below</em> <code>%rsp</code> are reserved from
                  OS signal handlers, allowing tiny leaf functions to store locals there without
                  even adjusting <code>%rsp</code>!
                </li>
                <li>
                  <strong>ARM64 contrast:</strong> Instead of pushing the return address to memory,
                  ARM64&apos;s branch-and-link instruction (<code>bl</code>) saves it straight into
                  the hardware <strong>Link Register (x30)</strong>, eliminating memory traffic for
                  leaf calls entirely.
                </li>
              </ol>
            </>
          ),
          references: [
            {
              label: 'System V Application Binary Interface: AMD64 Architecture Processor Supplement (v1.0)',
              authors: 'Matz, M., Hubička, J., Jaeger, A., & Mitchell, M.',
              venue: 'x86-64 psABI Specification',
              year: 2018,
              note: 'Canonical specification for stack alignment, caller/callee-saved registers, and the 128-byte Red Zone.',
            },
          ],
          terms: ['Caller-Saved vs. Callee-Saved Registers', '128-Byte Red Zone'],
        },
        {
          id: 'sysv-amd64-vs-aapcs64-abi',
          title: 'System V AMD64 vs. ARM64 (AAPCS64): Struct Passing & Red Zone',
          subtitle:
            'Comparing integer/Floating-Point (FP) register banks, eightbyte struct classification vs. Homogeneous Floating-point Aggregates (HFA), indirect sret returns, and Red Zone rules',
          tag: 'Internals · ABI Comparison',
          fragments: 2,
          takeaway:
            'System V AMD64 packs <=16B structs into up to two General-Purpose Registers (GPRs) or SSE registers and grants a 128B Red Zone; AAPCS64 offers 8 GPRs, 8 FP/SIMD regs, dedicated x8 indirect return, and zero Red Zone.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <StateTrace
                title="Side-by-Side ABI Contract: System V AMD64 (Linux/macOS x64) vs. ARM64 (AAPCS64)"
                columns={['ABI Dimension', 'System V AMD64 (x86-64)', 'ARM64 AAPCS64 (Linux / Apple)']}
                steps={[
                  {
                    label: 'Arg Registers',
                    summary: 'Integer/pointer and Floating-Point (FP) argument counters increment independently on both architectures.',
                    state: {
                      'Integer / Ptr Args': '6 regs: rdi, rsi, rdx, rcx, r8, r9',
                      'FP / Vector Args': '8 regs: xmm0–xmm7',
                      'Return Registers': 'rax, rdx (int) | xmm0, xmm1 (FP)',
                      'Indirect Return (sret)': 'Steals rdi (arg #0)!',
                    },
                  },
                  {
                    label: 'AAPCS64 Comparison',
                    summary: 'Switch focus to ARM64 AAPCS64: 2 extra int regs and a dedicated indirect return pointer register x8.',
                    status: 'ok',
                    state: {
                      'Integer / Ptr Args': '8 regs: x0–x7 (spills at arg #9)',
                      'FP / Vector Args': '8 regs: v0–v7 (d0–d7 / q0–q7)',
                      'Return Registers': 'x0, x1 (or x0..x7 / v0..v3 HFA)',
                      'Indirect Return (sret)': 'Dedicated x8 (never shifts x0..x7!)',
                    },
                  },
                  {
                    label: 'Struct Passing',
                    summary: 'How structs passed by value are split across registers vs. passed via stack/pointer.',
                    state: {
                      'SysV <= 16 B Struct': 'Split into 2 eightbytes (INTEGER or SSE)',
                      'SysV > 16 B Struct': 'MEMORY class (copied onto caller stack)',
                      'AAPCS64 <= 16 B / HFA': 'x0..x1 or up to 4 floats in v0..v3 (HFA)',
                      'AAPCS64 > 16 B (non-HFA)': 'Caller copies & passes pointer in xN',
                    },
                  },
                  {
                    label: 'Red Zone & Kernel',
                    summary: 'Why the OS kernel disables the 128-byte Red Zone while user-space leaf functions love it.',
                    status: 'fault',
                    state: {
                      'SysV User-Space Red Zone': '128 B below %rsp safe from signals',
                      'Linux Kernel (-mno-red-zone)': 'MUST disable! HW interrupts push on %rsp',
                      'AAPCS64 / Windows x64': '0 B Red Zone (no guarantee below SP)',
                      'Variadic Float Hint': 'SysV uses %al = count of XMM regs (0..8)',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Homogeneous Floating-Point Aggregates (HFA)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      On ARM64 <code>AAPCS64</code>, a 4x4 matrix or quaternion struct containing up to
                      4 identical float/double fields (e.g., <code>struct Vec4 &#123; f64 x,y,z,w; &#125;</code>{' '}
                      = 32 bytes!) qualifies as an <strong>HFA</strong> and passes directly in{' '}
                      <code>d0–d3</code>—whereas System V AMD64 forces 32-byte structs onto the stack!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <Callout kind="pitfall" title="Kernel & Signal Pitfall: -mno-red-zone">
                    User-space signal handlers skip past the 128-byte Red Zone before writing signal
                    frames, making <code>[rsp - 8]</code> safe in leaf functions. Inside an OS
                    kernel, hardware interrupts push CPU flags directly at <code>[rsp]</code>,
                    silently clobbering Red Zone locals unless compiled with{' '}
                    <code>-mno-red-zone</code>!
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through all four rows of the <code>StateTrace</code> above to compare Linux/macOS
                x86-64 (<strong>System V AMD64</strong>) against 64-bit ARM (<strong>AAPCS64</strong>
                — Procedure Call Standard for the Arm 64-bit Architecture):
              </p>
              <ol>
                <li>
                  <strong>Independent integer &amp; FP banks:</strong> Both ABIs track integer and
                  floating-point argument registers separately. On SysV AMD64 you get 6 integer
                  registers (<code>rdi, rsi, rdx, rcx, r8, r9</code>) and 8 SSE registers (
                  <code>xmm0–xmm7</code>); on ARM64 you get 8 integer registers (<code>x0–x7</code>)
                  and 8 vector/FP registers (<code>v0–v7</code>). Interleaving floats does not eat
                  integer slots!
                </li>
                <li>
                  <strong>Indirect struct return (sret):</strong> When a returned struct is too big
                  for return registers, the caller allocates space in its own stack frame and passes
                  a hidden output pointer called <strong>sret</strong> (structure return). On SysV
                  AMD64, <code>sret</code> steals <code>%rdi</code> (shifting every explicit argument
                  right by one register!). ARM64 avoids that entire class of bugs by dedicating{' '}
                  <code>x8</code> exclusively to <code>sret</code>.
                </li>
                <li>
                  <strong>Struct passing &amp; HFA:</strong> SysV AMD64 classifies structs up to 16 B
                  into two 8-byte chunks (<em>eightbytes</em>) routed to GPRs or XMM regs; anything
                  larger spills to memory. ARM64 adds <strong>Homogeneous Floating-point Aggregates
                  (HFA)</strong>: a struct containing 1–4 identical float/double members (like a
                  32-byte <code>Vec4</code> of four <code>f64</code>s) passes directly in{' '}
                  <code>d0–d3</code> without touching the stack!
                </li>
                <li>
                  <strong>Red Zone &amp; Darwin nuance:</strong> User-space SysV AMD64 grants a
                  128-byte Red Zone below <code>%rsp</code>, which OS kernels <em>must</em> disable
                  via <code>-mno-red-zone</code> so hardware interrupts do not clobber leaf locals.
                  On Apple Silicon ARM64, note that <code>x18</code> is reserved by the OS and all
                  variadic arguments travel on the stack.
                </li>
              </ol>
            </>
          ),
          references: [
            {
              label: 'Procedure Call Standard for the Arm 64-bit Architecture (AAPCS64)',
              authors: 'Arm Limited',
              venue: 'ARM IHI 0055B / GitHub ABI Docs',
              year: 2023,
              note: 'Specifies x0–x7, v0–v7, x8 indirect return, HFA rules, and x29/x30 frame/link conventions.',
            },
          ],
          terms: ['System V AMD64 vs. AAPCS64 ABI'],
        },
        {
          id: 'frame-pointers-fleet-profiling-and-tco',
          title: '2024–2026 Fleet Reality: Frame Pointers, eBPF Unwinding & Tail-Call Invariants',
          subtitle:
            'Why Fedora, Ubuntu 24.04, Google, and Meta compile with -fno-omit-frame-pointer for fleet perf / Extended Berkeley Packet Filter (eBPF) profiling, and when Tail-Call Optimization (TCO) is legal',
          tag: '2024–2026 SOTA + Staff App · Unwinding & TCO',
          fragments: 2,
          takeaway:
            'Frame pointers (-fno-omit-frame-pointer) enable ~10x faster O(depth) in-kernel perf/eBPF stack unwinding at ~1–2% CPU cost, while Tail-Call Optimization requires identical callee-saved restoration and zero escaping stack pointers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SequenceDiagram
                title="Continuous Production Fleet Profiling: DWARF Unwinding vs. Frame-Pointer Chain"
                actors={[
                  { id: 'cpu', label: 'CPU PMU', sublabel: 'Perf Monitoring Unit · NMI @ 99 Hz' },
                  { id: 'ebpf', label: 'Kernel / eBPF', sublabel: 'bpf_get_stackid' },
                  { id: 'fp', label: 'RBP / X29 Chain', sublabel: '-fno-omit-fp' },
                  { id: 'dwarf', label: 'DWARF .eh_frame', sublabel: '16–64 KB copy' },
                ]}
                steps={[
                  {
                    from: 'cpu',
                    to: 'ebpf',
                    label: 'Non-Maskable Interrupt (NMI) Samples Instruction Pointer (RIP)',
                    detail:
                      'Production continuous profilers (Google Wide Profiling, Parca, Pyroscope) sample every core ~19–99 times/sec across millions of servers.',
                    cost: 'NMI trap',
                  },
                  {
                    from: 'ebpf',
                    to: 'fp',
                    label: 'With Frame Pointers: Walk rbp = *(rbp) Pointer Chain',
                    detail:
                      'In-kernel eBPF loops 10–60 pointers directly in < 1 μs ([rbp + 8] = return addr, [rbp] = prev frame). Works even for Just-In-Time (JIT) compilers and stripped binaries!',
                    cost: '~1 μs · 0 stack copy',
                  },
                  {
                    from: 'ebpf',
                    to: 'dwarf',
                    label: 'Without Frame Pointers: Copy Raw Stack + Offline DWARF Unwind',
                    detail:
                      'Kernel must copy 8–64 KB of raw user stack per sample into ring buffers and parse Debugging With Attributed Record Formats (DWARF) Call Frame Information (CFI) state machines in user space—blowing CPU/RAM budgets and dropping deep stacks.',
                    cost: '10–50x overhead',
                    kind: 'fault',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <Callout kind="production" title="2024–2026 Industry Shift: -fno-omit-frame-pointer">
                    Historically, <code>-O2</code> omitted <code>%rbp</code> to free one extra GPR
                    (since x86-64 only had 16 GPRs). By 2024 (Fedora 38+, Ubuntu 24.04 Noble, Rust{' '}
                    <code>-C force-frame-pointers=yes</code>), distros and hyperscalers flipped the
                    default ON: trading ~1–2% CPU overhead for always-on sub-percent eBPF flamegraphs!
                  </Callout>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <Callout kind="invariant" title="Tail-Call Optimization (TCO) ABI Invariants">
                    Replacing <code>call f; ret</code> with <code>jmp f</code> gives O(1) stack
                    depth for interpreters and state machines (e.g., Clang{' '}
                    <code>[[clang::musttail]]</code> used in Protobuf/V8). TCO is{' '}
                    <strong>illegal</strong> if: (1) a local stack pointer <code>&amp;buf</code>{' '}
                    escapes as an argument, (2) C++ non-trivial destructors must run after{' '}
                    <code>f</code> returns, or (3) callee needs more caller stack-arg bytes than
                    caller&apos;s own incoming frame provides!
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Follow the three messages in the sequence diagram to understand one of the biggest
                practical compiler-flag shifts of 2024–2026:
              </p>
              <ol>
                <li>
                  <strong>1. The sampling trap:</strong> Continuous fleet profilers interrupt every
                  CPU core ~19–99 times per second via a Non-Maskable Interrupt (NMI) and need the
                  full call stack of whatever code happened to be running at that microsecond.
                </li>
                <li>
                  <strong>2. Frame-pointer unwinding (fast path):</strong> A{' '}
                  <strong>frame pointer</strong> (<code>%rbp</code> on x86-64, <code>x29</code> on
                  ARM64) links every active stack frame into a singly-linked list in memory. Walking
                  it inside the kernel via eBPF takes two memory reads per frame (return address at{' '}
                  <code>[rbp+8]</code>, caller frame at <code>[rbp]</code>) — under 1 microsecond,
                  zero stack copies, and works even for stripped binaries or JIT runtimes!
                </li>
                <li>
                  <strong>3. DWARF unwinding (slow path):</strong> When compilers pass{' '}
                  <code>-fomit-frame-pointer</code> to reclaim <code>%rbp</code> as a general
                  register, the kernel has to copy 8–64 KB of raw user stack per sample and run a
                  complex Call Frame Information (CFI) state machine in user space. That is why
                  Fedora, Ubuntu 24.04, Google, and Meta all turned{' '}
                  <code>-fno-omit-frame-pointer</code> back ON (~1–2% CPU for always-on visibility).
                  Compact <code>.sframe</code> tables are an active alternative, but frame pointers
                  remain the universal baseline today.
                </li>
              </ol>
              <p>
                And look at the second callout on <strong>Tail-Call Optimization (TCO)</strong>:
                turning <code>call f; ret</code> into a bare <code>jmp f</code> reuses the current
                stack frame so interpreters and recursive state machines run in O(1) stack space —
                provided no local buffer escapes by pointer, no C++ destructors still need to run,
                and the outgoing arguments fit inside the caller&apos;s incoming stack-arg space.
              </p>
            </>
          ),
          references: [
            {
              label: 'Fedora 38 Change: Add Frame Pointers to Default Build Flags',
              authors: 'Fedora Engineering & Daandem / Meta Production Profiling Team',
              venue: 'fedoraproject.org/wiki/Changes/fno-omit-frame-pointer',
              year: 2023,
              note: 'Benchmarks real-world ~1–2% CPU overhead vs. full-fleet perf/eBPF observability.',
            },
            {
              label: 'Clang Language Extensions: musttail Attribute',
              authors: 'LLVM / Clang Contributors',
              venue: 'clang.llvm.org/docs/AttributeReference.html',
              year: 2024,
              note: 'Documents guaranteed tail-call ABI constraints across System V AMD64 and AAPCS64.',
            },
          ],
          terms: ['Frame Pointer (-fno-omit-frame-pointer)', 'Tail-Call Optimization (TCO)'],
        },
        {
          id: 'ffi-mangling-and-abi-stability',
          title: 'Foreign Function Interface (FFI) Boundaries, Name Mangling & ABI Stability',
          subtitle:
            'Itanium C++ name mangling vs. extern "C", #[repr(C)] FFI contracts, unwinding panics across FFI, and automated libabigail ABI-break CI gates',
          tag: 'Staff App · FFI & Binary Compatibility',
          fragments: 2,
          takeaway:
            'C++ encodes namespaces and parameter types into mangled linker names (catching signature mismatches, not struct layout edits); cross-language FFI must standardize on extern "C", #[repr(C)], and abort/error-code boundaries.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CodeWalkthrough
                title="Bulletproof Rust ↔ C FFI Boundary (Avoiding the 4 Classic ABI Landmines)"
                filename="ffi_bridge.rs"
                language="rust"
                code={`use std::ffi::c_int;

#[repr(C)] // 1. Lock C source-order layout (never repr(Rust) across FFI!)
pub struct ApiSlice {
    pub ptr: *const u8,
    pub len: usize,
}

#[no_mangle] // 2. Suppress Rust/Itanium mangling so C linker finds process_buf
pub extern "C" fn process_buf(input: ApiSlice) -> c_int {
    // 3. NEVER unwind a Rust panic or C++ exception across extern "C"!
    let res = std::panic::catch_unwind(|| {
        if input.ptr.is_null() { return -1; }
        let bytes = unsafe { std::slice::from_raw_parts(input.ptr, input.len) };
        bytes.iter().filter(|&&b| b == 0).count() as c_int
    });
    res.unwrap_or(-2) // Return error code instead of UB stack unwind!
}`}
                steps={[
                  {
                    title: '1. Lock Layout with #[repr(C)] (Never Pass Rust Slices/Strings)',
                    lines: [3, 4, 5, 6, 7],
                    tag: 'Layout Contract',
                    explanation:
                      'Rust &[u8] (repr(Rust)) has NO guaranteed field order (ptr, len vs len, ptr). Wrapping in #[repr(C)] pins exact C struct offsets and alignment.',
                  },
                  {
                    title: '2. #[no_mangle] + extern "C" Calling Convention',
                    lines: [9, 10],
                    tag: 'C ABI Boundary',
                    explanation:
                      'Without #[no_mangle], Rust hashes crate + generics into symbol names (e.g. _ZN...). Without extern "C", Rust’s internal ABI may pass structs or returns differently from System V / AAPCS64 C.',
                  },
                  {
                    title: '3. Trap Panics / Exceptions at the FFI Boundary',
                    lines: [12, 13, 14, 15, 16, 17],
                    tag: 'Unwind Safety',
                    explanation:
                      'Unwinding a Rust panic into C or C++ across extern "C" is immediate Undefined Behavior in pre-C-unwind ABIs. Catch panics with catch_unwind (or compile with panic=abort) and translate to integer status codes!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Itanium C++ Name Mangling Decoded</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Because linkers (ELF/Mach-O) only look up flat byte strings, C++ encodes
                      overloads into symbols like <code>_ZN3net6Socket4sendEPKhm</code>:{' '}
                      <code>_ZN</code> (nested), <code>3net6Socket4send</code> (length-prefixed
                      names), <code>E</code>, <code>PKhm</code> (<code>const uint8_t*</code>,{' '}
                      <code>size_t</code>). Inspect with <code>c++filt</code>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <Callout kind="pitfall" title="Silent Shared-Library (.so) ABI Breaks">
                    Adding a field to a public C struct, reordering C++ virtual methods (shifting
                    VTable indices!), or changing a struct size from 16 B to 24 B (triggering{' '}
                    <code>sret</code> in <code>%rdi</code>!) breaks precompiled callers without
                    changing mangled symbol names. Staff teams gate <code>.so</code> releases with{' '}
                    <code>abidiff</code> (<code>libabigail</code>) and opaque pointers +{' '}
                    <code>uint32_t struct_size</code> versioning!
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three numbered contracts in <code>ffi_bridge.rs</code> — every
                cross-language boundary (Rust↔C, Python↔C, Go↔C) must honor all three:
              </p>
              <ol>
                <li>
                  <strong>1. Memory layout (#[repr(C)]):</strong> Languages like Rust reserve the
                  right to reorder fields or change fat-pointer layouts (<code>ptr, len</code> vs.{' '}
                  <code>len, ptr</code>) between compiler releases. Marking boundary structs{' '}
                  <code>#[repr(C)]</code> locks them to the platform C ABI&apos;s exact field order,
                  alignment, and padding.
                </li>
                <li>
                  <strong>2. Symbol name &amp; calling convention:</strong> Operating system linkers
                  only understand flat byte-string symbol names. C++ solves function overloading via{' '}
                  <strong>name mangling</strong> — encoding namespace, class, and parameter types
                  directly into the symbol string (for instance, <code>_ZN3net6Socket4sendEPKhm</code>
                  decodes via <code>c++filt</code> to <code>net::Socket::send(unsigned char const*,
                  unsigned long)</code>). Adding <code>#[no_mangle]</code> + <code>extern &quot;C&quot;</code>{' '}
                  gives C callers both a plain symbol name and the agreed register/stack contract.
                </li>
                <li>
                  <strong>3. Unwind barrier:</strong> Letting a Rust panic or C++ exception unwind
                  straight through a C frame invokes Undefined Behavior because C frames lack
                  exception-cleanup tables. Wrapping the body in <code>catch_unwind</code> converts
                  failures into predictable integer error codes.
                </li>
              </ol>
              <p>
                Even when symbols match, remember the blind spot in the pitfall callout: name
                mangling encodes parameter <em>type names</em>, never internal struct sizes or
                vtable orders — which is why production shared-library teams gate releases with{' '}
                <code>abidiff</code> (<code>libabigail</code>) and typed bridge generators like{' '}
                <code>cxx</code>.
              </p>
            </>
          ),
          references: [
            {
              label: 'The Rustonomicon: Foreign Function Interface (FFI) & ABI Unwinding',
              authors: 'The Rust Project Developers',
              venue: 'doc.rust-lang.org/nomicon/ffi.html',
              year: 2024,
              note: 'Covers repr(C), extern "C" vs extern "C-unwind", and opaque struct handles.',
            },
            {
              label: 'libabigail (ABI Generic Analysis and Instrumentation Library)',
              authors: 'Red Hat / GNU Sourceware',
              venue: 'sourceware.org/libabigail',
              year: 2024,
              note: 'Production CI tool (abidiff) detecting struct offset, enum, and vtable ABI regressions from DWARF.',
            },
          ],
          terms: ['Itanium C++ Name Mangling & FFI'],
        },
        {
          id: 'type-checking-and-abi-layout-lab',
          title: 'Interactive Lab: Struct Padding, ABI Register Tracker & Bidirectional Types',
          subtitle:
            'Predict → Observe → Explain (POE) across memory alignment, System V AMD64 vs. ARM64 (AAPCS64) calling conventions, and bidirectional subtyping rules',
          tag: 'Interactive Lab · POE',
          fragments: 0,
          takeaway:
            'Struct layout, ABI register assignment, and static typing rules form one continuous contract: semantic types determine byte size and alignment, which determine register vs. stack placement.',
          visual: <TypeCheckingAndAbiLayoutLab />,
          notes: (
            <>
              <p>
                Use this interactive lab to connect all three halves of Chapter 3 into a single
                mental model. Always start at <strong>0. Predict</strong> and pick an option before
                clicking <strong>Next</strong> — committing to a guess first makes any surprise
                stick far longer than passively reading:
              </p>
              <ol>
                <li>
                  <strong>Tab 1 — Struct Padding &amp; Niche:</strong> Watch how source-order C
                  inserts internal and tail padding across 8-byte memory rows, then toggle the Rust
                  sort button to see descending alignment collapse wasted bytes. On preset 3, toggle
                  the niche view to see <code>Option&lt;NonNull&lt;Node&gt;&gt;</code> shrink from
                  16 B to 8 B with zero tag byte.
                </li>
                <li>
                  <strong>Tab 2 — SysV AMD64 vs. AAPCS64:</strong> Trace how integer and floating-point
                  registers count independently, watch a 24-byte return struct trigger the hidden{' '}
                  <code>sret</code> shift on x86-64 (but not on ARM64&apos;s dedicated{' '}
                  <code>x8</code>), and inspect why <code>%al</code> caps XMM spills in variadic{' '}
                  <code>printf</code>.
                </li>
                <li>
                  <strong>Tab 3 — Bidirectional Types:</strong> Step through checking mode pushing{' '}
                  <code>x : i64</code> into an unannotated lambda, contravariant function argument
                  subtyping, and why <code>&amp;mut Vec&lt;T&gt;</code> must reject covariance to
                  preserve type soundness.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-abi-and-ffi',
          title: 'Diagnostic Check: Calling Conventions, Frame Pointers & FFI Boundaries',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 3.2.2',
          fragments: 0,
          takeaway:
            'Growing a returned C struct past 16 bytes triggers a hidden sret pointer in %rdi on System V AMD64, shifting every register parameter and breaking un-recompiled callers.',
          visual: (
            <CheckQuestion
              scenario="A shared library libcodec.so (x86-64 System V AMD64) originally exported struct Header { uint64_t a, b; }; struct Header parse_hdr(const uint8_t* buf, size_t len); (sizeof(Header) == 16). A developer adds uint32_t flags; to Header (sizeof == 24) and recompiles ONLY libcodec.so without recompiling an existing caller binary."
              prompt="Why does the existing caller binary immediately crash with a memory fault inside parse_hdr?"
              options={[
                {
                  id: 'a',
                  label: 'The C linker rejects the call at dlopen() because Itanium C++ mangling hashes sizeof(Header)',
                  detail: 'Mangled ELF symbol names encode every struct’s byte size and field offsets.',
                },
                {
                  id: 'b',
                  label: 'Adding flags disables the 128-byte Red Zone, corrupting the caller’s %rbp chain',
                  detail: 'Red Zone access requires structs to stay <= 16 bytes.',
                },
                {
                  id: 'c',
                  label: 'Growing Header from 16 B to 24 B crosses SysV AMD64’s 2-eightbyte register limit, making the new parse_hdr expect a hidden sret pointer in %rdi while the old caller still passes buf in %rdi!',
                  detail: 'Old caller expects rax:rdx return and puts buf in rdi; new callee dereferences buf as the output sret pointer!',
                },
                {
                  id: 'd',
                  label: 'System V AMD64 moves buf and len into %xmm0 and %xmm1 whenever a struct exceeds 16 bytes',
                  detail: 'Large structs shift integer arguments into SSE floating-point registers.',
                },
              ]}
              correctId="c"
              explanation="Under System V AMD64, structs <= 16 B (two eightbytes) are returned directly in %rax:%rdx. Once Header grows to 24 B, it falls into MEMORY class: the recompiled parse_hdr expects a hidden caller-allocated output buffer address (sret) in %rdi, shifting buf to %rsi and len to %rdx. The old caller still puts buf in %rdi, so parse_hdr writes the 24-byte Header over buf (or crashes on read-only memory)!"
            />
          ),
          notes: (
            <p>
              Trace the exact register mismatch that makes option (c) so deadly. In the original
              binary, <code>sizeof(Header) == 16</code> fits inside two 64-bit return registers
              (<code>%rax:%rdx</code>), so the caller puts <code>buf</code> in <code>%rdi</code> and{' '}
              <code>len</code> in <code>%rsi</code>. After adding <code>uint32_t flags</code>,
              alignment padding inflates <code>Header</code> to 24 bytes — crossing System V
              AMD64&apos;s 16-byte register return threshold. The recompiled callee now expects a
              hidden <code>sret</code> output pointer in <code>%rdi</code>, so it blindly writes the
              24-byte result straight into whatever address the old caller placed in{' '}
              <code>%rdi</code> (<code>buf</code>!), corrupting caller memory or segfaulting on
              read-only pages. That single silent shift is why release CI runs <code>abidiff</code>!
            </p>
          ),
        },
      ],
    },
  ],
};
