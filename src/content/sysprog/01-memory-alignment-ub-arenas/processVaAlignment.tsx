import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MetricChart,
} from '@/primitives';

function UserspaceVaRegionsSvg() {
  return (
    <svg
      viewBox="0 0 820 278"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Userspace Linux x86-64 virtual address space regions with ASLR randomizations, heap brk vs mmap split, and stack guard page"
    >
      <defs>
        <marker id="vaUp" viewBox="0 0 10 10" refX="5" refY="1" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 9 L 5 1 L 9 9 z" fill="var(--ok)" />
        </marker>
        <marker id="vaDown" viewBox="0 0 10 10" refX="5" refY="9" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 5 9 L 9 1 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Address column */}
      <text x="148" y="18" textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        0x0000_7fff_ffff_ffff
      </text>
      <text x="148" y="268" textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        0x0000_0000_0000_0000
      </text>

      {/* Stack + Guard Page */}
      <rect x="160" y="8" width="320" height="32" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="320" y="28" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        User Stack [RW, NX] — grows down ↓ (ASLR offset)
      </text>
      <text x="495" y="28" fontSize="10" fill="var(--text-muted)">
        Locals, return addr; default 8 MiB RLIMIT_STACK
      </text>

      <line x1="320" y1="42" x2="320" y2="57" stroke="var(--purple)" strokeWidth="1.8" markerEnd="url(#vaDown)" />

      <rect x="160" y="60" width="320" height="22" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="4 2" />
      <text x="320" y="74.5" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Stack Guard Page (PROT_NONE) → Stack Overflow = SIGSEGV
      </text>
      <text x="495" y="75" fontSize="10" fill="var(--text-muted)">
        Unmapped 4 KiB sentinel below stack limit
      </text>

      {/* mmap / shared libs */}
      <rect x="160" y="92" width="320" height="34" rx="5" fill="var(--teal-soft)" stroke="var(--teal-border)" strokeWidth="1.5" />
      <text x="320" y="108" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--teal)">
        mmap() Arena &amp; DSOs (libc.so, vDSO, ≥128 KiB allocs)
      </text>
      <text x="320" y="121" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        glibc M_MMAP_THRESHOLD · thread stacks · MAP_ANONYMOUS
      </text>
      <text x="495" y="113" fontSize="10" fill="var(--text-muted)">
        Independent ASLR base; munmap() returns RAM immediately
      </text>

      {/* brk Heap */}
      <line x1="320" y1="150" x2="320" y2="134" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#vaUp)" />
      <rect x="160" y="152" width="320" height="30" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="320" y="171" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Heap [RW, NX] — brk() / sbrk() grows up ↑
      </text>
      <text x="495" y="171" fontSize="10" fill="var(--text-muted)">
        Randomized start_brk; small malloc arenas
      </text>

      {/* .bss & .data */}
      <rect x="160" y="188" width="320" height="24" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="320" y="204" textAnchor="middle" fontSize="9.8" fontWeight="650" fill="var(--warn)">
        .bss (zero-init, 0B on disk) + .data (init globals) [RW, NX]
      </text>
      <text x="495" y="204" fontSize="10" fill="var(--text-muted)">
        Demand-zero anonymous pages for .bss
      </text>

      {/* .text & .rodata */}
      <rect x="160" y="218" width="320" height="26" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="320" y="235" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        .text [R-X] + .rodata [R--] (PIE ASLR base)
      </text>
      <text x="495" y="235" fontSize="10" fill="var(--text-muted)">
        Shared across processes; writing → SIGSEGV
      </text>

      {/* NULL guard */}
      <rect x="160" y="250" width="320" height="20" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeDasharray="3 2" />
      <text x="320" y="264" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Zero Page / vm.mmap_min_addr (typically 64 KiB) → *NULL traps
      </text>
    </svg>
  );
}

function StructPaddingComparisonSvg() {
  return (
    <svg
      viewBox="0 0 820 156"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Byte-by-byte comparison between naive C struct order (24 bytes with 8 bytes padding) and descending-alignment order (16 bytes with 0 padding)"
    >
      {/* Row 1: Naive struct { uint8_t a; uint64_t b; uint32_t c; } = 24 bytes */}
      <text x="12" y="22" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Naive Order: struct {'{'} u8 a; u64 b; u32 c; {'}'} → sizeof = 24 B (33% wasted padding!)
      </text>
      {/* a (1B) */}
      <rect x="12" y="32" width="30" height="32" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="27" y="52" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">a</text>
      {/* pad (7B) */}
      <rect x="44" y="32" width="210" height="32" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeDasharray="4 2" />
      <text x="149" y="52" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">7 B internal padding</text>
      {/* b (8B) */}
      <rect x="256" y="32" width="240" height="32" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="376" y="52" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">b (u64, offset 8..15)</text>
      {/* c (4B) */}
      <rect x="498" y="32" width="120" height="32" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="558" y="52" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">c (u32, 16..19)</text>
      {/* tail pad (4B) */}
      <rect x="620" y="32" width="120" height="32" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="4 2" />
      <text x="680" y="52" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--danger)">4 B tail pad</text>

      {/* Row 2: Reordered struct { uint64_t b; uint32_t c; uint8_t a; } = 16 bytes */}
      <text x="12" y="96" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Sorted Order: struct {'{'} u64 b; u32 c; u8 a; {'}'} → sizeof = 16 B (3 B tail pad; 33% smaller!)
      </text>
      {/* b (8B) */}
      <rect x="12" y="106" width="240" height="32" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="132" y="126" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">b (u64, offset 0..7)</text>
      {/* c (4B) */}
      <rect x="254" y="106" width="120" height="32" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="314" y="126" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">c (u32, 8..11)</text>
      {/* a (1B) */}
      <rect x="376" y="106" width="30" height="32" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="391" y="126" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">a</text>
      {/* tail pad (3B) */}
      <rect x="408" y="106" width="90" height="32" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="4 2" />
      <text x="453" y="126" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--danger)">3 B tail</text>
    </svg>
  );
}

