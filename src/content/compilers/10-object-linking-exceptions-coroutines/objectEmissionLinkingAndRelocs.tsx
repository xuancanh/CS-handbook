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

export function TwoFileLinkPipelineSvg() {
  return (
    <svg
      viewBox="0 0 840 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Two-file C compilation and linking pipeline showing main.c and math.c compiled separately into main.o and math.o with an unresolved symbol UND add, then stitched by the static linker into one ELF executable"
    >
      <defs>
        <marker
          id="comp10-twofile-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      <rect
        x="8"
        y="8"
        width="824"
        height="216"
        rx="12"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="24" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
        Separate Compilation: Why main.c Needs a Relocatable Object (.o) and a Linker
      </text>

      {/* Column 1: C Sources */}
      <rect x="24" y="48" width="192" height="72" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="120" y="70" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        main.c
      </text>
      <text x="120" y="90" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        int add(int, int);
      </text>
      <text x="120" y="106" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        return add(2, 3);
      </text>

      <rect x="24" y="134" width="192" height="72" rx="9" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="120" y="156" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        math.c
      </text>
      <text x="120" y="176" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        int add(int a, int b)
      </text>
      <text x="120" y="192" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        return a + b;
      </text>

      {/* Arrows col 1 -> col 2 */}
      <line x1="216" y1="84" x2="258" y2="84" stroke="var(--text-muted)" strokeWidth="1.7" markerEnd="url(#comp10-twofile-arr)" />
      <text x="237" y="76" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        cc -c
      </text>
      <line x1="216" y1="170" x2="258" y2="170" stroke="var(--text-muted)" strokeWidth="1.7" markerEnd="url(#comp10-twofile-arr)" />
      <text x="237" y="162" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        cc -c
      </text>

      {/* Column 2: Relocatable .o files */}
      <rect x="262" y="48" width="234" height="72" rx="9" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="379" y="70" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        main.o (ELF Relocatable)
      </text>
      <text x="379" y="90" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        .text: call 00 00 00 00
      </text>
      <text x="379" y="106" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        .symtab: UND add | .rela.text
      </text>

      <rect x="262" y="134" width="234" height="72" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="379" y="156" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        math.o (ELF Relocatable)
      </text>
      <text x="379" y="176" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        .text: lea (%rdi,%rsi),%eax; ret
      </text>
      <text x="379" y="192" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        .symtab: DEF add @ offset 0x00
      </text>

      {/* Arrows col 2 -> col 3 */}
      <line x1="496" y1="84" x2="540" y2="112" stroke="var(--text-muted)" strokeWidth="1.7" markerEnd="url(#comp10-twofile-arr)" />
      <line x1="496" y1="170" x2="540" y2="142" stroke="var(--text-muted)" strokeWidth="1.7" markerEnd="url(#comp10-twofile-arr)" />
      <text x="518" y="129" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        ld
      </text>

      {/* Column 3: Final ELF executable */}
      <rect x="544" y="48" width="272" height="158" rx="9" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="680" y="72" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        app (Linked ELF Executable)
      </text>
      <rect x="560" y="86" width="240" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="680" y="106" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        0x401000: main()
      </text>
      <text x="680" y="122" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        call +0x3b  -&gt; 0x401040 (patched!)
      </text>
      <rect x="560" y="144" width="240" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="680" y="164" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        0x401040: add()
      </text>
      <text x="680" y="180" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Final virtual address assigned
      </text>
    </svg>
  );
}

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
        ELF Relocatable Object (main.o) &amp; Section Map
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
        COMDAT Groups (SHT_GROUP) &amp; The C++ One Definition Rule (ODR) Trap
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
    'Trace assembly lowering into ELF relocatable .o sections, resolve strong/weak/COMDAT symbols without ODR traps, decode PIC/GOT/PLT lazy binding versus -fno-plt + Full RELRO, and compare --gc-sections and parallel lld/mold link architectures.',
  status: 'ready',
  sections: [
    {
      id: 'elf-sections-relocations-comdat',
      number: '8.1.1',
      title: 'From Assembly to Relocatable .o Sections, Relocations & COMDAT/ODR',
      depth: 'concept',
      summary:
        'Start with a concrete two-file C program to see why separate compilation emits ELF relocatable .o files with .text, .rodata, .data, zero-byte .bss, symbol tables, and .rela.text relocation records, then resolve strong/weak symbols and COMDAT template groups.',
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
          id: 'two-file-c-linking-problem',
          title: 'Two Tiny C Files: Why Separate Compilation Needs a Linker',
          subtitle:
            'How compiling main.c and math.c independently creates a placeholder hole that only the static linker can fill',
          tag: 'Concept · First Principles',
          fragments: 2,
          takeaway:
            'Compiling one file at a time keeps builds fast and parallel, so each .o file records defined symbols, undefined external symbols (UND), and relocation TODO notes for the linker to stitch together.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <TwoFileLinkPipelineSvg />
              <CodeWalkthrough
                title="Concrete Two-File Program: main.c Calling add() in math.c"
                filename="main_and_math.c"
                language="c"
                code={`// --- File 1: math.c ---
int add(int a, int b) {
  return a + b;            // DEF symbol "add" inside math.o (.text)
}

// --- File 2: main.c ---
int add(int a, int b);     // Declaration only: promises body exists elsewhere
int main(void) {
  return add(2, 3);        // UND symbol "add" + relocation TODO in main.o
}`}
                steps={[
                  {
                    title: 'Definition in math.c',
                    lines: [2, 3, 4],
                    tag: 'DEF add',
                    explanation:
                      'When the compiler translates math.c into math.o, it emits the machine instructions for add and exports add as a defined global symbol inside math.o.',
                  },
                  {
                    title: 'Declaration Only in main.c',
                    lines: [7],
                    tag: 'Prototype',
                    explanation:
                      'The prototype tells the type checker that add takes two ints and returns an int—nothing more. It does not reveal where add will sit in memory.',
                  },
                  {
                    title: 'Unresolved Call Site in main.c',
                    lines: [8, 9, 10],
                    tag: 'UND add',
                    explanation:
                      'main.o records add as undefined (UND), emits zero placeholder bytes in the call instruction, and attaches a relocation entry asking the linker to patch the target later.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Key Vocabulary (Zero Jargon)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>ELF (Executable and Linkable Format)</strong> is the standard Linux
                      binary container format. A <strong>relocatable object (.o)</strong> is an
                      unfinished ELF file for one source file whose code starts at offset{' '}
                      <code>0x00</code> because final memory addresses do not exist yet.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why Not Compile Everything in One Pass?
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Large C/C++ projects have thousands of source files. Separate compilation lets
                      you edit <code>main.c</code>, recompile <em>only</em> <code>main.o</code> in
                      milliseconds, and let the linker reuse untouched <code>math.o</code> and
                      pre-compiled library files.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                Before touching relocation math or dynamic linking, look at the simple problem shown
                in the pipeline diagram above. Suppose you write the smallest possible multi-file C
                program: <code>math.c</code> defines <code>add(int a, int b)</code>, and{' '}
                <code>main.c</code> calls <code>add(2, 3)</code>. When you run{' '}
                <code>cc -c main.c</code>, the compiler only sees <code>main.c</code>—it literally
                does not open <code>math.c</code>. So it emits machine code for <code>main</code>{' '}
                starting at relative offset <code>0x00</code>, leaves four zero bytes where the
                call distance to <code>add</code> belongs, and writes two bookkeeping notes into{' '}
                <code>main.o</code>: a <strong>symbol table</strong> entry marking{' '}
                <code>add</code> as <code>UND</code> (undefined), and a{' '}
                <strong>relocation entry</strong> saying &ldquo;once you know where{' '}
                <code>add</code> lands, patch those four bytes.&rdquo;
              </p>
              <p>
                Meanwhile, <code>cc -c math.c</code> produces <code>math.o</code> containing the
                body of <code>add</code> and a symbol table entry marking <code>add</code> as{' '}
                <code>DEF</code> (defined). In the final column on the right, the static linker (
                <code>ld</code>) reads both <code>.o</code> files, concatenates their code into
                final virtual addresses (here placing <code>main</code> at <code>0x401000</code> and{' '}
                <code>add</code> at <code>0x401040</code>), matches <code>UND add</code> to{' '}
                <code>DEF add</code>, and overwrites the zero placeholder bytes inside{' '}
                <code>main</code> with the real jump offset. That entire workflow is packaged in
                Linux&apos;s standard binary format, <strong>ELF</strong>.
              </p>
            </div>
          ),
          terms: ['ELF Relocatable Object (.o)'],
        },
        {
          id: 'elf-sections-map-on-canvas',
          title: 'Inside a Relocatable .o File: Sections, Symbol Tables & Relocation Lists',
          subtitle:
            'Every byte in an ELF .o file is sorted by hardware permission (read, write, execute) and whether it must exist on disk',
          tag: 'Concept · ELF Object Anatomy',
          fragments: 2,
          takeaway:
            'An ELF .o file groups bytes into .text (code), .rodata (constants), .data (initialized globals), disk-free .bss (zero globals), .symtab/.strtab (names & addresses), and .rela.text (linker patch instructions).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ElfRelocatableAnatomySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Code &amp; Data Sections (Loaded at Runtime)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>.text</strong> holds executable CPU instructions (read-only +
                      execute). <strong>.rodata</strong> holds read-only data like string literals
                      and <code>const</code> tables. <strong>.data</strong> holds globals with
                      nonzero starting values (read + write). <strong>.bss</strong> (
                      <code>SHT_NOBITS</code>, meaning &ldquo;no bits on disk&rdquo;) holds
                      zero-initialized globals—storing only their byte count!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Linker Metadata Sections (Build-Time Notes)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>.symtab</strong> (symbol table) lists every function/global with its
                      section, offset, and size, while <strong>.strtab</strong> stores their text
                      names. <strong>.rela.text</strong> lists every unfinished hole inside{' '}
                      <code>.text</code> as a 4-tuple: byte offset, target symbol, relocation type (
                      <code>R_X86_64_*</code>), and constant addend.
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="invariant" title="Why .bss Saves Megabytes on Disk">
                A global buffer like <code>uint8_t arena[64 * 1024 * 1024] = {'{0}'};</code> adds{' '}
                <strong>0 bytes</strong> to the <code>.o</code> file and final ELF executable on
                disk. When the OS loads the program, it creates zero-filled virtual memory pages on
                demand (allocating physical RAM only when a page is first touched).
              </Callout>
            </div>
          ),
          notes: (
            <div>
              <p>
                Think of an ELF relocatable object file (<code>.o</code>) as a tidy shipping crate
                with six labeled compartments, shown in the grid diagram above. The first four
                compartments hold bytes that will eventually live in your running program&apos;s
                virtual memory, separated by memory protection flags so the operating system can
                enforce safety rules (for example, code should be executable but not writable,
                whereas global variables should be writable but not executable).{' '}
                <strong>.text</strong> holds machine instructions, <strong>.rodata</strong> holds
                string literals and constants that must never change, and <strong>.data</strong>{' '}
                holds mutable global variables whose initial values are nonzero (such as{' '}
                <code>int count = 7;</code>).
              </p>
              <p>
                The fourth compartment, <strong>.bss</strong>, is a classic systems optimization:
                because C and C++ guarantee that uninitialized or zero-initialized globals start at
                zero, storing 64 megabytes of literal <code>0x00</code> bytes inside the binary file
                would waste disk space and I/O time. ELF tags <code>.bss</code> with{' '}
                <code>SHT_NOBITS</code> and stores only the required byte length. Finally, the
                bottom row contains metadata for the linker: <strong>.symtab</strong> and{' '}
                <strong>.strtab</strong> pair numeric symbol entries with human-readable names, and{' '}
                <strong>.rela.text</strong> records every <code>R_X86_64_*</code> patch instruction
                the linker needs to complete <code>.text</code>. Notice we will use the exact same
                pattern for <code>.rela.data</code> whenever a global pointer references another
                symbol.
              </p>
            </div>
          ),
          terms: ['ELF Relocatable Object (.o)', '.bss (SHT_NOBITS)', 'Relocation Entry (.rela.text)'],
        },
        {
          id: 'asm-to-relocatable-o',
          title: 'Relocation Patching: e8 00 00 00 00 & R_X86_64_* Math',
          subtitle:
            'Why the assembler writes four zero placeholder bytes for an external call and emits addend A = -4 in .rela.text',
          tag: 'Concept · Relocation Records',
          fragments: 2,
          takeaway:
            'Every R_X86_64_* relocation record tells the linker which exact bytes to overwrite and which formula to evaluate—most commonly S + A - P for PC-relative x86-64 calls and data references.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CodeWalkthrough
                title="Inspecting Unresolved Call Bytes & .rela.text in main.o"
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
                      '.data stores raw bytes (0x00000007) inside the .o file. .bss (SHT_NOBITS) occupies zero bytes on disk—only its size metadata is recorded until the loader zero-maps pages at startup.',
                  },
                  {
                    title: 'Zero-Placeholder Call Opcode',
                    lines: [7],
                    tag: 'e8 00 00 00 00',
                    explanation:
                      'Because helper lives in another .o file, the assembler emits a 5-byte relative call opcode (e8) followed by four 0x00 placeholder bytes.',
                  },
                  {
                    title: 'Relocation Record (.rela.text)',
                    lines: [8],
                    tag: 'R_X86_64_PLT32',
                    explanation:
                      '.rela.text tells the linker: patch the 4 bytes at r_offset with S + A - P (resolved address of helper + addend -4 minus address P of the 4-byte slot itself).',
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
                    title="Why x86-64 PC-Relative Addend A = -4"
                    revealAllByDefault={false}
                    steps={[
                      {
                        label: 'Hardware Rule: Relative to Next Instruction',
                        tex: '\\text{Target} = \\text{RIP}_{\\text{next}} + \\text{disp32} = (P + 4) + \\text{disp32}',
                        note: 'P is r_offset (start of the 4-byte disp32 field), so the next instruction starts at P + 4.',
                      },
                      {
                        label: 'Solve for disp32 (Linker Formula S + A - P)',
                        tex: '\\text{disp32} = S - (P + 4) = S + (-4) - P',
                        note: 'S is the final address of helper. Setting addend A = -4 lets the linker run one uniform formula.',
                      },
                    ]}
                  />
                </div>
                <div style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  <Fragment index={1} focusMode="highlight">
                    <div className="panel-box">
                      <div className="panel-box-title">1. Common R_X86_64_* Relocation Types</div>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        <strong>R_X86_64_PC32</strong>: 32-bit PC-relative offset for local data or
                        branches. <strong>R_X86_64_PLT32</strong>: PC-relative function call (allows
                        the linker to target either the function directly or a PLT trampoline).{' '}
                        <strong>R_X86_64_GOTPCREL</strong>: offset to a Global Offset Table slot
                        (covered in Section 8.1.2).
                      </p>
                    </div>
                  </Fragment>
                  <Fragment index={2} focusMode="highlight">
                    <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                      <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                        2. One Formula, Zero Guesswork
                      </div>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        The ELF specification names relocation types with prefix{' '}
                        <code>R_&lt;ARCH&gt;_*</code> so the linker stays CPU-agnostic in its outer
                        loop: it just reads <code>(r_offset, symbol, r_type, r_addend)</code> and
                        dispatches to the matching patch arithmetic.
                      </p>
                    </div>
                  </Fragment>
                </div>
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                Now zoom in from the file layout to a single unfinished instruction. In the code
                walkthrough above, line 7 calls <code>helper(global_init)</code>. On x86-64, a direct
                near call is encoded as 5 bytes: the opcode <code>0xe8</code> followed by a signed
                32-bit displacement (<code>disp32</code>). Because the assembler does not know where{' '}
                <code>helper</code> will be placed, it writes <code>e8 00 00 00 00</code> and adds
                a relocation entry in <code>.rela.text</code> pointing to the first zero byte (call
                that address <code>P</code>) with type <code>R_X86_64_PLT32</code>, symbol{' '}
                <code>helper</code>, and addend <code>A = -4</code>.
              </p>
              <p>
                Step through the derivation box on the left to see why <code>-4</code> keeps tripping
                people up—and why it makes total sense once you visualize the instruction pointer.
                When the CPU executes a 5-byte <code>call</code>, the hardware advances{' '}
                <code>RIP</code> to the <em>next</em> instruction before adding <code>disp32</code>.
                Because the 4-byte displacement sits right at the end of the instruction, the next
                instruction begins at <code>P + 4</code>. Solving{' '}
                <code>(P + 4) + disp32 = S</code> gives <code>disp32 = S + (-4) - P</code>. The
                exact same <code>S + A - P</code> rule applies to <code>R_X86_64_PC32</code> for
                RIP-relative data loads (where <code>A</code> might be <code>-4</code> or another
                negative offset if an immediate operand follows the displacement!). Finally, note
                that <code>global_init</code> also needs a relocation inside <code>main</code> so
                the CPU reads its final address in <code>.data</code>.
              </p>
            </div>
          ),
          terms: ['Relocation Entry (.rela.text)', '.bss (SHT_NOBITS)'],
        },
        {
          id: 'symbol-resolution-comdat-odr',
          title: 'Strong/Weak Symbols, COMDAT Groups & The C++ ODR Trap',
          subtitle:
            'How the static linker resolves duplicate definitions across object files and why header-flag mismatches cause silent memory corruption',
          tag: 'Concept · Symbol Resolution',
          fragments: 2,
          takeaway:
            'Linkers reject duplicate strong symbols, prefer strong over weak symbols, and deduplicate C++ templates/inlines via COMDAT SHT_GROUP sections—blindly trusting the One Definition Rule (ODR).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ComdatOdrSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Strong, Weak &amp; Archive (.a) Resolution</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Functions and initialized globals are <strong>strong</strong> (two strong
                      definitions produce a multiple-definition link error).{' '}
                      <code>__attribute__((weak))</code> symbols are <strong>weak</strong> fallback
                      definitions that yield silently to a strong override (useful for replaceable
                      allocator hooks like <code>malloc</code>). Static archives (<code>.a</code>)
                      are bundles of <code>.o</code> files—the linker extracts only members that
                      satisfy currently undefined symbols.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. COMDAT &amp; Silent ODR Violations
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      The C++ <strong>One Definition Rule (ODR)</strong> promises that every
                      translation unit sees identical definitions for the same inline function,
                      class, or template. When 50 <code>.cpp</code> files instantiate{' '}
                      <code>Vec&lt;int&gt;::push</code>, each wraps it in a{' '}
                      <strong>COMDAT</strong> (<code>SHT_GROUP</code>) section group: the linker
                      keeps the <em>first</em> copy and discards the other 49. Different{' '}
                      <code>#ifdef</code> flags break ODR and silently corrupt memory!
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
                <code>mold</code> also support archive lookback, though explicit ordering remains
                best practice for portability).
              </Callout>
            </div>
          ),
          notes: (
            <div>
              <p>
                Once you have two or more <code>.o</code> files, the linker has to decide what to do
                when the <em>same</em> symbol name appears twice. For normal C functions and
                initialized globals, both copies are <strong>strong</strong>, so the linker refuses
                to guess and aborts with a multiple-definition error. Marking one definition{' '}
                <strong>weak</strong> turns it into a default fallback: if a strong definition
                exists anywhere in the link, the strong one wins silently. That is how libraries
                let applications swap in a custom <code>malloc</code> or panic handler without
                editing library source code.
              </p>
              <p>
                C++ templates and inline methods create a harder case: if fifty source files include
                a header containing <code>Vec&lt;int&gt;::push</code>, all fifty emit the function
                body! Marking it strong would fail the link; keeping all fifty copies would bloat
                the binary 50x. ELF solves this with <strong>COMDAT</strong> (<code>SHT_GROUP</code>)
                groups, shown in the diagram above. Both <code>a.o</code> and <code>b.o</code> tag
                their section group with the same mangled signature{' '}
                <code>_ZN3VecIiE4pushEi</code>. The linker hashes that signature string, keeps the
                first copy (<code>a.o</code>), silently discards <code>b.o</code>&apos;s copy, and
                redirects <code>b.o</code>&apos;s calls to <code>a.o</code>. Notice the catch in
                the red box on the right: the linker checks only the signature name, <em>not</em>{' '}
                whether the two compiled structs had the same fields! If <code>a.o</code> was built
                with <code>-DNDEBUG</code> (16-byte struct) and <code>b.o</code> without it
                (24-byte struct), linking succeeds with zero errors while corrupting memory at
                runtime. In CI, defend against ODR violations with{' '}
                <code>-Wl,--detect-odr-violations</code> (in <code>lld</code>), AddressSanitizer (
                <code>-fsanitize=address</code>), or link-time optimization (<code>-flto</code>).
              </p>
            </div>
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
            'Zero-initialized globals live in disk-free .bss (SHT_NOBITS), and COMDAT SHT_GROUP keeps one copy of duplicate template instantiations across object files without verifying struct layout equality.',
          visual: (
            <CheckQuestion
              scenario="A C++ project compiles a.cpp with -DFOO_EXTRA (adding an extra int field to struct Config and an inline method Config::size()) and b.cpp without -DFOO_EXTRA, then links a.o and b.o cleanly with zero linker errors."
              prompt="Why did the linker emit zero errors, and what happened to Config::size()?"
              options={[
                {
                  id: 'a',
                  label: 'Both Config::size() copies were placed in .bss (SHT_NOBITS) so neither executes',
                  detail: 'Inline methods are zero-initialized at process startup.',
                },
                {
                  id: 'b',
                  label: 'Each TU emitted Config::size() in a COMDAT group; the linker kept the 1st copy (a.o) and discarded b.o\'s copy, creating a silent ODR bug',
                  detail: 'Now b.o allocates smaller Config objects while calling a.o\'s method expecting the extra field!',
                },
                {
                  id: 'c',
                  label: 'The linker renamed b.o\'s Config::size() automatically using .rela.text addends',
                  detail: 'Relocations synthesize distinct namespaces for mismatched structs.',
                },
                {
                  id: 'd',
                  label: 'Weak symbols are always rejected at link time if their sizes differ',
                  detail: 'ELF COMDAT compares DWARF ASTs byte-for-byte before deduplicating.',
                },
              ]}
              correctId="b"
              explanation="Inline and template functions are emitted inside ELF COMDAT (SHT_GROUP) sections keyed only by their mangled symbol signature—not by struct layout. The linker keeps the first copy (a.o) and redirects b.o's calls to it, causing a silent ODR violation where b.o passes a smaller struct into code expecting FOO_EXTRA."
            />
          ),
          notes: (
            <div>
              <p>
                Option <strong>(b)</strong> captures the real danger of COMDAT deduplication: ELF
                linkers match section groups by mangled symbol signature alone, so incompatible
                preprocessor flags across translation units produce zero link errors yet trigger
                undefined behavior at runtime. Option (a) confuses executable code in{' '}
                <code>.text</code> with zero-initialized global data in <code>.bss</code>; option
                (c) misstates what <code>.rela.text</code> addends do (they compute numeric patch
                offsets, never namespaces); and option (d) is false because standard COMDAT does not
                compare debug ASTs byte-for-byte. Next, Section 8.1.2 moves from static{' '}
                <code>.o</code> linking to runtime dynamic linking (PIC, GOT, PLT, and{' '}
                <code>-fno-plt</code>) plus modern parallel linkers (<code>lld</code> and{' '}
                <code>mold</code>).
              </p>
            </div>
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
        'Step through Position-Independent Code (PIC), GOT indirection, and PLT lazy binding; weigh -fno-plt + Full RELRO security against startup cost; and analyze --gc-sections and parallel linker internals in lld and mold.',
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
            'Keeping .text pages shared and read-only across ASLR processes by funneling external calls and data through .got and .plt',
          tag: 'Mechanism · Dynamic Linking',
          fragments: 2,
          takeaway:
            'PIC uses RIP-relative offsets to a per-process writable .got so .text remains pure read-only; lazy PLT binding resolves external function addresses on first call via _dl_runtime_resolve.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                  gap: '0.55rem',
                }}
              >
                <div className="panel-box" style={{ padding: '0.55rem 0.7rem', minWidth: 0 }}>
                  <div className="panel-box-title">PIC &amp; ASLR</div>
                  <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                    <strong>ASLR</strong> (Address Space Layout Randomization) loads each binary and
                    shared library (<code>libc.so</code>) at a random base address per run for
                    security. <strong>PIC</strong> (Position-Independent Code) runs cleanly at{' '}
                    <em>any</em> base address using relative offsets instead of hard-coded pointers.
                  </p>
                </div>
                <div className="panel-box" style={{ padding: '0.55rem 0.7rem', minWidth: 0 }}>
                  <div className="panel-box-title">GOT (Global Offset Table)</div>
                  <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                    A small per-process data table (<code>.got</code> / <code>.got.plt</code>)
                    holding resolved runtime addresses of external globals and functions. Its
                    distance from <code>.text</code> is fixed at link time, even after ASLR shifts
                    the image.
                  </p>
                </div>
                <div className="panel-box" style={{ padding: '0.55rem 0.7rem', minWidth: 0 }}>
                  <div className="panel-box-title">PLT &amp; Lazy Binding</div>
                  <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                    The <strong>PLT</strong> (Procedure Linkage Table) is a tiny array of
                    trampoline stubs in <code>.text</code>. With <strong>lazy binding</strong>, the
                    dynamic linker (<code>ld.so</code>) waits to look up a function until the very
                    first time your program actually calls it.
                  </p>
                </div>
              </div>
              <SequenceDiagram
                title="First Call vs. Second Call Through .plt and .got.plt"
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
                    detail: 'Initially GOT[3] points to the instruction immediately after jmp inside the PLT stub!',
                    cost: '1st call only',
                  },
                  {
                    from: 'plt',
                    to: 'ldso',
                    label: 'push $reloc_idx; jmp PLT[0]',
                    detail: 'PLT[0] passes link_map + reloc index into dynamic linker _dl_runtime_resolve.',
                    cost: '~1,000 cyc',
                  },
                  {
                    from: 'ldso',
                    to: 'got',
                    label: 'Write real libc address into GOT[3]',
                    detail: 'Dynamic linker resolves printf in libc.so symbol hash table and patches GOT[3], then tail-jumps to libc printf.',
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
                        note: 'Reads the runtime pointer from .got without modifying any byte in .text (enables read-only page sharing!).',
                      },
                    ]}
                  />
                </div>
                <div style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  <Fragment index={1} focusMode="highlight">
                    <div className="panel-box">
                      <div className="panel-box-title">1. Why Text Relocations Are Banned</div>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        Patching <code>.text</code> directly at load time forces the OS to duplicate
                        every modified code page per process (copy-on-write) and briefly mark code
                        writable—breaking <strong>W^X</strong> (a page must be Writable or
                        eXecutable, never both). PIC keeps <code>.text</code> immutable so 1,000
                        processes share one physical RAM copy of <code>libc.so</code>.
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
                        indirect <code>jmp *GOT(%rip)</code>—consuming extra instruction cache
                        (I-cache) and Branch Target Buffer (BTB, the CPU&apos;s jump-destination
                        predictor) entries!
                      </p>
                    </div>
                  </Fragment>
                </div>
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                Static linking works when every function is baked into one executable file. Dynamic
                linking solves a harder problem: how can 1,000 running processes share a single copy
                of <code>libc.so</code> in physical RAM when <strong>ASLR</strong> randomly shifts
                where each program and library loads on every launch? The key insight is shown in
                the derivation at the bottom left: even though ASLR adds an unknown random base
                offset to the whole file, the distance <em>between</em> a library&apos;s{' '}
                <code>.text</code> instructions and its own <code>.got</code> data table never
                changes. So <strong>PIC</strong> never hard-codes an address; it uses a RIP-relative
                offset to read the real runtime pointer out of a per-process writable slot in{' '}
                <code>.got</code>.
              </p>
              <p>
                Now trace the five-step sequence diagram for calling <code>printf</code> with{' '}
                <strong>lazy binding</strong>. On Call #1, your code calls the tiny trampoline{' '}
                <code>printf@PLT</code>, which executes an indirect jump through{' '}
                <code>.got.plt[3]</code>. Cleverly, before resolution, that GOT slot points right
                back to the next instruction inside the same PLT stub! The stub pushes the symbol&apos;s
                relocation index and jumps to <code>PLT[0]</code>, which invokes the dynamic linker
                helper <code>_dl_runtime_resolve</code>. It searches <code>libc.so</code>&apos;s
                symbol table (costing ~1,000 CPU cycles once), overwrites <code>.got.plt[3]</code>{' '}
                with the real address of <code>printf</code>, and tail-jumps straight to it. On Call
                #2 and every call afterward, <code>jmp *GOT[3]</code> goes straight to{' '}
                <code>libc::printf</code>—never touching <code>ld.so</code> again. One subtle Linux
                ELF quirk to remember: by default, even internal calls inside a shared library{' '}
                <code>libfoo.so</code> to its own exported functions route through the PLT so{' '}
                <code>LD_PRELOAD</code> can interpose them—unless you compile with{' '}
                <code>-fvisibility=hidden</code> or link with <code>-Bsymbolic</code>.
              </p>
            </div>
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
          title: 'Dead-Section GC (--gc-sections) & lld / mold Parallel Linking',
          subtitle:
            'Reclaiming dead template bloat via per-function ELF sections and scaling linking to 32+ CPU cores',
          tag: 'Mechanism · Parallel Linkers',
          fragments: 2,
          takeaway:
            '-ffunction-sections -fdata-sections splits code/data into atomic sections so --gc-sections can mark-sweep from _start; lld and mold parallelize parsing, symbol tables, and relocation patching.',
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
                    label: 'LLVM lld (-fuse-ld=lld)',
                    sublabel: 'Parallel section GC, ICF, and multi-threaded output emission',
                    value: 3.1,
                    displayValue: '~3.1 s (7.3x)',
                    tone: 'accent',
                  },
                  {
                    label: 'mold (-fuse-ld=mold)',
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
                    <div className="panel-box-title">1. --gc-sections &amp; --icf=safe</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>--gc-sections</strong> (linker garbage collection) runs a mark-sweep
                      reachability walk from program entry <code>_start</code> and drops unreachable
                      ELF sections. It needs <code>-ffunction-sections</code> and{' '}
                      <code>-fdata-sections</code> so each function gets its own section (otherwise
                      live <code>main</code> pins dead helpers in the same <code>.text</code>!).{' '}
                      <strong>--icf=safe</strong> (Identical Code Folding) merges byte-identical
                      functions whose addresses are never compared.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why lld and mold Crush ld.bfd
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Traditional GNU <code>ld.bfd</code> is mostly single-threaded and built on
                      linked-list abstractions. <strong>lld</strong> (LLVM&apos;s drop-in linker)
                      uses flat arrays of input sections and parallelizes relocation writes, string
                      merging, and ICF. <strong>mold</strong> goes further: a lock-free concurrent
                      hash table resolves symbols across all CPU cores simultaneously, writes the
                      output file in parallel, and computes build-ids via map-reduce!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                Real-world C++ and Rust binaries suffer from massive code bloat: headers instantiate
                dozens of helper methods you never call, and static archives pull in whole object
                files just to resolve one function. The linker flag <code>--gc-sections</code>{' '}
                solves this using classic mark-sweep garbage collection—starting from root sections
                like <code>_start</code>, <code>.init_array</code>, and exported symbols, it follows
                every relocation edge and deletes everything unreachable. Here is the crucial
                gotcha: the unit of linker GC is an <strong>ELF section</strong>, not an individual
                function. If you omit <code>-ffunction-sections -fdata-sections</code>, all functions
                in <code>util.o</code> share one monolithic <code>.text</code> section, so calling
                one live function keeps every dead neighbor alive in the final binary.
              </p>
              <p>
                After dead-section GC, modern linkers also run <strong>ICF</strong> (Identical Code
                Folding), merging functions that compile to identical machine bytes—for instance,{' '}
                <code>vector&lt;int*&gt;::push_back</code> and{' '}
                <code>vector&lt;void*&gt;::push_back</code>. Prefer <code>--icf=safe</code> over{' '}
                <code>--icf=all</code>: if program logic compares two function pointers (
                <code>fnA != fnB</code>), <code>--icf=all</code> can violate pointer identity,
                whereas <code>--icf=safe</code> reads compiler-emitted <code>.llvm_addrsig</code>{' '}
                metadata to fold only functions whose address is never taken. Finally, look at the
                bar chart comparing link times on a 2 GiB C++ debug binary: replacing serial{' '}
                <code>ld.bfd</code> (~22.5 s) with <code>lld</code> (~3.1 s) or{' '}
                <code>mold</code> (~0.9 s) is often the single highest-leverage developer-velocity
                upgrade you can make—simply by passing <code>-fuse-ld=lld</code> or{' '}
                <code>-fuse-ld=mold</code>.
              </p>
            </div>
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
          title: 'Deep Trade-Off: -fno-plt + Full RELRO vs. Lazy PLT Binding',
          subtitle:
            'Closing the writable .got.plt hijack surface while cutting an indirect branch hop on every external call',
          tag: 'Mechanism · Security & Latency',
          fragments: 2,
          takeaway:
            'Lazy PLT leaves .got.plt writable for the lifetime of the process; -fno-plt + Full RELRO (-Wl,-z,relro,-z,now) resolves GOT slots at startup, marks GOT read-only, and calls *GOT(%rip) in 1 hop.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. Lazy PLT Binding (Default Legacy ELF)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      • <strong>Pro:</strong> Faster startup when a huge desktop app loads 10,000+
                      shared symbols but invokes only a few hundred during short runs.<br />
                      • <strong>Con #1 (Latency):</strong> Every external call takes 2 hops (
                      <code>call PLT → jmp *GOT</code>) and wastes BTB/I-cache slots.<br />
                      • <strong>Con #2 (Security):</strong> <code>.got.plt</code> must stay{' '}
                      <strong>writable</strong> forever so <code>ld.so</code> can patch it—a classic
                      arbitrary-write exploit target!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. -fno-plt + Full RELRO (-Wl,-z,relro,-z,now)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      • <strong>-fno-plt (1-Hop Call):</strong> Emits{' '}
                      <code>call *printf@GOTPCREL(%rip)</code> directly—deleting the{' '}
                      <code>.plt</code> trampoline!<br />
                      • <strong>Full RELRO (Relocation Read-Only):</strong> Dynamic flag{' '}
                      <code>-z,now</code> (<code>DT_BIND_NOW</code>) resolves all GOT pointers
                      before <code>main()</code>; <code>-z,relro</code> then calls{' '}
                      <code>mprotect(..., PROT_READ)</code> to lock the GOT read-only.<br />
                      • <strong>Trade-off:</strong> Slightly slower process startup on binaries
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
            <div>
              <p>
                Lazy PLT binding was invented in the 1990s when disks were slow and memory was tiny,
                so skipping unused symbol lookups at startup noticeably improved launch times. On
                modern servers and hardened clients, however, lazy binding leaves an ugly double
                penalty. First, from a security standpoint, because <code>_dl_runtime_resolve</code>{' '}
                must patch <code>.got.plt</code> at some unknown future time, the OS has to keep
                that memory page <strong>writable</strong> for the entire lifetime of the process.
                If an attacker gains an arbitrary memory-write bug, overwriting{' '}
                <code>free@GOT</code> lets them hijack the very next call to <code>free()</code>.
              </p>
              <p>
                Second, even after resolution finishes, every external call still executes two
                jumps: a direct call into the <code>.plt</code> stub followed by an indirect jump
                through <code>.got.plt</code>. Pairing two flags fixes both issues at once:{' '}
                <strong>Full RELRO</strong> (<code>-Wl,-z,relro,-z,now</code>) tells{' '}
                <code>ld.so</code> to resolve every external pointer eagerly before{' '}
                <code>main()</code> starts and then call <code>mprotect(..., PROT_READ)</code> to
                freeze the GOT permanently read-only (note that <strong>Partial RELRO</strong>,
                passing <code>-z,relro</code> without <code>-z,now</code>, protects{' '}
                <code>.init_array</code> and <code>.got</code> but still leaves{' '}
                <code>.got.plt</code> writable!). Meanwhile, <strong>-fno-plt</strong> tells the
                compiler to emit a single memory-indirect <code>call *printf@GOTPCREL(%rip)</code>,
                deleting the PLT stub entirely and saving both instruction cache and BTB entries.
                The only trade-off is a few extra milliseconds at startup on massive plugin-heavy
                apps—usually negligible for long-running services.
              </p>
            </div>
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
            'Lazy PLT binding requires .got.plt to remain writable for _dl_runtime_resolve, whereas -fno-plt with -Wl,-z,relro,-z,now emits single-hop call *GOT(%rip) and locks GOT read-only.',
          visual: (
            <CheckQuestion
              scenario="A security audit flags a C++ daemon because an attacker with a heap write primitive can overwrite free@GOT inside .got.plt to hijack control flow, and perf shows extra BTB misses in .plt trampolines."
              prompt="Which compiler + linker flag combination eliminates both the writable .got.plt hijack surface and the extra .plt jump hop?"
              options={[
                {
                  id: 'a',
                  label: 'Compile with -fno-PIC and link with -Wl,--gc-sections',
                  detail: 'Disabling PIC lets .text stay writable across all processes.',
                },
                {
                  id: 'b',
                  label: 'Use -Wl,-z,relro alone (Partial RELRO) while keeping lazy PLT enabled',
                  detail: 'Partial RELRO automatically marks .got.plt read-only after first call.',
                },
                {
                  id: 'c',
                  label: 'Compile with -fno-plt and link with -Wl,-z,relro,-z,now (Full RELRO)',
                  detail: 'call *sym@GOTPCREL(%rip) removes the PLT hop, and BIND_NOW + RELRO locks GOT read-only before main().',
                },
                {
                  id: 'd',
                  label: 'Switch from ld.bfd to mold without changing relocation flags',
                  detail: 'mold eliminates GOT and PLT tables automatically for all shared libraries.',
                },
              ]}
              correctId="c"
              explanation="Compiling with -fno-plt emits call *sym@GOTPCREL(%rip) directly through the GOT instead of hopping via .plt. Linking with -Wl,-z,relro,-z,now instructs ld.so to resolve all external symbols eagerly at startup (BIND_NOW) and mprotect the entire GOT read-only (RELRO) before user code runs."
            />
          ),
          notes: (
            <div>
              <p>
                Option <strong>(c)</strong> solves both problems directly: <code>-fno-plt</code>{' '}
                eliminates the extra trampoline hop and BTB entry by calling through the GOT in one
                instruction, and <code>-Wl,-z,relro,-z,now</code> forces eager symbol binding plus
                read-only protection on the entire GOT before <code>main()</code> executes. Option
                (b) is the classic trap—Partial RELRO deliberately leaves <code>.got.plt</code>{' '}
                writable so lazy binding keeps working. Option (a) breaks shared-library ASLR and
                violates W^X, while option (d) only speeds up linking without changing runtime
                relocation security. Topic 8.2 now turns to runtime metadata emitted alongside
                machine code: zero-cost exceptions, stackless coroutines, and 2024–2026 fast stack
                unwinding.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
