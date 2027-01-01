import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MetricChart,
  StateTrace,
} from '@/primitives';

function CompilerLinkerPipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="C and Rust compilation driver pipeline through preprocessor or MIR, LLVM IR optimization, relocatable ELF objects with Elf64_Rela, and modern parallel linkers ld, lld, and mold"
    >
      <defs>
        <marker id="pipeArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {[
        {
          x: 10,
          w: 175,
          title: '1. Frontend & IR',
          cPath: 'C: cpp (-E) → Clang AST',
          rPath: 'Rust: AST → HIR → MIR',
          sub: 'Macros, types, borrowck',
          tone: 'teal',
        },
        {
          x: 215,
          w: 185,
          title: '2. Optimizer + Codegen',
          cPath: 'LLVM IR (-O2 / LTO)',
          rPath: 'Codegen Units (CGUs)',
          sub: 'InstCombine, vectorize, regalloc',
          tone: 'purple',
        },
        {
          x: 430,
          w: 185,
          title: '3. Relocatable .o',
          cPath: 'ET_REL (Section view)',
          rPath: 'Elf64_Rela placeholders',
          sub: 'R_X86_64_PLT32 / GOTPCREL',
          tone: 'warn',
        },
        {
          x: 645,
          w: 165,
          title: '4. Linker → ELF',
          cPath: 'ld.bfd / lld / mold',
          rPath: 'ET_EXEC or ET_DYN',
          sub: 'Merges sections → PT_LOAD',
          tone: 'ok',
        },
      ].map((s, idx) => {
        const bg = `var(--${s.tone}-soft)`;
        const bd = `var(--${s.tone})`;
        return (
          <g key={s.title}>
            <rect x={s.x} y="14" width={s.w} height="168" rx="9" fill="var(--bg-subtle)" stroke={bd} strokeWidth="1.6" />
            <rect x={s.x + 10} y="24" width={s.w - 20} height="28" rx="5" fill={bg} stroke={bd} />
            <text x={s.x + s.w / 2} y="42" textAnchor="middle" fontSize="9.8" fontWeight="700" fill={bd}>
              {s.title}
            </text>
            <text x={s.x + s.w / 2} y="76" textAnchor="middle" fontSize="8.8" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--text)">
              {s.cPath}
            </text>
            <text x={s.x + s.w / 2} y="102" textAnchor="middle" fontSize="8.8" fontWeight="650" fontFamily="var(--font-mono)" fill={bd}>
              {s.rPath}
            </text>
            <line x1={s.x + 14} y1="118" x2={s.x + s.w - 14} y2="118" stroke="var(--border)" />
            <text x={s.x + s.w / 2} y="144" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
              {s.sub}
            </text>
            {idx < 3 && (
              <line
                x1={s.x + s.w}
                y1="98"
                x2={s.x + s.w + 28}
                y2="98"
                stroke="var(--accent)"
                strokeWidth="2"
                markerEnd="url(#pipeArr)"
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}

function ElfTwoViewsSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="ELF64 dual view: Linker view with Section Header Table (SHT_PROGBITS, SHT_NOBITS, SHT_SYMTAB, SHT_RELA) vs Kernel Loader view with Program Header Table (PT_INTERP, PT_LOAD, PT_DYNAMIC, PT_GNU_RELRO)"
    >
      {/* Left: Linker View (Sections) */}
      <rect x="14" y="12" width="380" height="196" rx="10" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.6" />
      <text x="204" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        Linker View — Section Headers (e_shoff · readelf -S)
      </text>
      {[
        { y: 46, h: 24, name: '.text / .plt (SHT_PROGBITS, AX)', fill: 'var(--accent-soft)', stroke: 'var(--accent)' },
        { y: 74, h: 24, name: '.rodata / .dynsym (SHT_PROGBITS/DYNSYM, A)', fill: 'var(--teal-soft)', stroke: 'var(--teal)' },
        { y: 102, h: 26, name: '.dynamic / .got / .init_array (WA, RELRO)', fill: 'var(--purple-soft)', stroke: 'var(--purple)' },
        { y: 132, h: 24, name: '.data (WA) + .bss (SHT_NOBITS, 0B on disk)', fill: 'var(--ok-soft)', stroke: 'var(--ok)' },
        { y: 160, h: 34, name: '.symtab / .strtab / .rela.* / .debug_* (NOT MAPPED)', fill: 'var(--warn-soft)', stroke: 'var(--warn)' },
      ].map((r) => (
        <g key={r.name}>
          <rect x="28" y={r.y} width="352" height={r.h} rx="5" fill={r.fill} stroke={r.stroke} />
          <text x="204" y={r.y + r.h / 2 + 4} textAnchor="middle" fontSize="8.8" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--text)">
            {r.name}
          </text>
        </g>
      ))}

      {/* Right: Loader View (Segments) */}
      <rect x="426" y="12" width="380" height="196" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="616" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        Kernel / Loader View — Program Headers (e_phoff · readelf -l)
      </text>
      {[
        { y: 46, h: 48, name: 'PT_LOAD #1 [PF_R | PF_X] — Shared Code + RO Data', fill: 'var(--accent-soft)', stroke: 'var(--accent)' },
        { y: 100, h: 28, name: 'PT_GNU_RELRO + PT_DYNAMIC → RW- init then mprotect(R--)', fill: 'var(--purple-soft)', stroke: 'var(--purple)' },
        { y: 132, h: 28, name: 'PT_LOAD #2 [PF_R | PF_W] — Private COW Data + .bss', fill: 'var(--ok-soft)', stroke: 'var(--ok)' },
        { y: 164, h: 30, name: 'PT_INTERP (ld.so) + PT_GNU_STACK (RW, NX)', fill: 'var(--teal-soft)', stroke: 'var(--teal)' },
      ].map((r) => (
        <g key={r.name}>
          <rect x="440" y={r.y} width="352" height={r.h} rx="5" fill={r.fill} stroke={r.stroke} />
          <text x="616" y={r.y + r.h / 2 + 4} textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {r.name}
          </text>
        </g>
      ))}
    </svg>
  );
}

