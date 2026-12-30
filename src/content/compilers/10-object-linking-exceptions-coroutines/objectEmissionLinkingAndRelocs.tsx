import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';

export function ElfRelocatableAnatomySvg() {
  const sections = [
    { name: '.text', role: 'Machine opcodes (RO, X)', addr: '0x00..0x4f', tone: 'accent' as const },
    { name: '.rodata', role: 'String literals & consts', addr: '0x50..0x7f', tone: 'teal' as const },
    { name: '.data', role: 'Initialized globals (RW)', addr: '0x80..0x9f', tone: 'purple' as const },
    { name: '.bss', role: 'Zero-init (0 bytes on disk!)', addr: 'SHT_NOBITS', tone: 'ok' as const },
    { name: '.symtab / .strtab', role: 'Defined & UND symbols', addr: 'Symbol table', tone: 'warn' as const },
    { name: '.rela.text', role: 'Patch offsets + addends', addr: 'R_X86_64_*', tone: 'danger' as const },
  ];

  const palette = {
    accent: { fill: 'var(--accent-soft)', stroke: 'var(--accent)' },
    teal: { fill: 'var(--teal-soft)', stroke: 'var(--teal)' },
    purple: { fill: 'var(--purple-soft)', stroke: 'var(--purple)' },
    ok: { fill: 'var(--ok-soft)', stroke: 'var(--ok)' },
    warn: { fill: 'var(--warn-soft)', stroke: 'var(--warn)' },
    danger: { fill: 'var(--danger-soft)', stroke: 'var(--danger)' },
  };

  return (
    <svg
      viewBox="0 0 840 248"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="ELF relocatable object file layout showing .text, .rodata, .data, zero-file-size .bss, .symtab, and .rela.text relocation entries patching unresolved call offsets"
    >
      <rect
        x="8"
        y="8"
        width="824"
        height="232"
        rx="12"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="24" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
        ELF Relocatable Object (`main.o`) &amp; Relocation Patching
      </text>

      {sections.map((s, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const x = 24 + col * 404;
        const y = 46 + row * 60;
        const st = palette[s.tone];
        return (
          <g key={s.name}>
            <rect x={x} y={y} width={388} height={48} rx={8} fill={st.fill} stroke={st.stroke} strokeWidth="1.5" />
            <text x={x + 14} y={y + 21} fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {s.name}
            </text>
            <text x={x + 14} y={y + 37} fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {s.role}
            </text>
            <rect x={x + 278} y={y + 12} width={96} height={24} rx={6} fill="var(--bg-elevated)" stroke={st.stroke} />
            <text x={x + 326} y={y + 27.5} textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill={st.stroke}>
              {s.addr}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function ComdatOdrSvg() {
  return (
    <svg
      viewBox="0 0 840 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="COMDAT section group deduplication across two object files merging identical template instantiations while warning about silent C++ ODR layout mismatch"
    >
      <defs>
        <marker id="comp10-comdat-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      <rect
        x="8"
        y="8"
        width="824"
        height="210"
        rx="12"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="24" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
        COMDAT Groups (`SHT_GROUP`) &amp; The C++ One Definition Rule (ODR) Trap
      </text>

      <rect x="24" y="48" width="236" height="72" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="142" y="70" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        a.o: SHT_GROUP (COMDAT)
      </text>
      <text x="142" y="90" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Sig: _ZN3VecIiE4pushEi
      </text>
      <text x="142" y="108" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        Winner (kept by linker)
      </text>

      <rect x="24" y="132" width="236" height="72" rx="9" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="142" y="154" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--warn)">
        b.o: SHT_GROUP (COMDAT)
      </text>
      <text x="142" y="174" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Sig: _ZN3VecIiE4pushEi
      </text>
      <text x="142" y="192" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--danger)">
        Discarded silently!
      </text>

      <rect x="314" y="76" width="210" height="96" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="419" y="100" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--accent)">
        Static Linker (lld/mold)
      </text>
      <text x="419" y="122" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Hashes group signature;
      </text>
      <text x="419" y="140" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        keeps 1st copy, rewrites
      </text>
      <text x="419" y="158" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        b.o relocs -&gt; a.o body
      </text>

      <rect x="578" y="48" width="238" height="156" rx="9" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="697" y="72" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--danger)">
        Silent ODR Violation Hazard
      </text>
      <text x="697" y="98" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        If a.o compiled -DNDEBUG
      </text>
      <text x="697" y="116" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        (sizeof=16) and b.o without
      </text>
      <text x="697" y="134" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        (sizeof=24), b.o allocates 24B
      </text>
      <text x="697" y="152" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        but calls a.o&apos;s 16B push()!
      </text>
      <text x="697" y="178" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Memory corruption, 0 errors!
      </text>

      <line x1="260" y1="84" x2="310" y2="112" stroke="var(--text-muted)" strokeWidth="1.7" markerEnd="url(#comp10-comdat-arr)" />
      <line x1="260" y1="168" x2="310" y2="138" stroke="var(--text-muted)" strokeWidth="1.7" markerEnd="url(#comp10-comdat-arr)" />
      <line x1="524" y1="124" x2="574" y2="124" stroke="var(--text-muted)" strokeWidth="1.7" markerEnd="url(#comp10-comdat-arr)" />
    </svg>
  );
}

export const objectEmissionLinkingAndRelocsTopic: Topic = {
  id: 'object-emission-linking-relocs',
  number: '8.1',
  title: 'Object Emission, Relocations, PIC/GOT/PLT & Parallel Linkers',
  summary:
    'Trace assembly lowering into ELF relocatable .o sections, resolve strong/weak/COMDAT symbols without ODR traps, decode PIC/GOT/PLT lazy binding versus `-fno-plt` + Full RELRO, and compare `--gc-sections` and parallel `lld`/`mold` link architectures.',
  status: 'ready',
  sections: [
    {
      id: 'elf-sections-relocations-comdat',
      number: '8.1.1',
      title: 'From Assembly to Relocatable .o Sections, Relocations & COMDAT/ODR',
      depth: 'concept',
      summary:
        'Follow how an assembler emits ELF sections (.text, .rodata, .data, zero-byte .bss) with placeholder zero bytes and `.rela.text` relocation records, then resolve strong/weak symbols and COMDAT template groups.',
      prerequisites: [
        'Chapter 7 (comp-03-backend: Instruction Selection, Register Allocation & Codegen)',
        'Chapter 3 (comp-07-semantic-types-abi: Calling Conventions & Data Layout)',
      ],
      terms: [
        'ELF Relocatable Object (.o)',
        'Relocation Entry (.rela.text)',
        '.bss (SHT_NOBITS)',
        'COMDAT Group (SHT_GROUP)',
        'One Definition Rule (ODR)',
      ],
      slides: [
        {
          id: 'asm-to-relocatable-o',
          title: 'From Assembly to Relocatable `.o`: Sections & Relocation Records',
          subtitle:
            'Why the compiler emits `e8 00 00 00 00` placeholders alongside `.rela.text` instructions for the linker to patch later',
          tag: 'Concept · ELF Object Anatomy',
          fragments: 2,
          takeaway:
            'A compiler emits per-TU machine bytes with 0-filled external offsets plus `.rela.text` relocation tuples `(offset, symbol, type, addend)` so the linker can stitch virtual addresses later.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ElfRelocatableAnatomySvg />
              <CodeWalkthrough
                title="Inspecting Unresolved Call Bytes & .rela.text in `main.o`"
                filename="reloc_example.c"
                language="c"
                code={`// C source (main.c):
extern int helper(int x);
int global_init = 7;          // -> .data (4 bytes stored in .o)
int global_zero;              // -> .bss  (SHT_NOBITS: 0 bytes in .o file!)

int main(void) {
  return helper(global_init); // call rel32: emits 'e8 00 00 00 00'
}                             // + .rela.text: R_X86_64_PLT32 helper - 4`}
                steps={[
                  {
                    title: 'Initialized vs. Zero-Init Globals',
                    lines: [3, 4],
                    tag: '.data vs .bss',
                    explanation:
                      '`.data` stores raw bytes (`0x00000007`) inside the `.o` file. `.bss` (`SHT_NOBITS`) occupies zero bytes on disk—only its size metadata is recorded until the OS zero-maps pages at load time.',
                  },
                  {
                    title: 'Zero-Placeholder Call Opcode',
                    lines: [7],
                    tag: 'e8 00 00 00 00',
                    explanation:
                      'Because `helper` lives in another `.o` file, the assembler emits a 5-byte relative call `e8` followed by four `0x00` placeholder bytes.',
                  },
                  {
                    title: 'Relocation Record (.rela.text)',
                    lines: [8],
                    tag: 'R_X86_64_PLT32',
                    explanation:
                      '`.rela.text` tells the linker: patch `offset = r_offset` with `S + A - P` (symbol address `helper` + addend `-4` minus patch PC `P`).',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Separate Compilation Contract</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Every translation unit compiles independently in parallel without knowing where
                      functions or globals will land in virtual memory. Relocations defer exact
                      address binding until link time!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why `.bss` Saves Megabytes
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A global array <code>uint8_t arena[64 * 1024 * 1024] = {'{0}'};</code> adds{' '}
                      <strong>0 bytes</strong> to the <code>.o</code> and ELF binary on disk—the
                      loader maps zeroed demand-zero pages at <code>execve</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              In x86-64 ELF, PC-relative call relocations carry addend <code>A = -4</code> because
              the CPU computes the branch target relative to the NEXT instruction&apos;s address (
              <code>P + 4</code>), whereas <code>r_offset</code> points to the 4-byte displacement
              field itself! Thus <code>Target - (P + 4) = S + (-4) - P</code>.
            </p>
          ),
          terms: ['ELF Relocatable Object (.o)', 'Relocation Entry (.rela.text)', '.bss (SHT_NOBITS)'],
        },
        {
          id: 'symbol-resolution-comdat-odr',
          title: 'Strong/Weak Symbols, COMDAT Groups & The C++ ODR Trap',
          subtitle:
            'How the static linker resolves duplicate definitions across object files and why header-flag mismatches cause silent memory corruption',
          tag: 'Concept · Symbol Resolution',
          fragments: 2,
          takeaway:
            'Linkers reject duplicate strong symbols, prefer strong over weak symbols, and deduplicate C++ templates/inlines via COMDAT `SHT_GROUP` sections—relying on the One Definition Rule (ODR).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ComdatOdrSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Strong, Weak &amp; Archive (.a) Resolution</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Functions and initialized globals are <strong>strong</strong> (two strong
                      definitions = multiple-definition link error). <code>__attribute__((weak))</code>{' '}
                      symbols yield silently to strong overrides (used for allocator hooks like{' '}
                      <code>malloc</code>). Static archives (<code>.a</code>) pull in only member{' '}
                      <code>.o</code> files that resolve currently-undefined symbols!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. COMDAT &amp; Silent ODR Violations
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      When 50 <code>.cpp</code> files include <code>std::vector&lt;int&gt;</code>,
                      each emits its methods inside a <code>COMDAT</code> section group. The linker
                      keeps the <em>first</em> copy and discards the other 49. If two{' '}
                      <code>.cpp</code> files compiled the same struct with different{' '}
                      <code>#ifdef</code> fields, keeping copy #1 causes silent ABI corruption!
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="pitfall" title="Static Archive Link Order Still Matters">
                Traditional Unix linkers scan <code>.a</code> archives left-to-right once: if{' '}
                <code>libA.a</code> appears <em>before</em> <code>main.o</code> which references{' '}
                <code>foo</code> in <code>libA.a</code>, the linker skips <code>libA.a</code> unless
                you place libraries after callers or wrap circular libs in{' '}
                <code>--start-group ... --end-group</code> (note: <code>lld</code> and{' '}
                <code>mold</code> also support archive lookback, though explicit ordering remains best practice).
              </Callout>
            </div>
          ),
          notes: (
            <p>
              To catch C++ ODR violations early in CI, link with <code>lld</code>&apos;s{' '}
              <code>-Wl,--detect-odr-violations</code> or compile with AddressSanitizer&apos;s{' '}
              <code>-fsanitize=address</code> / <code>-flto</code> (which compares type definitions
              during ThinLink).
            </p>
          ),
          terms: ['COMDAT Group (SHT_GROUP)', 'One Definition Rule (ODR)'],
        },
        {
          id: 'check-ch8-1-1',
          title: 'Diagnostic Check: ELF Sections, Relocations & COMDAT Deduplication',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.1.1',
          fragments: 0,
          takeaway:
            'Zero-initialized globals live in disk-free `.bss` (`SHT_NOBITS`), and COMDAT `SHT_GROUP` keeps one copy of duplicate template instantiations across object files.',
          visual: (
            <CheckQuestion
              scenario="A C++ project compiles `a.cpp` with `-DFOO_EXTRA` (adding an extra `int` field to `struct Config` and an inline method `Config::size()`) and `b.cpp` without `-DFOO_EXTRA`, then links `a.o` and `b.o` cleanly with zero linker errors."
              prompt="Why did the linker emit zero errors, and what happened to `Config::size()`?"
              options={[
                {
                  id: 'a',
                  label: 'Both `Config::size()` copies were placed in `.bss` (`SHT_NOBITS`) so neither executes',
                  detail: 'Inline methods are zero-initialized at process startup.',
                },
                {
                  id: 'b',
                  label: 'Each TU emitted `Config::size()` in a COMDAT group; the linker kept the 1st copy (`a.o`) and discarded `b.o`\'s copy, creating a silent ODR bug',
                  detail: 'Now `b.o` allocates smaller `Config` objects while calling `a.o`\'s method expecting the extra field!',
                },
                {
                  id: 'c',
                  label: 'The linker renamed `b.o`\'s `Config::size()` automatically using `.rela.text` addends',
                  detail: 'Relocations synthesize distinct namespaces for mismatched structs.',
                },
                {
                  id: 'd',
                  label: 'Weak symbols are always rejected at link time if their sizes differ',
                  detail: 'ELF COMDAT compares DWARF ASTs byte-for-byte before deduplicating.',
                },
              ]}
              correctId="b"
              explanation="Inline and template functions are emitted inside ELF `COMDAT` (`SHT_GROUP`) sections keyed only by their mangled symbol signature—not by struct layout. The linker keeps the first copy (`a.o`) and redirects `b.o`'s calls to it, causing a silent ODR violation where `b.o` passes a smaller struct into code expecting `FOO_EXTRA`."
            />
          ),
          notes: (
            <p>
              Section 8.1.2 now traces dynamic linking mechanics (<code>PIC</code>,{' '}
              <code>GOT</code>, <code>PLT</code> lazy binding vs. <code>-fno-plt</code>) and
              modern parallel linkers (<code>--gc-sections</code>, <code>lld</code>,{' '}
              <code>mold</code>).
            </p>
          ),
        },
      ],
    },
    {
      id: 'pic-got-plt-and-parallel-linkers',
      number: '8.1.2',
      title: 'PIC, GOT, PLT Lazy Binding, --gc-sections & lld/mold Parallel Linking',
      depth: 'mechanism',
      summary:
        'Step through Position-Independent Code (PIC), GOT indirection, and PLT lazy binding; weigh `-fno-plt` + Full RELRO security against startup cost; and analyze `--gc-sections` and parallel linker internals in `lld` and `mold`.',
      prerequisites: ['Section 8.1.1 (ELF Relocatable Objects, Relocations & COMDAT)'],
      terms: [
        'Position-Independent Code (PIC)',
        'GOT & PLT Lazy Binding',
        '-fno-plt & Full RELRO',
        '--gc-sections (-ffunction-sections)',
        'lld & mold Parallel Linkers',
      ],
      slides: [
        {
          id: 'pic-got-plt-lazy-binding',
          title: 'PIC, GOT & PLT Lazy Binding Mechanics',
          subtitle:
            'Keeping `.text` pages shared and read-only across ASLR processes by funneling external calls and data through `.got` and `.plt`',
          tag: 'Mechanism · Dynamic Linking',
          fragments: 2,
          takeaway:
            'PIC uses RIP-relative offsets to a per-process writable `.got` so `.text` remains pure read-only; lazy PLT binding resolves external function addresses on first call via `_dl_runtime_resolve`.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SequenceDiagram
                title="First Call vs. Second Call Through `.plt` and `.got.plt`"
                actors={[
                  { id: 'app', label: '.text Caller', sublabel: 'RO Shared Page' },
                  { id: 'plt', label: '.plt Stub', sublabel: 'call printf@PLT' },
                  { id: 'got', label: '.got.plt[3]', sublabel: 'Per-Process RW' },
                  { id: 'ldso', label: 'ld.so', sublabel: '_dl_runtime_resolve' },
                ]}
                steps={[
                  {
                    from: 'app',
                    to: 'plt',
                    label: 'Call #1: call printf@PLT',
                    detail: 'RIP-relative call enters the 16-byte PLT trampoline for printf.',
                    cost: 'direct call',
                  },
                  {
                    from: 'plt',
                    to: 'got',
                    label: 'jmp *GOT[3](%rip) -> bounces back to PLT+6',
                    detail: 'Initially GOT[3] points to the instruction immediately after `jmp` inside the PLT stub!',
                    cost: '1st call only',
                  },
                  {
                    from: 'plt',
                    to: 'ldso',
                    label: 'push $reloc_idx; jmp PLT[0]',
                    detail: 'PLT[0] passes link_map + reloc index into dynamic linker `_dl_runtime_resolve`.',
                    cost: '~1,000 cyc',
                  },
                  {
                    from: 'ldso',
                    to: 'got',
                    label: 'Write real libc address into GOT[3]',
                    detail: 'Dynamic linker resolves "printf" in libc.so symbol hash table and patches GOT[3], then tail-jumps to libc printf.',
                    cost: 'self-patching',
                  },
                  {
                    from: 'app',
                    to: 'got',
                    label: 'Call #2+: PLT -> jmp *GOT[3] -> libc::printf',
                    detail: 'Every future call jumps directly from PLT via GOT[3] to libc::printf with zero ld.so overhead.',
                    cost: '2 hops',
                  },
                ]}
              />
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <Derivation
                    title="PC-Relative PIC Address Invariant"
                    revealAllByDefault={false}
                    steps={[
                      {
                        label: 'Fixed Intra-DSO Distance',
                        tex: '\\text{Addr}(\\text{GOT}[i]) - \\text{RIP}_{\\text{call}} = \\Delta_{\\text{link}} \\;\\text{(invariant under ASLR slide)}',
                        note: 'ASLR shifts the entire ELF image by one constant slide, preserving relative .text-to-.got distances.',
                      },
                      {
                        label: 'Single Load Indirection for Globals',
                        tex: '\\text{mov } \\text{global@GOTPCREL}(\\%\\text{rip}), \\%\\text{rax}',
                        note: 'Reads the runtime pointer from .got without modifying any byte in .text (enables Copy-on-Write page sharing!).',
                      },
                    ]}
                  />
                </div>
                <div style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  <Fragment index={1} focusMode="highlight">
                    <div className="panel-box">
                      <div className="panel-box-title">1. Why Text Relocations Are Banned</div>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        Patching `.text` directly at load time forces the kernel to copy-on-write
                        every code page per process and mark code writable (<code>W^X</code>{' '}
                        violation!). PIC keeps `.text` immutable across 1,000 containers sharing{' '}
                        <code>libc.so</code> in physical RAM.
                      </p>
                    </div>
                  </Fragment>
                  <Fragment index={2} focusMode="highlight">
                    <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                      <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                        2. Why PLT Calls Still Pay 2 Hops
                      </div>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        Even after Call #1 patches <code>GOT[3]</code>, <code>call printf@PLT</code>{' '}
                        executes a direct <code>call</code> into <code>.plt</code> followed by an
                        indirect <code>jmp *GOT(%rip)</code>—consuming extra I-cache and Branch
                        Target Buffer (BTB) entries!
                      </p>
                    </div>
                  </Fragment>
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Note also symbol interposition on ELF Linux: by default, calls inside a shared
              library <code>libfoo.so</code> to its own exported global function <code>bar()</code>{' '}
              still route through the PLT so <code>LD_PRELOAD</code> can interpose <code>bar</code>
              —unless compiled with <code>-fvisibility=hidden</code> or <code>-Bsymbolic</code>!
            </p>
          ),
          references: [
            {
              label: 'Linkers and Loaders',
              authors: 'Levine, J. R.',
              venue: 'Morgan Kaufmann',
              year: 1999,
              note: 'Classic reference on relocation, PIC, GOT, and lazy PLT binding.',
            },
          ],
          terms: ['Position-Independent Code (PIC)', 'GOT & PLT Lazy Binding'],
        },
        {
          id: 'gc-sections-lld-mold-parallel',
          title: 'Dead-Section GC (`--gc-sections`) & `lld` / `mold` Parallel Linking',
          subtitle:
            'Reclaiming dead template bloat via per-function ELF sections and scaling linking to 32+ CPU cores',
          tag: 'Mechanism · Parallel Linkers',
          fragments: 2,
          takeaway:
            '`-ffunction-sections -fdata-sections` splits code/data into atomic sections so `--gc-sections` can mark-sweep from `_start`; `lld` and `mold` parallelize parsing, symbol tables, and relocation patching.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Linking a 2 GiB C++ Debug Binary (Chromium / LLVM Scale, 16-Core Workstation)"
                defaultScale="linear"
                items={[
                  {
                    label: 'GNU ld.bfd (serial)',
                    sublabel: 'Single-threaded symbol & relocation pass, high memory churn',
                    value: 22.5,
                    displayValue: '~22.5 s',
                    tone: 'danger',
                  },
                  {
                    label: 'LLVM lld (`-fuse-ld=lld`)',
                    sublabel: 'Parallel section GC, ICF, and multi-threaded output emission',
                    value: 3.1,
                    displayValue: '~3.1 s (7.3x)',
                    tone: 'accent',
                  },
                  {
                    label: 'mold (`-fuse-ld=mold`)',
                    sublabel: 'Lock-free concurrent symbol map + parallel build-id/relocs + CoW output',
                    value: 0.9,
                    displayValue: '~0.9 s (25x!)',
                    tone: 'ok',
                  },
                ]}
                footnote="Illustrative relative scaling on multi-million-LOC C++ debug builds; exact wall times depend on NVMe bandwidth and debug info size."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. `--gc-sections` &amp; `--icf=safe`</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Without <code>-ffunction-sections</code>, all functions in <code>a.o</code>{' '}
                      live in one monolithic <code>.text</code>—so if <code>main</code> is live,
                      every dead helper in <code>a.o</code> stays linked! With{' '}
                      <code>-ffunction-sections</code> + <code>--gc-sections</code>, the linker runs
                      mark-sweep from <code>_start</code> and exported roots, and{' '}
                      <code>--icf=safe</code> folds identical functions (e.g.,{' '}
                      <code>vector&lt;int*&gt;</code> and <code>vector&lt;void*&gt;</code>) whose
                      addresses aren&apos;t compared!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why `lld` and `mold` Crush `ld.bfd`
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>lld</strong> replaces linked-list BFD abstractions with flat arrays of{' '}
                      <code>InputSection</code> atoms and parallelizes relocation writes, string
                      merging, and ICF. <strong>mold</strong> goes further: concurrent lock-free hash
                      tables resolve symbols across all cores simultaneously, pre-allocating the
                      output ELF file in parallel and computing SHA1 build-ids via map-reduce!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Watch out for <code>--icf=all</code> vs. <code>--icf=safe</code>: if C++ code relies on
              function pointer equality (<code>fnA != fnB</code>), <code>--icf=all</code> can merge
              two empty or identical functions and break pointer identity checks;{' '}
              <code>--icf=safe</code> relies on <code>.llvm_addrsig</code> (address-significance
              tables) to fold only functions whose address is never taken!
            </p>
          ),
          references: [
            {
              label: 'mold: A Modern Linker Design',
              authors: 'Ueyama, R.',
              venue: 'mold Architecture Documentation (rui314/mold)',
              year: 2022,
              note: 'Explains concurrent symbol resolution, parallel relocation patching, and build-id map-reduce.',
            },
          ],
          terms: ['--gc-sections (-ffunction-sections)', 'lld & mold Parallel Linkers'],
        },
        {
          id: 'no-plt-vs-lazy-relro',
          title: 'Deep Trade-Off: `-fno-plt` + Full RELRO vs. Lazy PLT Binding',
          subtitle:
            'Closing the writable `.got.plt` ROP/hijack surface while cutting an indirect branch hop on every external call',
          tag: 'Mechanism · Security & Latency',
          fragments: 2,
          takeaway:
            'Lazy PLT leaves `.got.plt` writable for the lifetime of the process; `-fno-plt` + `-Wl,-z,relro,-z,now` resolves GOT slots at startup, marks GOT read-only, and calls `*GOT(%rip)` in 1 hop.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. Lazy PLT Binding (Default Legacy ELF)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      • <strong>Pro:</strong> Fast startup if a huge GUI app loads 10,000 shared
                      symbols but only calls 500 of them.<br />
                      • <strong>Con #1 (Latency):</strong> Every external call takes 2 hops (
                      <code>call PLT → jmp *GOT</code>) and wastes BTB/I-cache.<br />
                      • <strong>Con #2 (Security):</strong> <code>.got.plt</code> stays{' '}
                      <strong>writable</strong> forever—classic arbitrary-write exploit target!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. `-fno-plt` + Full RELRO (`-Wl,-z,relro,-z,now`)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      • <strong>1-Hop Call:</strong> Compiler emits{' '}
                      <code>call *printf@GOTPCREL(%rip)</code> directly—deleting the <code>.plt</code>{' '}
                      stub!<br />
                      • <strong>Full RELRO:</strong> Dynamic linker resolves all GOT pointers before{' '}
                      <code>main()</code>, then calls <code>mprotect(..., PROT_READ)</code>.<br />
                      • <strong>Trade-off:</strong> Slightly higher process startup time on binaries
                      importing tens of thousands of DSO symbols.
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="production" title="Default Hardening in Modern Linux Distros">
                Production server binaries and hardened Linux distros pair{' '}
                <code>-Wl,-z,relro,-z,now</code> (Full RELRO) with <code>-fno-plt</code> for hot
                shared-library calls, eliminating GOT overwrite exploits and cutting PLT branch
                predictor pollution simultaneously.
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Note that partial RELRO (<code>-Wl,-z,relro</code> without <code>-z,now</code>) protects{' '}
              <code>.init_array</code> and <code>.got</code>, but STILL leaves <code>.got.plt</code>{' '}
              writable for lazy binding! Full security requires <code>-z,now</code> (or{' '}
              <code>DT_BIND_NOW</code>).
            </p>
          ),
          terms: ['-fno-plt & Full RELRO'],
        },
        {
          id: 'check-ch8-1-2',
          title: 'Diagnostic Check: PIC/GOT/PLT Lazy Binding vs. -fno-plt + RELRO',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.1.2',
          fragments: 0,
          takeaway:
            'Lazy PLT binding requires `.got.plt` to remain writable for `_dl_runtime_resolve`, whereas `-fno-plt` with `-Wl,-z,relro,-z,now` emits single-hop `call *GOT(%rip)` and locks GOT read-only.',
          visual: (
            <CheckQuestion
              scenario="A security audit flags a C++ daemon because an attacker with a heap write primitive can overwrite `free@GOT` inside `.got.plt` to hijack control flow, and `perf` shows extra BTB misses in `.plt` trampolines."
              prompt="Which compiler + linker flag combination eliminates both the writable `.got.plt` hijack surface and the extra `.plt` jump hop?"
              options={[
                {
                  id: 'a',
                  label: 'Compile with `-fno-PIC` and link with `-Wl,--gc-sections`',
                  detail: 'Disabling PIC lets `.text` stay writable across all processes.',
                },
                {
                  id: 'b',
                  label: 'Use `-Wl,-z,relro` alone (Partial RELRO) while keeping lazy PLT enabled',
                  detail: 'Partial RELRO automatically marks `.got.plt` read-only after first call.',
                },
                {
                  id: 'c',
                  label: 'Compile with `-fno-plt` and link with `-Wl,-z,relro,-z,now` (Full RELRO)',
                  detail: '`call *sym@GOTPCREL(%rip)` removes the PLT hop, and `BIND_NOW` + `RELRO` locks GOT read-only before `main()`.',
                },
                {
                  id: 'd',
                  label: 'Switch from `ld.bfd` to `mold` without changing relocation flags',
                  detail: '`mold` eliminates GOT and PLT tables automatically for all shared libraries.',
                },
              ]}
              correctId="c"
              explanation="Compiling with `-fno-plt` emits `call *sym@GOTPCREL(%rip)` directly through the GOT instead of hopping via `.plt`. Linking with `-Wl,-z,relro,-z,now` instructs `ld.so` to resolve all external symbols eagerly at startup (`BIND_NOW`) and `mprotect` the entire GOT read-only (`RELRO`) before user code runs."
            />
          ),
          notes: (
            <p>
              Topic 8.2 now moves from static/dynamic linking to runtime metadata generated alongside
              machine code: Itanium zero-cost exceptions (`.eh_frame` / LSDA), LLVM `CoroSplit` &amp;
              HALO stackless coroutines, and 2024–2026 `SFrame` + symmetric transfer!
            </p>
          ),
        },
      ],
    },
  ],
};