export const processVaAlignmentTopic: Topic = {
  id: 'process-va-alignment-endianness',
  number: '1.1',
  title: 'Userspace Virtual Memory, Alignment & Endianness',
  summary:
    'Start from first principles with processes, virtual vs. physical memory, pointers, and R/W/X page permissions; master userspace VA regions (.text/.rodata/.data/.bss/brk/mmap/stack guard, vDSO & ASLR), formal struct alignment and tail padding, cache-line false sharing, and endianness serialization without UB.',
  status: 'ready',
  sections: [
    {
      id: 'userspace-va-layout-aslr',
      number: '1.1.1',
      title: 'Userspace Virtual Memory Regions, Guard Pages & ASLR',
      depth: 'concept',
      summary:
        'Build an accurate first-principles mental model of what a running process is, how virtual addresses map to physical RAM, what R/W/X page permissions enforce, and how every pointer targets one of six regions.',
      terms: ['process', 'virtual address space', 'MMU', 'pointer', '.text', '.rodata', '.data', '.bss', 'brk', 'mmap', 'PROT_NONE', 'vDSO', 'ASLR', 'SIGSEGV'],
      slides: [
        {
          id: 'what-is-process-va-pointer',
          title: 'First Principles: Processes, Virtual Addresses, Pointers & R/W/X Pages',
          subtitle: 'Why two programs can both use address 0x401000 without colliding—and what a pointer actually holds.',
          tag: 'Basics & Primer',
          fragments: 1,
          takeaway: 'Every running process receives its own private 64-bit virtual address space translated in 4 KiB pages by the CPU MMU; a pointer is a virtual byte address checked against per-page Read/Write/Execute permissions.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)' }}>
                <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                  Motivating Puzzle: How Do Two Programs Share RAM Safely?
                </div>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  Imagine running two copies of the same web server at once. Both programs store a global counter at
                  address <code>0x404010</code>—yet incrementing the counter in Server A never changes Server B. And if
                  Server A writes through a corrupted pointer, it crashes alone instead of corrupting the OS kernel or
                  Server B. The mechanism that makes this possible is <strong>virtual memory</strong>.
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--teal)', height: '100%' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--teal)' }}>
                      Process, Virtual Address vs. Physical RAM &amp; Pointers
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Running Process:</strong> An OS-isolated instance of a program in execution—carrying its
                        own open files, CPU registers, and private memory map.
                      </li>
                      <li>
                        <strong>Virtual Address vs. Physical RAM:</strong> Your code never sees raw DRAM chips. The OS
                        splits memory into fixed <strong>4 KiB pages</strong> (4,096 bytes) and programs the CPU’s{' '}
                        <strong>MMU (Memory Management Unit)</strong> to translate each process’s virtual page to a
                        separate physical RAM frame (e.g., Process A’s <code>0x404010</code> → physical{' '}
                        <code>0x1_A000_010</code>; Process B’s <code>0x404010</code> → physical <code>0x2_F000_010</code>).
                      </li>
                      <li>
                        <strong>Pointer:</strong> Simply a 64-bit integer holding a <em>virtual byte address</em> (e.g.,{' '}
                        <code>0x0000_7ffd_2100_0040</code>), not a raw hardware RAM wire.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                      Page Permissions (R / W / X) &amp; SIGSEGV Traps
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Per-Page Permission Bits:</strong> Every mapped 4 KiB page carries three hardware bits
                        checked by the MMU on every instruction: <strong>R</strong> (Read), <strong>W</strong> (Write),
                        and <strong>X</strong> (Execute). <strong>NX (No-Execute)</strong> marks data pages non-executable.
                      </li>
                      <li>
                        <strong>W^X Discipline:</strong> Safe systems enforce <em>Write XOR Execute</em>—pages are either
                        writable data (<code>RW-</code>) or executable code (<code>R-X</code>), never both, blocking code
                        injection.
                      </li>
                      <li>
                        <strong><code>SIGSEGV</code> (Segmentation Fault):</strong> If your code reads/writes an unmapped
                        virtual page or violates R/W/X (for example, writing a read-only <code>R--</code> page), the CPU
                        raises a hardware fault and the kernel delivers <code>SIGSEGV</code>, terminating the buggy process.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                If you are coming from Python, JavaScript, or Go without prior OS coursework, pause on this core mental
                model because every later chapter builds on it: <strong>your program’s addresses are virtual illusions
                maintained jointly by the OS kernel and the CPU’s MMU</strong>.
              </p>
              <p>
                Think of physical RAM as numbered 4,096-byte warehouse lockers, and virtual memory as each process’s
                private lookup catalog (its <em>page table</em>). A C/Rust pointer like <code>0x5555_5555_8020</code> is
                a catalog number. On every load, store, or instruction fetch, the MMU divides the address by 4,096 to
                find the page number, checks the R/W/X bits, and translates it to a physical locker—or immediately traps
                into the kernel to raise <code>SIGSEGV</code> if that catalog slot is empty or forbids the operation.
              </p>
            </>
          ),
        },
        {
          id: 'elf-regions-aslr-prot-none-vdso',
          title: 'Vocabulary Primer: ELF Sections, brk/mmap, ASLR, PROT_NONE & vDSO',
          subtitle: 'Every acronym and kernel mechanism in a Linux process map explained in plain English before reading the diagram.',
          tag: 'Vocabulary Primer',
          fragments: 1,
          takeaway: 'A compiled ELF executable provides static regions (.text, .rodata, .data, .bss); at runtime the kernel adds dynamic brk()/mmap() heaps, ASLR randomization, PROT_NONE guard pages, and the vDSO.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                    Compiled ELF Executable Regions (From Your Binary)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong><code>.text</code> [R-X]:</strong> Compiled CPU machine instructions (your functions). Read +
                      Execute only, shared across identical running processes.
                    </li>
                    <li>
                      <strong><code>.rodata</code> [R--]:</strong> Read-only data—string literals like{' '}
                      <code>&quot;hello&quot;</code> and constant lookup tables. Any write attempt triggers{' '}
                      <code>SIGSEGV</code>.
                    </li>
                    <li>
                      <strong><code>.data</code> [RW-]:</strong> Initialized mutable global/static variables with nonzero
                      starting values stored in the binary file on disk (e.g., <code>int retries = 3;</code>).
                    </li>
                    <li>
                      <strong><code>.bss</code> [RW-]:</strong> Zero-initialized global/static arrays (e.g.,{' '}
                      <code>static char buf[1&lt;&lt;20];</code>). Takes <strong>0 bytes on disk</strong>; the kernel
                      supplies zeroed RAM pages lazily on first write.
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--ok)' }}>
                    Runtime Dynamic Regions, ASLR, PROT_NONE &amp; vDSO
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong><code>brk()</code> vs. <code>mmap()</code>:</strong> Two kernel system calls for heap memory.{' '}
                      <code>brk()</code> slides a single contiguous heap boundary upward for small <code>malloc()</code>{' '}
                      chunks; <code>mmap()</code> maps independent virtual ranges for large requests (≥ 128 KiB in glibc)
                      and shared libraries (<code>libc.so</code>).
                    </li>
                    <li>
                      <strong><code>ASLR</code> (Address Space Layout Randomization):</strong> Randomizes the base
                      addresses of stack, <code>mmap</code>, <code>brk</code>, and <code>PIE</code> (Position-Independent
                      Executable) code on every launch so attackers cannot predict fixed addresses.
                    </li>
                    <li>
                      <strong><code>PROT_NONE</code> Guard Page:</strong> A 4 KiB page explicitly marked “no Read, no Write,
                      no Execute” just below the stack so runaway recursion hits <code>SIGSEGV</code> instead of silently
                      overwriting the heap.
                    </li>
                    <li>
                      <strong><code>vDSO</code> (virtual Dynamic Shared Object):</strong> A tiny read-only code page
                      mapped by the kernel directly into every process so high-frequency calls like{' '}
                      <code>clock_gettime()</code> read kernel clock memory in userspace without a slow syscall trap.
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how every piece on the next slide’s full virtual address map now has a clear job:
              </p>
              <ul>
                <li>
                  The compiler writes <strong>static regions</strong> (<code>.text</code>, <code>.rodata</code>,{' '}
                  <code>.data</code>, and the size of <code>.bss</code>) into your compiled <strong>ELF</strong>{' '}
                  (Executable and Linkable Format) file on disk.
                </li>
                <li>
                  When the kernel launches that file, it loads those segments at an <strong>ASLR</strong>-randomized base
                  address, creates the downward-growing <strong>Stack</strong> capped by a <strong><code>PROT_NONE</code></strong>{' '}
                  sentinel page, leaves an unmapped <strong>Zero Page</strong> at address <code>0x0</code> so{' '}
                  <code>*NULL</code> crashes cleanly instead of reading garbage, and injects the <strong><code>vDSO</code></strong>{' '}
                  helper page.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'va-regions-userspace-map',
          title: 'Guided Diagram: The 6 Userspace Virtual Address Regions',
          subtitle: 'Read the full 64-bit Linux x86-64 process map from 0x0000_0000_0000_0000 up to 0x0000_7fff_ffff_ffff.',
          tag: 'Visual Walkthrough',
          fragments: 1,
          takeaway: 'Every valid userspace pointer targets one of six regions (.text, .rodata, .data/.bss, brk heap, mmap arena, or stack) separated by unmapped guard pages that turn out-of-bounds bugs into SIGSEGV.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <UserspaceVaRegionsSvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                      Static Binary Segments vs. Dynamic Arenas
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <li><strong><code>.text</code> (R-X) &amp; <code>.rodata</code> (R--):</strong> Machine code and string literals (<code>&quot;hello&quot;</code>). Mutating a string literal in C writes to a read-only page → instant <code>SIGSEGV</code>.</li>
                      <li><strong><code>.data</code> vs. <code>.bss</code> (RW-):</strong> Both hold globals, but <code>.bss</code> stores zero-initialized arrays (e.g. <code>static char buf[1&lt;&lt;20]</code>) taking <strong>0 bytes on disk</strong> and faulted in lazily as zero pages.</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--ok)' }}>
                      Heap Split (brk vs. mmap), Stack Guard &amp; ASLR
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <li><strong><code>brk()</code> vs. <code>mmap()</code>:</strong> Small <code>malloc()</code> chunks carve the contiguous <code>brk</code> heap; large requests (≥ 128 KiB by default in glibc) get private <code>mmap(MAP_ANONYMOUS)</code> mappings returned directly on <code>free()</code>.</li>
                      <li><strong>Stack Guard &amp; ASLR:</strong> A <code>PROT_NONE</code> guard page catches stack recursion before corrupting heap/mmap; <strong>ASLR</strong> (<code>/proc/sys/kernel/randomize_va_space=2</code>) randomizes stack, <code>mmap</code>, <code>brk</code>, and PIE bases on every <code>execve()</code>.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>How to read the diagram step-by-step (bottom to top, low address to high address):</strong>
              </p>
              <ol>
                <li>
                  <strong>Start at the bottom gray box (<code>0x0000_0000_0000_0000</code>):</strong> The lowest 64 KiB
                  (controlled by <code>vm.mmap_min_addr</code>) is deliberately left unmapped. That is why dereferencing a
                  <code>NULL</code> pointer (<code>0x0</code>) or small offset like <code>NULL-&gt;field</code> traps with{' '}
                  <code>SIGSEGV</code> immediately.
                </li>
                <li>
                  <strong>Move up to the blue &amp; yellow static boxes (<code>.text</code>, <code>.rodata</code>,{' '}
                  <code>.data</code>, <code>.bss</code>):</strong> Loaded from your compiled executable at a randomized{' '}
                  <strong>PIE ASLR base</strong>. Follow the right-hand labels: <code>.text</code> is <code>[R-X]</code>,{' '}
                  <code>.rodata</code> is <code>[R--]</code>, and <code>.data/.bss</code> are <code>[RW-]</code>.
                </li>
                <li>
                  <strong>Follow the green upward arrow (<code>brk() / sbrk()</code>):</strong> Your small-object heap
                  starts just above <code>.bss</code> (at a randomized <code>start_brk</code>) and grows upward toward
                  higher addresses as <code>malloc()</code> requests more space.
                </li>
                <li>
                  <strong>Jump to the teal middle band (<code>mmap() Arena &amp; DSOs</code>):</strong> Shared libraries
                  (<code>libc.so</code>), the kernel-injected <code>vDSO</code>, thread stacks, and large ≥ 128 KiB
                  allocations live here at an independent ASLR offset. Calling <code>free()</code> on a large{' '}
                  <code>mmap()</code> allocation invokes <code>munmap()</code> and hands physical RAM back to the OS
                  immediately, whereas small freed <code>brk()</code> chunks often stay cached inside the allocator’s
                  freelist.
                </li>
                <li>
                  <strong>Look at the top purple box and downward arrow (<code>User Stack</code>):</strong> Near the top
                  of userspace (<code>0x0000_7fff_ffff_ffff</code>), local variables and return addresses grow{' '}
                  <em>downward</em> toward lower addresses—stopped by the dashed red <strong>Stack Guard Page{' '}
                  (<code>PROT_NONE</code>)</strong> before the stack can collide with the <code>mmap</code> arena.
                </li>
              </ol>
              <Callout kind="production" title="Inspecting Any Live Process Map">
                Run <code>cat /proc/&lt;pid&gt;/maps</code> (or <code>cat /proc/self/maps</code> from your own program)
                or <code>pmap -x &lt;pid&gt;</code> in production to verify W^X permissions, spot thread-stack bloat (8 MiB
                virtual per pthread), and distinguish leaked <code>[heap]</code> allocations from anonymous{' '}
                <code>mmap</code> regions.
              </Callout>
            </>
          ),
        },
        {
          id: 'worked-pointer-region-trace',
          title: 'Worked Example: Mapping C & Rust Declarations to Virtual Regions',
          subtitle: 'Hand-trace where five declarations live in RAM and why returning a stack pointer corrupts state silently.',
          tag: 'Worked Trace',
          takeaway: 'Stack frames evaporate on return without unmapping pages, making dangling stack pointers silent data corruptors until overwritten by the next call.',
          visual: (
            <CodeWalkthrough
              title="Where Variables Live in Userspace Virtual Memory"
              filename="va_regions.c"
              language="c"
              code={`#include <stdlib.h>
#include <stdint.h>

const char *BANNER = "sysprog";   // ptr in .data; literal in .rodata
static uint8_t zero_pool[1 << 20]; // .bss (0 B in ELF file)

uint8_t *make_buf(size_t n) {
    uint8_t local_tag = 42;        // Stack frame (RW, NX)
    uint8_t *p = malloc(n);        // n<128K -> brk heap; n>=128K -> mmap
    if (p) p[0] = local_tag;
    return p;                      // Safe: heap outlives stack frame
}`}
              steps={[
                {
                  title: 'String literal vs pointer variable',
                  lines: [4],
                  tag: '.rodata + .data',
                  explanation:
                    'The 8 bytes "sysprog\\0" live in read-only .rodata. The pointer variable BANNER itself is mutable so it sits in .data (unless declared const char *const BANNER, which moves the pointer into .rodata/.data.rel.ro too).',
                },
                {
                  title: 'Large zero-initialized static array',
                  lines: [5],
                  tag: '.bss',
                  explanation:
                    'zero_pool occupies 1 MiB of virtual address space in .bss, consuming 0 bytes inside the compiled executable and 0 physical frames until pages are touched.',
                },
                {
                  title: 'Stack variable lifetime',
                  lines: [8],
                  tag: 'Stack Frame',
                  explanation:
                    'local_tag lives at [rsp + offset] on the thread stack. When make_buf returns, rsp simply pops upward—the physical page remains mapped RW, so returning &local_tag creates a silent dangling pointer!',
                },
                {
                  title: 'Dynamic allocation threshold',
                  lines: [9, 10, 11],
                  tag: 'brk / mmap',
                  explanation:
                    'For small n, malloc carves a chunk from a brk/mmap arena; for n >= 128 KiB (or dynamic threshold), glibc calls mmap(PROT_READ|PROT_WRITE, MAP_PRIVATE|MAP_ANONYMOUS).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Trace concrete example addresses on paper as you step through <code>va_regions.c</code>:
              </p>
              <ul>
                <li>
                  <code>&quot;sysprog&quot;</code> sits at a low read-only address like <code>0x55a0_0000_2004</code> in{' '}
                  <code>.rodata</code> (trying <code>((char*)BANNER)[0] = &apos;X&apos;;</code> immediately faults with{' '}
                  <code>SIGSEGV</code>).
                </li>
                <li>
                  <code>zero_pool</code> sits at e.g. <code>0x55a0_0000_4040..0x55a0_0010_4040</code> in <code>.bss</code>{' '}
                  (1 MiB virtual reservation, 0 bytes stored in the binary).
                </li>
                <li>
                  <code>local_tag</code> sits high up on the stack around <code>0x7ffd_8a10_1f3f</code>. Returning from{' '}
                  <code>make_buf()</code> simply pops the stack pointer <code>rsp</code> upward—it does <strong>not</strong>{' '}
                  unmap that stack page! So returning <code>&amp;local_tag</code> produces no immediate crash; instead,
                  the very next function call silently overwrites that stack address with unrelated locals or return
                  addresses.
                </li>
              </ul>
              <p>
                Rust eliminates stack use-after-return at compile time via lifetime checking (<code>&apos;a</code>): a
                reference to a local stack variable cannot outlive its lexical block, and <code>static</code> items live
                in <code>.rodata</code> (immutable) or <code>.data/.bss</code> while <code>const</code> values are
                inlined at compile time.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'alignment-padding-false-sharing',
      number: '1.1.2',
      title: 'Natural Alignment, Struct Packing ABI & Cache-Line False Sharing',
      depth: 'mechanism',
      summary:
        'Build intuition from hardware memory buses and hand-trace exact byte offsets, derive formal struct offset and tail-padding invariants, and prevent unaligned packed UB and 64B cache-line false sharing.',
      prerequisites: ['Section 1.1.1 (Userspace Virtual Memory)'],
      terms: ['sizeof', 'alignof', 'natural alignment', 'tail padding', '__attribute__((packed))', '#[repr(C)]', 'false sharing', 'cache line'],
      slides: [
        {
          id: 'why-alignment-exists-primer',
          title: 'First Principles: Why CPUs Align Data & What Cache Lines Are',
          subtitle: 'Why a 13-byte struct takes 16 bytes in RAM—and why two threads touching separate variables can slow each other 50x.',
          tag: 'Basics & Primer',
          fragments: 1,
          takeaway: 'Hardware reads memory in aligned 8-byte words and transfers coherence in 64-byte cache lines; compilers insert padding bytes so every field and array element lands on a clean multiple of its alignment.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                    Natural Alignment, alignof(T) &amp; Padding
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Why Hardware Aligns:</strong> A 64-bit CPU fetches DRAM in aligned 8-byte chunks. An 8-byte{' '}
                      <code>uint64_t</code> sitting at offset <code>0</code> or <code>8</code> loads in 1 bus cycle; one
                      straddling address <code>6..13</code> splits across two chunks (or faults on strict-alignment/SIMD instructions).
                    </li>
                    <li>
                      <strong><code>alignof(T)</code>:</strong> The required address multiple (a power of 2: 1, 2, 4, 8, 16).
                      Scalars naturally align to their own size (<code>u8</code>→1, <code>u16</code>→2,{' '}
                      <code>u32</code>→4, <code>u64</code>→8).
                    </li>
                    <li>
                      <strong>Internal vs. Tail Padding:</strong> Unused gap bytes inserted <em>between</em> fields to
                      align the next field, or <em>at the end</em> of a struct so consecutive array elements{' '}
                      <code>arr[0], arr[1]</code> stay aligned.
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                    Cache Lines &amp; MESI False Sharing
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>64-Byte Cache Line:</strong> CPU cores do not cache individual bytes; L1/L2 caches load and
                      invalidate memory in contiguous <strong>64-byte</strong> blocks (128 B on Apple Silicon).
                    </li>
                    <li>
                      <strong>False Sharing:</strong> When Thread 0 writes <code>counter[0]</code> (bytes 0..7) and Thread 1
                      writes <code>counter[1]</code> (bytes 8..15), they touch <em>different</em> variables that share
                      the <em>same</em> 64-byte cache line—forcing the hardware MESI coherence protocol to bounce ownership
                      back and forth on every increment!
                    </li>
                    <li>
                      <strong><code>#[repr(C)]</code> vs. <code>__attribute__((packed))</code>:</strong>{' '}
                      <code>#[repr(C)]</code> preserves C declaration order across ABIs; <code>packed</code> strips all
                      padding (creating dangerous unaligned fields).
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Keep two opposite physical forces in mind as you read the next three slides: <strong>density</strong> vs.{' '}
              <strong>isolation</strong>. For bulk structs stored in arrays, wasting 8 bytes of alignment padding per
              element bloats your working set and wastes L1/L2 cache capacity. For shared multi-core counters, packing
              two threads’ atomic fields into the same 64-byte cache line creates false-sharing coherence traffic that
              destroys scaling.
            </p>
          ),
        },
        {
          id: 'worked-struct-layout-trace',
          title: 'Worked Byte Trace: Naive vs. Descending-Alignment Struct Order',
          subtitle: 'Hand-trace every single byte offset 0..23 and see why sorting fields shrinks the struct by 33%.',
          tag: 'Worked Example',
          takeaway: 'C compilers never reorder struct fields: putting small fields before large ones wastes internal padding and tail padding, whereas sorting fields from largest alignment to smallest packs them cleanly.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                  Hand-Trace: struct Naive {'{'} uint8_t a; uint64_t b; uint32_t c; {'}'} vs. Sorted {'{'} b, c, a {'}'}
                </div>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>Step / Field</th>
                      <th>Naive Order (a, b, c)</th>
                      <th>Sorted Order (b, c, a)</th>
                      <th>Why This Offset?</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="mono">1st field</td>
                      <td className="mono">a (1B) @ [0..1)</td>
                      <td className="mono">b (8B) @ [0..8)</td>
                      <td>Offset 0 is divisible by every power-of-two alignment.</td>
                    </tr>
                    <tr>
                      <td className="mono">2nd field</td>
                      <td className="mono" style={{ color: 'var(--warn)' }}>+7B pad [1..8), then b @ [8..16)</td>
                      <td className="mono" style={{ color: 'var(--ok)' }}>0B pad, c (4B) @ [8..12)</td>
                      <td>Naive cursor=1 is not divisible by 8 (next multiple = 8); Sorted cursor=8 is already divisible by 4!</td>
                    </tr>
                    <tr>
                      <td className="mono">3rd field</td>
                      <td className="mono">c (4B) @ [16..20)</td>
                      <td className="mono" style={{ color: 'var(--ok)' }}>0B pad, a (1B) @ [12..13)</td>
                      <td>16 % 4 == 0 for c; 12 % 1 == 0 for a.</td>
                    </tr>
                    <tr>
                      <td className="mono">Tail pad &amp; sizeof</td>
                      <td className="mono" style={{ color: 'var(--danger)' }}>+4B tail [20..24) → sizeof = 24 B</td>
                      <td className="mono" style={{ color: 'var(--ok)' }}>+3B tail [13..16) → sizeof = 16 B</td>
                      <td>alignof(S) = max(1, 8, 4) = 8. Must round up to next multiple of 8 so arr[1].b is 8B-aligned!</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <StructPaddingComparisonSvg />
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the byte-by-byte diagram below the table to verify your hand trace:
              </p>
              <ol>
                <li>
                  <strong>Top row (Naive Order):</strong> Start at byte 0 with 1-byte teal <code>a</code>. The next
                  field <code>b</code> needs 8-byte alignment, so the compiler inserts a 7-byte gray dashed gap (bytes
                  1..7) before placing <code>b</code> at bytes 8..15. Then 4-byte green <code>c</code> fits immediately at
                  bytes 16..19. Finally, because <code>alignof(S) = 8</code>, the compiler appends 4 red tail-padding
                  bytes (20..23) so <code>sizeof = 24</code>.
                </li>
                <li>
                  <strong>Bottom row (Sorted Order):</strong> Placing 8-byte <code>b</code> first (0..7), 4-byte{' '}
                  <code>c</code> second (8..11), and 1-byte <code>a</code> third (12) leaves zero internal gaps! Rounding
                  13 up to the next multiple of 8 adds just 3 red tail bytes (13..15) for <code>sizeof = 16</code>—saving
                  8 bytes (33%) on every single struct in an array!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'formal-alignment-padding-derivation',
          title: 'Formal Rules of Natural Alignment, Internal Padding & Tail Padding',
          subtitle: 'Exact algebraic invariants governing C11/C23 and Rust #[repr(C)] struct layout.',
          tag: 'Formal Theory',
          takeaway: 'Struct alignment equals max(field alignments), and sizeof(S) is rounded up to a multiple of alignof(S) so every element in S arr[N] satisfies natural alignment.',
          visual: (
            <Derivation
              title="Exact C / #[repr(C)] Struct Layout Equations"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Natural Alignment Invariant (addr = byte address, T = scalar type)',
                  tex: '\\text{addr}(x) \\bmod \\text{alignof}(T) = 0, \\quad \\text{alignof}(T) = 2^k',
                  note: 'Hardware loads, stores, atomics, and SIMD instructions expect addresses to be power-of-2 multiples of alignof(T) (1, 2, 4, 8, or 16 bytes).',
                },
                {
                  label: 'Field Offset & Internal Padding (c_i = byte cursor after prev field, a_i = alignof(field_i))',
                  tex: '\\text{off}_i = \\lceil c_i / a_i \\rceil \\cdot a_i = (c_i + a_i - 1) \\;\\&\\; \\sim(a_i - 1)',
                  note: 'Plug in our naive example before field b: c_1 = 1, a_1 = 8 -> (1 + 7) & ~7 = 8. Internal padding inserted = off_i - c_i = 8 - 1 = 7 bytes.',
                },
                {
                  label: 'Struct Alignment & Tail Padding (c_end = byte cursor after last field)',
                  tex: '\\text{alignof}(S) = \\max_i a_i, \\quad \\text{sizeof}(S) = \\lceil c_{\\text{end}} / \\text{alignof}(S) \\rceil \\cdot \\text{alignof}(S)',
                  note: 'Plug in our sorted example: c_end = 13, alignof(S) = 8 -> ceil(13 / 8) * 8 = 16 B. Tail padding guarantees arr[1].b starts at offset 16 (divisible by 8).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice the bitwise alignment trick in Step 2: <code>(c + a - 1) &amp; ~(a - 1)</code> works{' '}
                <em>if and only if</em> <code>a</code> is a power of 2 (which is always true for hardware alignments). We
                will reuse this exact same formula when building custom bump-arena allocators in Topic 1.3!
              </p>
              <Callout kind="invariant" title="C23 & Rust Alignment Keywords">
                C11 introduced <code>_Alignof</code> / <code>_Alignas</code> (and C23 promotes <code>alignof</code> /{' '}
                <code>alignas</code> to core keywords). In Rust, <code>std::mem::align_of::&lt;T&gt;()</code> and{' '}
                <code>#[repr(align(64))]</code> enforce the same power-of-two invariants.
              </Callout>
            </>
          ),
        },
        {
          id: 'packed-abi-traps-and-false-sharing',
          title: 'Two Costly Extremes: __attribute__((packed)) UB vs. 64B False Sharing',
          subtitle: 'Stripping padding carelessly triggers unaligned pointer UB; packing hot atomics together triggers MESI cache-line ping-pong.',
          tag: 'Deep Trade-Offs',
          fragments: 1,
          takeaway: 'Never take &s.field on a packed struct (use memcpy or ptr::read_unaligned), and isolate contended per-core atomics onto distinct 64-byte cache lines.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--danger)' }}>
                      Trap 1: __attribute__((packed)) / #[repr(packed)]
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <li>Forces <code>alignof(S) = 1</code> and eliminates padding—even when misaligned!</li>
                      <li><strong>The Trap:</strong> Passing <code>&amp;pkt.seq_id</code> to a function expecting <code>uint64_t*</code> is <strong>Undefined Behavior</strong> in both C and Rust (<code>E0793</code> borrow error in modern Rust!).</li>
                      <li>On strict-alignment architectures (SPARC, older ARM, or x86-64 AVX aligned loads), unaligned deref raises <code>SIGBUS</code>/<code>SIGSEGV</code>; atomics on unaligned addresses fail or tear across cache lines.</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                      Trap 2: Cache-Line False Sharing (64B MESI)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <li>CPUs transfer coherence ownership in <strong>64-byte cache lines</strong> (128B on Apple Silicon M-series), not individual 8-byte words.</li>
                      <li>Two threads incrementing adjacent <code>uint64_t counters[0]</code> and <code>counters[1]</code> bounce the same cache line between L1 caches via MESI Read-For-Ownership (RFO) messages (~40–100 ns/op vs ~1 ns local!).</li>
                      <li><strong>Fix:</strong> Pad each hot counter with <code>alignas(64)</code> (C/C++) or <code>#[repr(align(64))]</code> (Rust).</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
              <MetricChart
                title="8-Thread Increment Throughput Impact (64B False Sharing vs. Padded)"
                defaultScale="log"
                items={[
                  {
                    label: 'Local register / uncontended L1',
                    sublabel: 'Private 64B cache line in Modified state',
                    value: 1,
                    displayValue: '~1.0 ns/op',
                    tone: 'ok',
                  },
                  {
                    label: 'alignas(64) per-thread counters',
                    sublabel: 'Zero RFO traffic across cores',
                    value: 1.5,
                    displayValue: '~1.5 ns/op',
                    tone: 'teal',
                  },
                  {
                    label: 'Adjacent atomic_u64[8] (False Sharing)',
                    sublabel: 'All 8 cores invalidate the same 64B line',
                    value: 75,
                    displayValue: '~75 ns/op (50x slower)',
                    tone: 'danger',
                  },
                ]}
                footnote="Illustrative multi-core MESI coherence penalty on x86-64/ARM64 SMP systems."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the subtle tension: for cold/bulk data arrays, <strong>shrinking</strong> structs by sorting fields
                by descending alignment improves L1/L2 cache density; for hot multi-writer atomics, <strong>expanding</strong>{' '}
                each element to 64 bytes (or 128 bytes on Apple Silicon / paired prefetcher lines) prevents false sharing.
              </p>
              <Callout kind="pitfall" title="Rust #[repr(Rust)] vs #[repr(C)] ABI Stability">
                By default, Rust uses <code>#[repr(Rust)]</code>, which automatically reorders struct fields to minimize
                padding—and offers <strong>no ABI stability guarantee</strong> across compiler versions. Whenever a struct
                crosses FFI, shared memory, or disk/network boundaries, annotate it with <code>#[repr(C)]</code> and
                explicitly order fields from largest alignment to smallest.
              </Callout>
            </>
          ),
        },
      ],
    },
    {
      id: 'endianness-safe-serialization',
      number: '1.1.3',
      title: 'Host vs. Network Endianness & Zero-UB Serialization',
      depth: 'internals',
      summary:
        'See how 32-bit integers lay out byte-by-byte in Little-Endian vs. Big-Endian memory, understand C strict aliasing, and parse wire protocols safely using memcpy and Rust byte-array primitives.',
      prerequisites: ['Section 1.1.2 (Natural Alignment)'],
      terms: ['little-endian', 'big-endian', 'network byte order', 'strict aliasing', 'memcpy', 'ntohl', 'from_be_bytes', 'ptr::read_unaligned'],
      slides: [
        {
          id: 'endianness-byte-order-primer',
          title: 'First Principles: Little-Endian vs. Big-Endian & Strict Aliasing',
          subtitle: 'How the single integer 0x12345678 occupies 4 consecutive memory bytes—and why raw pointer casts break.',
          tag: 'Basics & Byte Trace',
          fragments: 1,
          takeaway: 'x86-64 and Linux ARM64 store the least-significant byte at the lowest address (Little-Endian), while TCP/IP headers store the most-significant byte first (Big-Endian / Network Byte Order).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                  Worked Byte Layout: Storing uint32_t x = 0x12345678 at Address 0x100..0x103
                </div>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>Byte Order</th>
                      <th>0x100</th>
                      <th>0x101</th>
                      <th>0x102</th>
                      <th>0x103</th>
                      <th>Where Used</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="mono" style={{ color: 'var(--teal)' }}>Little-Endian (LSB first)</td>
                      <td className="mono">0x78</td>
                      <td className="mono">0x56</td>
                      <td className="mono">0x34</td>
                      <td className="mono">0x12</td>
                      <td>x86-64, ARM64 (Linux/macOS), Apple Silicon</td>
                    </tr>
                    <tr>
                      <td className="mono" style={{ color: 'var(--purple)' }}>Big-Endian (MSB first / Network)</td>
                      <td className="mono">0x12</td>
                      <td className="mono">0x34</td>
                      <td className="mono">0x56</td>
                      <td className="mono">0x78</td>
                      <td>TCP/IP, DNS, TLS, PostgreSQL wire protocol</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--warn)' }}>
                      Why You Cannot Cast uint8_t* to uint32_t*
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Suppose a packet arrives in <code>uint8_t buf[64]</code> and a 4-byte length field starts at{' '}
                      <code>buf + 1</code>. Two separate rules forbid <code>*(uint32_t *)(buf + 1)</code>:
                      <br />
                      1. <strong>Alignment:</strong> <code>buf + 1</code> has address mod 4 ≠ 0.
                      <br />
                      2. <strong>Strict Aliasing:</strong> C forbids reading a <code>uint8_t</code> buffer through an
                      unrelated <code>uint32_t*</code> pointer type (the optimizer assumes they never overlap!).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--ok)' }}>
                      Zero-Cost Safe Rule: memcpy + Byte Swap
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Copy the 4 raw bytes into a local <code>uint32_t net;</code> with <code>memcpy(&amp;net, p, 4)</code>,
                      then byte-swap with <code>ntohl(net)</code> (Network-to-Host-Long) or <code>be32toh(net)</code>.
                      Modern GCC/Clang recognizes this exact pattern and compiles it to a single fast CPU register load
                      + <code>bswap</code> instruction!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Walk through the worked table on paper: in <code>0x12345678</code>, <code>0x12</code> is the{' '}
              <em>most-significant byte</em> (worth <code>0x12 × 2²⁴</code>) and <code>0x78</code> is the{' '}
              <em>least-significant byte</em>. Big-endian reads left-to-right just like human decimal numbers;
              little-endian stores the least-significant byte at the lowest address. If you read big-endian network bytes{' '}
              <code>12 34 56 78</code> directly on an x86-64 CPU without calling <code>ntohl()</code> /{' '}
              <code>u32::from_be_bytes()</code>, your program misreads <code>0x12345678</code> (305,419,896) as{' '}
              <code>0x78563412</code> (2,018,915,346)!
            </p>
          ),
        },
        {
          id: 'endianness-memcpy-serialization',
          title: 'Parsing Wire Buffers Without Unaligned or Strict-Aliasing Casts',
          subtitle: 'Why *(uint32_t*)(buf + 1) is double-UB in C—and why memcpy compiles to a single CPU instruction.',
          tag: 'Serialization Internals',
          takeaway: 'Never cast a raw uint8_t* wire buffer to uint32_t*; copy bytes via memcpy (or Rust u32::from_be_bytes) so LLVM emits one bswap/movbe instruction with zero UB.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
              <div style={{ minWidth: 0 }}>
                <CodeWalkthrough
                  title="C: UB Cast vs. Safe memcpy + ntohl"
                  filename="wire_parse.c"
                  language="c"
                  code={`#include <stdint.h>
#include <string.h>
#include <arpa/inet.h>

// BUG: Double UB (alignment + strict aliasing)!
uint32_t bad_read_u32(const uint8_t *p) {
    return ntohl(*(const uint32_t *)p);
}

// SAFE: Compiles to mov + bswap (or movbe) at -O2
uint32_t safe_read_be32(const uint8_t *p) {
    uint32_t net;
    memcpy(&net, p, sizeof(net));
    return ntohl(net);
}`}
                  steps={[
                    {
                      title: 'Why the direct pointer cast is illegal',
                      lines: [6, 7],
                      tag: 'Double UB',
                      explanation:
                        'If p is at an odd byte offset (e.g., frame header + 1), dereferencing (const uint32_t *)p violates alignment UB AND violates C strict aliasing rules (reading uint8_t storage through a uint32_t lvalue).',
                    },
                    {
                      title: 'Why memcpy + ntohl is zero-cost and legal',
                      lines: [11, 12, 13, 14],
                      tag: 'Optimal ASM',
                      explanation:
                        'memcpy copies raw bytes into an aligned stack/register temporary without aliasing violation. Clang/GCC recognize fixed-size memcpy + ntohl and optimize out the call completely into mov eax, [rdi]; bswap eax.',
                    },
                  ]}
                />
              </div>
              <div style={{ minWidth: 0 }}>
                <CodeWalkthrough
                  title="Rust: Slice Byte Constructors (Zero Unsafe)"
                  filename="wire_parse.rs"
                  language="rust"
                  code={`pub fn read_be_u32(buf: &[u8]) -> Option<u32> {
    let bytes: [u8; 4] = buf.get(..4)?.try_into().ok()?;
    Some(u32::from_be_bytes(bytes))
}

pub fn write_be_u64(out: &mut [u8], val: u64) -> Option<()> {
    let slot = out.get_mut(..8)?;
    slot.copy_from_slice(&val.to_be_bytes());
    Some(())
}`}
                  steps={[
                    {
                      title: 'Bounds-checked 4-byte array extraction',
                      lines: [1, 2],
                      tag: 'Safe Rust',
                      explanation:
                        'buf.get(..4)? checks length once without panicking; try_into() produces [u8; 4] with alignment 1.',
                    },
                    {
                      title: 'Explicit endian conversion',
                      lines: [3, 8],
                      tag: 'from_be_bytes',
                      explanation:
                        'u32::from_be_bytes and u64::to_be_bytes make wire endianness explicit in the type system and lower to a single bswap on x86-64 / rev on ARM64.',
                    },
                  ]}
                />
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly both C and Rust avoid pointer-cast UB here. In C, <code>memcpy</code> into an aligned
                stack variable satisfies both the alignment requirement and the strict-aliasing rule (<code>char*</code> /{' '}
                <code>uint8_t*</code> and <code>memcpy</code> are explicitly allowed to copy object representations), and
                the compiler elides the stack temporary completely at <code>-O2</code>. In Rust,{' '}
                <code>u32::from_be_bytes([u8; 4])</code> requires zero <code>unsafe</code> blocks and checks buffer
                bounds cleanly via <code>buf.get(..4)?</code>.
              </p>
              <Callout kind="invariant" title="Checking Host Endianness at Compile Time">
                In C++20 use <code>std::endian::native == std::endian::little</code>; in Rust use{' '}
                <code>#[cfg(target_endian = &quot;little&quot;)]</code>; in Linux glibc <code>&lt;endian.h&gt;</code>{' '}
                provides <code>htobe64</code> / <code>be64toh</code> cleanly for 64-bit integers (which POSIX{' '}
                <code>htonl</code> lacks!).
              </Callout>
            </>
          ),
        },
        {
          id: 'check-va-alignment-endianness',
          title: 'Retrieval Check: Struct Padding, Tail Alignment & Safe Serialization',
          subtitle: 'Apply natural alignment rules and safe wire parsing to diagnose a real binary-protocol bug.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario={`struct Frame {\n    uint16_t magic;   // 2 B, align 2\n    uint64_t tx_id;   // 8 B, align 8\n    uint8_t  status;  // 1 B, align 1\n};`}
              prompt="On standard 64-bit Linux (SysV ABI), what is sizeof(struct Frame) and why is casting a raw network buffer const struct Frame *f = (const struct Frame *)rx_buf broken even if rx_buf matches the wire bytes?"
              options={[
                {
                  id: 'a',
                  label: 'sizeof is 11 B; the cast fails only because of big-endian byte order.',
                  detail: 'Ignores internal and tail padding added by the compiler.',
                },
                {
                  id: 'b',
                  label: 'sizeof is 24 B (6 B internal pad + 7 B tail pad); casting rx_buf causes UB via misalignment & strict aliasing and reads padding offsets instead of packed wire bytes.',
                  detail: '2B magic + 6B pad -> tx_id at +8 (8B) -> status at +16 (1B) -> 7B tail pad = 24B.',
                },
                {
                  id: 'c',
                  label: 'sizeof is 17 B (6 B internal pad, 0 B tail pad); casting works if rx_buf is heap-allocated.',
                  detail: 'Forgets that arrays require trailing alignment to alignof(Frame) = 8.',
                },
                {
                  id: 'd',
                  label: 'sizeof is 16 B because the C compiler automatically reorders fields by descending alignment.',
                  detail: 'C guarantees field order is preserved; only Rust #[repr(Rust)] reorders fields.',
                },
              ]}
              correctId="b"
              explanation="The C compiler preserves field order: magic occupies [0..2), 6 bytes of internal padding align tx_id to [8..16), status sits at [16..17), and 7 bytes of tail padding round sizeof(struct Frame) to 24 (a multiple of alignof = 8). Casting a raw network buffer directly violates strict aliasing, risks unaligned UB, and misaligns wire fields against compiler padding."
            />
          ),
          notes: (
            <p>
              To decode an 11-byte packed wire frame safely, always parse field-by-field with <code>memcpy</code> +{' '}
              <code>be16toh</code>/<code>be64toh</code> (or Rust <code>from_be_bytes</code>) into a naturally aligned
              in-memory struct.
            </p>
          ),
        },
      ],
    },
  ],
};