export const toolchainPipelineAndElfTopic: Topic = {
  id: 'toolchain-pipeline-and-elf',
  number: '2.1',
  title: 'Compilation Toolchains, Relocations & ELF64 Dual Views',
  summary:
    'Trace C/Rust compilation from preprocessor/MIR through LLVM IR and Elf64_Rela relocations into ld/lld/mold, and separate ELF Section Headers (linker view) from Program Header Segments (kernel loader view).',
  status: 'ready',
  sections: [
    {
      id: 'c-rust-compiler-linker-pipeline',
      number: '2.1.1',
      title: 'C & Rust Driver Pipeline: Frontend, LLVM IR, .o Relocations & Linkers',
      depth: 'concept',
      summary:
        'See every artifact created between typing cc or cargo build and obtaining an executable ELF binary—and why lld and mold replace GNU ld.bfd in large builds.',
      terms: ['cpp', 'MIR', 'LLVM IR', 'ET_REL', 'Elf64_Rela', 'ld.bfd', 'lld', 'mold', 'ThinLTO'],
      slides: [
        {
          id: 'pipeline-vocabulary-primer',
          title: 'Why Your CPU Cannot Run .c or .rs Files Directly',
          subtitle: 'Every cc or cargo build invocation runs 4 distinct phases so separate source files can compile independently before a linker stitches their addresses together.',
          tag: 'Motivation & Primer',
          takeaway: 'Because each translation unit compiles in isolation without knowing where other files or shared libraries will live in memory, the compiler emits relocatable .o objects with Elf64_Rela placeholders for the linker to patch.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box" style={{ borderLeft: '3px solid var(--accent)' }}>
                <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                  The Core Problem: Why 4 Phases Instead of One Jump from Source to CPU?
                </div>
                <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  A CPU only executes flat machine-code bytes and fixed numeric addresses. Yet real programs split across
                  dozens of <code>.c</code>/<code>.rs</code> files and external libraries like <code>libc.so</code>. When
                  compiling <code>main.c</code> alone, the compiler does not know the final address of <code>helper()</code>{' '}
                  in <code>util.c</code>—so compilation splits into independent per-unit machine code generation followed by
                  whole-program linking.
                </p>
              </div>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--teal)', height: '100%' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--teal)' }}>
                    Frontend &amp; Optimization Vocabulary
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    <li><strong>Translation Unit &amp; Preprocessor (<code>cpp</code>):</strong> One <code>.c</code> file after <code>cpp</code> expands all <code>#include</code> headers and <code>#define</code> macros into a self-contained <code>.i</code> file.</li>
                    <li><strong>AST / HIR / MIR:</strong> C parses syntax into an Abstract Syntax Tree (AST). Rust lowers AST to High-level IR (HIR) and then <strong>MIR</strong> (Mid-level IR), where the borrow checker proves memory safety.</li>
                    <li><strong>LLVM IR &amp; ThinLTO:</strong> Target-neutral compiler IR where inlining and vectorization run. <strong>ThinLTO</strong> summarizes each module so cross-file inlining runs in parallel across CPU cores.</li>
                  </ul>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--warn)' }}>
                    Object File &amp; Linker Vocabulary
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    <li><strong>Relocatable Object (<code>.o</code> / <code>ET_REL</code>):</strong> Compiled machine code for one unit whose cross-file call/global addresses are temporarily zeroed out.</li>
                    <li><strong>Relocation Record (<code>Elf64_Rela</code>):</strong> A metadata note inside <code>.rela.text</code> telling the linker which byte offset to patch, which symbol to look up, and what addend to add.</li>
                    <li><strong>Linker (<code>ld.bfd</code>, <code>lld</code>, <code>mold</code>):</strong> Merges all <code>.o</code> files, assigns final addresses, and resolves every <code>Elf64_Rela</code> record into an executable or shared library.</li>
                  </ul>
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Separating per-file compilation (<code>.c</code> → <code>.o</code>) from whole-program linking (<code>.o</code>{' '}
              → ELF executable) is what makes incremental builds fast: if you edit one source file in a 5,000-file project,
              Make/Cargo only recompiles that single translation unit or Rust Codegen Unit into a fresh <code>.o</code>{' '}
              file and then asks the linker (<code>ld.bfd</code>, <code>lld</code>, or <code>mold</code>) to re-stitch the
              final binary.
            </p>
          ),
        },
        {
          id: 'driver-pipeline-stages',
          title: 'Inside the Compiler Driver: From Source Text to Machine Relocations',
          subtitle: 'gcc and rustc are orchestrator drivers that invoke preprocessing/MIR lowering, LLVM optimization, assembly, and external linkers.',
          tag: 'Toolchain Pipeline',
          fragments: 1,
          takeaway: 'The compiler translates each translation unit (or Rust CGU) independently into ET_REL .o files containing unresolved Elf64_Rela slots; the linker resolves and patches them globally.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <CompilerLinkerPipelineSvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--teal)', height: '100%' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--teal)' }}>
                      C Pipeline (<code>cc -v</code> / <code>-save-temps</code>) vs. Rust (<code>rustc</code>)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <li><strong>C:</strong> <code>cpp</code> expands <code>#include</code>/macros (<code>.i</code>) → frontend parses AST → backend (LLVM/GCC RTL) emits assembly (<code>.s</code>) → assembler writes relocatable ELF <code>.o</code>.</li>
                      <li><strong>Rust:</strong> Parses entire crate → HIR → <strong>MIR</strong> (borrow checker &amp; drop elaboration) → splits into parallel <em>Codegen Units</em> (CGUs) → LLVM IR → <code>.o</code> files bundled into <code>.rlib</code> or linked via <code>ld</code>/<code>lld</code>.</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--ok)' }}>
                      Modern Linker Evolution: <code>ld.bfd</code> → <code>lld</code> → <code>mold</code>
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <li><strong>GNU <code>ld.bfd</code>:</strong> Mostly single-threaded; linking a 2 GiB C++/Rust debug binary (Chromium/LLVM) takes 20–60 seconds.</li>
                      <li><strong>LLVM <code>lld</code> &amp; <code>mold</code>:</strong> Lock-free concurrent string/symbol tables, parallel relocation patching, and zero-copy output buffers cut link times to ~1–3 seconds (note: Rust uses <code>rust-lld</code> by default on some targets and is rolling out <code>-Zthreads</code>/<code>lld</code>).</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
              <MetricChart
                title="Representative Large C++/Rust Binary Full Link Time (100+ MiB Debug ELF)"
                defaultScale="log"
                items={[
                  { label: 'mold (Parallel Data-Oriented Linker)', sublabel: 'Concurrent symbol resolution + mmap copy', value: 1.4, displayValue: '~1.4 s', tone: 'ok' },
                  { label: 'LLVM lld (-fuse-ld=lld)', sublabel: 'Multi-threaded ELF linker + ThinLTO', value: 3.2, displayValue: '~3.2 s', tone: 'teal' },
                  { label: 'GNU gold (-fuse-ld=gold)', sublabel: 'Legacy threaded ELF linker', value: 11, displayValue: '~11 s', tone: 'warn' },
                  { label: 'GNU ld.bfd (Default on many distros)', sublabel: 'Single-threaded bottleneck on large C++', value: 34, displayValue: '~34 s', tone: 'danger' },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Walk left-to-right across the 4 boxes in the diagram above to see what happens every time you run{' '}
                <code>cc</code> or <code>cargo build</code>:
              </p>
              <ol>
                <li>
                  <strong>Start at Box 1 (Frontend &amp; IR):</strong> For C, <code>cpp</code> runs first to flatten headers
                  and macros into a translation unit, then Clang builds an AST. For Rust, <code>rustc</code> parses the
                  crate into HIR and lowers it to MIR so the borrow checker can validate lifetimes before any machine code
                  exists.
                </li>
                <li>
                  <strong>Follow the arrow to Box 2 (Optimizer + Codegen):</strong> Both languages feed LLVM IR (or GCC
                  RTL) into the optimizer, which inlines functions, vectorizes loops, and allocates CPU registers—using
                  parallel Codegen Units in Rust or ThinLTO across C/C++ units.
                </li>
                <li>
                  <strong>Move to Box 3 (Relocatable <code>.o</code>):</strong> The assembler writes an{' '}
                  <code>ET_REL</code> object file. Any external function call or global address that cannot be known yet is
                  left as <code>00 00 00 00</code> and recorded in an <code>Elf64_Rela</code> table.
                </li>
                <li>
                  <strong>Finish at Box 4 (Linker → ELF):</strong> Pass <code>-v</code> to <code>gcc</code>/<code>clang</code>{' '}
                  (or <code>RUSTC_LOG=rustc_codegen_ssa::back::link</code>) to watch the driver spawn an external linker (
                  <code>ld.bfd</code>, <code>lld</code>, or <code>mold</code>) with <code>crt1.o</code>, your{' '}
                  <code>.o</code> files, and <code>-lc</code>. Because linking touches every symbol globally, parallelizing
                  symbol tables and relocation writes in <code>lld</code> (~3.2 s) and <code>mold</code> (~1.4 s) avoids
                  the 34-second single-threaded bottleneck of <code>ld.bfd</code>.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'relocation-worked-example',
          title: 'Worked Relocation Example: Patching call helper by Hand',
          subtitle: 'Compute patch32 = S + A - P with concrete addresses to watch 00 00 00 00 become 17 00 00 00.',
          tag: 'Worked Trace',
          takeaway: 'With main at 0x401000, call at 0x401004, patch site P = 0x401005, helper at S = 0x401020, and A = -4, the linker writes S + A - P = 0x17 (23 bytes forward) so RIP_next (0x401009) + 0x17 lands at 0x401020.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box" style={{ borderLeft: '3px solid var(--purple)' }}>
                <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                  Setup: Symbols Assigned by the Linker (Little-Endian x86-64)
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.9rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  <span><code>main</code> = <code>0x401000</code></span>
                  <span><code>call</code> opcode <code>0xe8</code> at <code>0x401004</code></span>
                  <span><strong>P</strong> (patch site, 4B disp) = <code>0x401005</code></span>
                  <span><strong>S</strong> (<code>helper</code> addr) = <code>0x401020</code></span>
                  <span><strong>A</strong> (addend) = <code>-4</code></span>
                </div>
              </div>
              <StateTrace
                title="Step-by-Step Hand Calculation: R_X86_64_PLT32 (patch32 = S + A - P)"
                columns={['Relocation Step', 'Address / Value', 'Machine Bytes & Meaning']}
                steps={[
                  {
                    label: '1. Before Linking (.o)',
                    summary: 'Assembler emits opcode e8 at offset +4 and zeroes the 4-byte displacement at P = +5, attaching Elf64_Rela(helper, PLT32, A=-4).',
                    status: 'normal',
                    state: {
                      'Instruction bytes': 'e8 00 00 00 00',
                      'Patch site P': 'offset +5 (unresolved)',
                      'Relocation record': 'sym=helper, addend A = -4',
                    },
                  },
                  {
                    label: '2. Linker Layout',
                    summary: 'Linker places main at 0x401000 (so call is at 0x401004 and patch site P = 0x401005) and places helper at S = 0x401020.',
                    status: 'normal',
                    state: {
                      'P (patch site)': '0x401005',
                      'S (helper target)': '0x401020',
                      'RIP_next after call': '0x401005 + 4 = 0x401009',
                    },
                  },
                  {
                    label: '3. Compute S + A - P',
                    summary: 'Plug S = 0x401020, A = -4, P = 0x401005 into patch32 = S + A - P.',
                    status: 'ok',
                    state: {
                      'S + A': '0x401020 + (-4) = 0x40101c',
                      'patch32 = (S + A) - P': '0x40101c - 0x401005 = 0x17 (23 bytes)',
                      'Patched bytes (LE)': 'e8 17 00 00 00',
                    },
                  },
                  {
                    label: '4. CPU Runtime Check',
                    summary: 'When the CPU executes e8 17 00 00 00 at 0x401004, RIP already points to the next instruction (0x401009). Adding 0x17 reaches helper!',
                    status: 'ok',
                    state: {
                      'CPU computes': 'RIP_next + disp32',
                      'Hex addition': '0x401009 + 0x00000017 = 0x401020',
                      'Execution lands on': '0x401020 <helper> (EXACT MATCH!)',
                    },
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <p>
              Verify the arithmetic on paper: <code>call</code> at <code>0x401004</code> is 5 bytes long (1-byte opcode{' '}
              <code>e8</code> plus 4-byte displacement at <code>0x401005..0x401008</code>), so the following instruction sits
              at <code>0x401009</code>. Because x86-64 PC-relative jumps measure from <code>RIP_next</code> (<code>0x401009</code>)
              rather than from the patch site <code>P</code> (<code>0x401005</code>), the ELF ABI stores addend{' '}
              <code>A = -4</code> so that <code>S + A - P</code> equals <code>S - (P + 4) = S - RIP_next</code>. Here{' '}
              <code>0x401020 - 4 - 0x401005 = 0x17</code> (23 in decimal), written in little-endian byte order as{' '}
              <code>17 00 00 00</code>.
            </p>
          ),
        },
        {
          id: 'relocation-records-math',
          title: 'Formal Relocation Rules & Inspecting Elf64_Rela with objdump',
          subtitle: 'How call helper in app.o encodes a 0x00000000 placeholder until the linker computes the exact PC-relative offset.',
          tag: 'Relocation Math',
          takeaway: 'Every unresolved call or global access in .o emits an Elf64_Rela { r_offset, r_info(sym, type), r_addend } record that the linker patches in place.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Derivation
                title="x86-64 ELF Relocation Equations (S = Symbol Addr, A = Addend, P = Patch Site, G = GOT Offset, GOT = GOT Base)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Relative Call Instruction (R_X86_64_PLT32)',
                    tex: '\\text{patch}_{32}(P) = (S + A - P) \\quad \\text{(e.g. } A = -4 \\text{ for 4-byte disp after opcode } \\texttt{e8}\\text{)}',
                    note: 'The CPU computes RIP_next + disp32, where RIP_next = P + 4. Setting addend A = -4 yields S - (P + 4), the exact signed 32-bit jump delta!',
                  },
                  {
                    label: 'RIP-Relative Global / GOT Load (R_X86_64_GOTPCREL)',
                    tex: '\\text{patch}_{32}(P) = (G + \\text{GOT} + A - P)',
                    note: 'Used by -fPIC code to address a global variable via its GOT slot (at G + GOT) without patching read-only .text at runtime!',
                  },
                ]}
              />
              <CodeWalkthrough
                title="Inspecting Unresolved Relocations in app.o (readelf -r / objdump -dr)"
                filename="objdump_reloc.bash"
                language="bash"
                code={`cc -O2 -c app.c -o app.o
objdump -dr app.o
# 0000000000000000 <main>:
#    4: e8 00 00 00 00    call   9 <main+0x9>
#       5: R_X86_64_PLT32 helper-0x4`}
                steps={[
                  {
                    title: 'Zeroed immediate in raw .o bytes',
                    lines: [4],
                    tag: 'e8 00 00 00 00',
                    explanation:
                      'Opcode e8 is near-relative call. At byte offset 5 (the 4-byte displacement), the assembler emits 00 00 00 00 because helper is in another .o or .so.',
                  },
                  {
                    title: 'Relocation entry pointing to offset 5',
                    lines: [5],
                    tag: 'Elf64_Rela',
                    explanation:
                      'The linker reads .rela.text: patch 32 bits at r_offset=5 using symbol helper and addend -4 (helper - (P + 4)).',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <code>R_X86_64_PLT32</code> is emitted even for static calls in modern GCC and Clang: if{' '}
                <code>helper</code> ends up in the same binary, the linker resolves <code>S</code> directly to{' '}
                <code>helper</code>; if <code>helper</code> lives in a shared library, the linker redirects <code>S</code>{' '}
                to the local trampoline <code>helper@PLT</code> without needing to recompile <code>app.o</code>!
              </p>
              <Callout kind="research" title="SOTA: ThinLTO & Relaxation Passes">
                With <code>-flto=thin</code>, <code>.o</code> files initially carry LLVM bitcode summaries instead of final
                machine code; the linker runs parallel cross-file inlining before codegen, eliminating entire{' '}
                <code>Elf64_Rela</code> call sites. Linker relaxation can also rewrite indirect GOT loads into direct{' '}
                <code>lea</code> instructions when a symbol is proven local.
              </Callout>
            </>
          ),
        },
      ],
    },
    {
      id: 'elf64-sections-vs-segments',
      number: '2.1.2',
      title: 'ELF64 Sections (SHT_*, Linker View) vs. Segments (PT_*, Loader View)',
      depth: 'internals',
      summary:
        'Master the dual header tables inside every ELF64 binary: why linkers operate on SHT_* sections while the Linux kernel mmap()s only PT_LOAD segments.',
      prerequisites: ['Section 2.1.1 (Pipeline & Relocations)'],
      terms: ['SHT_PROGBITS', 'SHT_NOBITS', 'SHT_SYMTAB', 'SHT_DYNSYM', 'SHT_RELA', 'PT_LOAD', 'PT_DYNAMIC', 'PT_INTERP', 'PT_GNU_RELRO', 'PT_GNU_STACK'],
      slides: [
        {
          id: 'elf64-dual-view-primer',
          title: 'Why Every ELF64 File Carries Two Separate Header Tables',
          subtitle: 'You can strip every section header from a Linux binary and it still runs—because execve() reads only Program Headers.',
          tag: 'ELF64 Primer',
          takeaway: 'Sections (SHT_*) organize bytes by compiler/linker meaning (.text, .bss, .symtab), whereas Segments (PT_*) group page-aligned spans by MMU runtime permissions (R-X, RW-, RELRO).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box" style={{ borderLeft: '3px solid var(--accent)' }}>
                <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                  Motivating Question: Why Not Use Just One Table?
                </div>
                <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  At link time, <code>ld</code> needs 25+ fine-grained sections (<code>.text</code>, <code>.rodata</code>,{' '}
                  <code>.bss</code>, <code>.symtab</code>, <code>.rela.*</code>) to merge objects and resolve relocations.
                  At runtime, the Linux kernel MMU only sets permissions on 4 KiB pages—so <code>execve()</code> ignores
                  section headers completely and maps only 2–4 page-aligned <code>PT_LOAD</code> segments!
                </p>
              </div>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                    Section Headers (<code>SHT_*</code>, Linker View)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    <li><code>SHT_PROGBITS</code>: Program bytes stored directly on disk (<code>.text</code>, <code>.rodata</code>, <code>.data</code>, <code>.plt</code>, <code>.got</code>).</li>
                    <li><code>SHT_NOBITS</code>: Uninitialized/zero globals (<code>.bss</code>)—occupies 0 bytes in the file (<code>sh_size &gt; 0</code>, <code>p_filesz = 0</code>).</li>
                    <li><code>SHT_SYMTAB</code>: Full static/debug symbol table (used by <code>gdb</code>/<code>perf</code>; safe to remove with <code>strip</code>).</li>
                    <li><code>SHT_DYNSYM</code>: Minimal runtime symbol table needed by <code>ld.so</code> (kept inside a mapped segment).</li>
                    <li><code>SHT_RELA</code>: Relocation entries (<code>Elf64_Rela</code>) with explicit addends.</li>
                  </ul>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                    Program Headers / Segments (<code>PT_*</code>, Kernel View)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    <li><code>PT_LOAD</code>: The ONLY segments <code>execve()</code> maps via <code>mmap()</code> with <code>PF_R</code>/<code>PF_W</code>/<code>PF_X</code> page permissions.</li>
                    <li><code>PT_DYNAMIC</code>: Points <code>ld.so</code> to dynamic tags (<code>DT_NEEDED</code>, <code>DT_SYMTAB</code>, <code>DT_RUNPATH</code>).</li>
                    <li><code>PT_INTERP</code>: Path string to the userspace dynamic linker (<code>/lib64/ld-linux-x86-64.so.2</code>).</li>
                    <li><code>PT_GNU_RELRO</code>: Sub-range of writable data locked read-only (<code>PROT_READ</code>) after startup relocations.</li>
                    <li><code>PT_GNU_STACK</code>: Sets stack NX policy (<code>RW</code> = non-executable stack).</li>
                  </ul>
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Think of Sections as the blueprint rooms inside an office building (lobby, server room, wiring closet) used by
              contractors (<code>ld</code> and <code>gdb</code>), while Segments are the security zones used by building
              guards (the Linux kernel MMU: read-execute zone, read-only-after-init zone, read-write private zone). Grouping
              all read-execute sections into one <code>PT_LOAD</code> segment minimizes kernel <code>mmap()</code> calls
              and TLB pressure.
            </p>
          ),
        },
        {
          id: 'elf64-sections-vs-segments-dual-view',
          title: 'One File, Two Tables: Section Headers vs. Program Headers',
          subtitle: 'Walk the Linker View (left) alongside the Kernel Loader View (right) to see how sections pack into segments.',
          tag: 'ELF64 Architecture',
          fragments: 1,
          takeaway: 'Sections (SHT_*) group bytes by linking semantics (.text, .bss, .symtab); Segments (PT_*) group page-aligned spans by MMU runtime permissions (R-X, RW-, RELRO).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <ElfTwoViewsSvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                      Key ELF Section Types (<code>SHT_*</code> via <code>readelf -S</code>)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <li><code>SHT_PROGBITS</code>: Code/data stored literally in the file (<code>.text</code>, <code>.rodata</code>, <code>.data</code>, <code>.plt</code>, <code>.got</code>).</li>
                      <li><code>SHT_NOBITS</code>: <code>.bss</code> zero-initialized space (<code>sh_size &gt; 0</code>, 0 file bytes).</li>
                      <li><code>SHT_SYMTAB</code> vs <code>SHT_DYNSYM</code>: Full static/debug symbol table (strippable) vs runtime dynamic symbol table (required by <code>ld.so</code>).</li>
                      <li><code>SHT_RELA</code> / <code>SHT_DYNAMIC</code>: Relocation entries &amp; dynamic linking metadata.</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                      Key ELF Segments (<code>PT_*</code> via <code>readelf -l</code>)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <li><code>PT_LOAD</code>: The ONLY regions the kernel maps into virtual memory (using <code>p_flags</code> PF_R/W/X and <code>p_align</code> page boundaries).</li>
                      <li><code>PT_DYNAMIC</code>: Points <code>ld.so</code> to <code>DT_NEEDED</code>, <code>DT_STRTAB</code>, <code>DT_SYMTAB</code>, and <code>DT_RUNPATH</code>.</li>
                      <li><code>PT_GNU_RELRO</code>: Sub-range of the RW <code>PT_LOAD</code> segment remapped <code>PROT_READ</code> after relocation.</li>
                      <li><code>PT_GNU_STACK</code>: Controls stack NX bit (if missing or RWE, Linux may mark stack executable!).</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the diagram from top to bottom comparing both halves side by side:
              </p>
              <ol>
                <li>
                  <strong>Left Half (Linker View, <code>readelf -S</code>):</strong> Notice the top four bands (<code>.text/.plt</code>,{' '}
                  <code>.rodata/.dynsym</code>, <code>.dynamic/.got/.init_array</code>, and <code>.data/.bss</code>) are
                  runtime sections marked allocatable (<code>SHF_ALLOC</code>). The bottom orange band (<code>.symtab</code>,{' '}
                  <code>.strtab</code>, <code>.rela.*</code>, <code>.debug_*</code>) is <strong>NOT MAPPED</strong> into RAM.
                </li>
                <li>
                  <strong>Right Half (Kernel Loader View, <code>readelf -l</code>):</strong> The top blue band (<code>PT_LOAD #1 [PF_R | PF_X]</code>)
                  merges <code>.text</code>, <code>.plt</code>, <code>.rodata</code>, and <code>.dynsym</code> into shared
                  read-only/executable pages. Below it, <code>PT_GNU_RELRO</code> wraps <code>.dynamic</code> and{' '}
                  <code>.got</code> so <code>ld.so</code> can write relocations at startup and then call{' '}
                  <code>mprotect(PROT_READ)</code>.
                </li>
                <li>
                  <strong>How <code>.bss</code> works inside <code>PT_LOAD #2</code>:</strong> In the green{' '}
                  <code>PT_LOAD #2 [PF_R | PF_W]</code> band, <code>p_filesz</code> covers <code>.data</code> on disk,
                  while <code>p_memsz &gt; p_filesz</code> tells the kernel to zero-fill the remaining virtual pages for{' '}
                  <code>.bss</code>! Finally, <code>PT_INTERP</code> names <code>ld.so</code> and <code>PT_GNU_STACK</code>{' '}
                  enforces <code>NX</code> on the stack.
                </li>
              </ol>
              <Callout kind="pitfall" title="Executable Stack Hazard from Hand-Written Assembly (.S)">
                If you link a hand-written <code>.s</code> assembly file that lacks{' '}
                <code>.section .note.GNU-stack,&quot;&quot;,@progbits</code>, old GNU <code>ld</code> falls back to
                marking <code>PT_GNU_STACK</code> as <code>RWE</code> (executable stack!) for the entire binary—disabling
                NX stack protection. Modern linkers warn with <code>missing .note.GNU-stack section implies executable stack</code>{' '}
                (always pass <code>-Wl,-z,noexecstack</code>).
              </Callout>
            </>
          ),
        },
        {
          id: 'check-elf-sections-segments',
          title: 'Retrieval Check: ELF Sections vs. Segments & Stripping Binaries',
          subtitle: 'Verify what happens when production CI runs strip --strip-all on a dynamically linked Rust/C binary.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A release build pipeline runs strip --strip-all ./service before building a container image. ./service dynamically links libc.so.6 and libssl.so.3."
              prompt="Which statement accurately describes ./service after strip --strip-all?"
              options={[
                {
                  id: 'a',
                  label: 'It still executes normally: strip removes .symtab/.debug_* (unused at runtime), while .dynsym, .dynstr, .dynamic, and PT_LOAD/PT_INTERP remain intact for ld.so.',
                  detail: 'Kernel execve() reads Program Headers, and ld.so reads .dynsym/.dynamic inside PT_LOAD.',
                },
                {
                  id: 'b',
                  label: 'It fails to start because ld-linux.so requires .symtab to resolve printf and SSL_connect.',
                  detail: 'ld.so reads .dynsym (SHT_DYNSYM), never .symtab.',
                },
                {
                  id: 'c',
                  label: 'It shrinks .bss to zero in RAM because SHT_NOBITS is stripped.',
                  detail: '.bss is tracked by p_memsz > p_filesz in the RW PT_LOAD segment.',
                },
                {
                  id: 'd',
                  label: 'It converts PT_LOAD segments into SHT_PROGBITS sections so the kernel can mmap them.',
                  detail: 'Kernel maps PT_LOAD segments directly and ignores Section Headers.',
                },
              ]}
              correctId="a"
              explanation="strip --strip-all deletes non-allocatable sections like .symtab, .strtab, and DWARF .debug_* sections. The kernel only needs Program Headers (PT_LOAD, PT_INTERP), and ld-linux.so resolves shared library symbols from .dynsym and .dynamic (both marked SHF_ALLOC and inside PT_LOAD). Note that stripping .symtab does degrade local symbolization in gdb/perf unless debuginfo is archived separately."
            />
          ),
          notes: (
            <p>
              In production, best practice is <code>objcopy --only-keep-debug svc svc.debug</code> +{' '}
              <code>strip --strip-debug --strip-unneeded svc</code> +{' '}
              <code>objcopy --add-gnu-debuglink=svc.debug svc</code> (or embedding a unique <code>.note.gnu.build-id</code>{' '}
              for <code>debuginfod</code> symbol servers).
            </p>
          ),
        },
      ],
    },
  ],
};
