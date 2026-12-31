import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MetricChart,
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
        'See every artifact created between typing `cc` or `cargo build` and obtaining an executable ELF binary—and why lld and mold replace GNU ld.bfd in large builds.',
      terms: ['cpp', 'MIR', 'LLVM IR', 'ET_REL', 'Elf64_Rela', 'ld.bfd', 'lld', 'mold', 'ThinLTO'],
      slides: [
        {
          id: 'driver-pipeline-stages',
          title: 'Inside the Compiler Driver: From Source Text to Machine Relocations',
          subtitle: '`gcc` and `rustc` are orchestrator drivers that invoke preprocessing/MIR lowering, LLVM optimization, assembly, and external linkers.',
          tag: 'Toolchain Pipeline',
          fragments: 1,
          takeaway: 'The compiler translates each translation unit (or Rust CGU) independently into ET_REL .o files containing unresolved Elf64_Rela slots; the linker resolves and patches them globally.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <CompilerLinkerPipelineSvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--teal)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      C Pipeline (`cc -v` / `-save-temps`) vs. Rust (`rustc`)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <li><strong>C:</strong> <code>cpp</code> expands <code>#include</code>/macros (<code>.i</code>) → frontend parses AST → backend (LLVM/GCC RTL) emits assembly (<code>.s</code>) → assembler writes relocatable ELF <code>.o</code>.</li>
                      <li><strong>Rust:</strong> Parses entire crate → HIR → <strong>MIR</strong> (borrow checker &amp; drop elaboration) → splits into parallel <em>Codegen Units</em> (CGUs) → LLVM IR → <code>.o</code> files bundled into <code>.rlib</code> or linked via <code>ld</code>/<code>lld</code>.</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Modern Linker Evolution: `ld.bfd` → `lld` → `mold`
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <li><strong>GNU <code>ld.bfd</code>:</strong> Mostly single-threaded; linking a 2 GiB C++/Rust debug binary (Chromium/LLVM) takes 20–60 seconds.</li>
                      <li><strong>LLVM <code>lld</code> &amp; <code>mold</code>:</strong> Lock-free concurrent string/symbol tables, parallel relocation patching, and zero-copy output buffers cut link times to ~1–3 seconds (note: Rust uses <code>rust-lld</code> by default on some targets and is rolling out <code>-Zthreads</code>/<code>lld</code>).</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Pass <code>-v</code> to <code>clang</code> or <code>gcc</code> (or <code>RUSTC_LOG=rustc_codegen_ssa::back::link</code>)
                to print the exact sub-commands invoked. You will see that the compiler itself NEVER produces the final
                executable—it always spawns the system linker (<code>/usr/bin/ld</code>, <code>ld.lld</code>, or{' '}
                <code>mold</code>) passing <code>crt1.o</code>, <code>crti.o</code>, your <code>.o</code> files, and{' '}
                <code>-lc</code>.
              </p>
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
            </>
          ),
        },
        {
          id: 'relocation-records-math',
          title: 'Inside Object Files (.o): Elf64_Rela Relocations & Patching Math',
          subtitle: 'How `call helper` in app.o encodes a 0x00000000 placeholder until the linker computes the exact PC-relative offset.',
          tag: 'Relocation Math',
          takeaway: 'Every unresolved call or global access in .o emits an Elf64_Rela { r_offset, r_info(sym, type), r_addend } record that the linker patches in place.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Derivation
                title="x86-64 ELF Relocation Equations (S = Symbol Addr, A = Addend, P = Patch Site)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Relative Call Instruction (`R_X86_64_PLT32`)',
                    tex: '\\text{patch}_{32}(P) = (S + A - P) \\quad \\text{(e.g. } A = -4 \\text{ for 4-byte disp after opcode } \\texttt{e8}\\text{)}',
                    note: 'The CPU computes RIP_next + disp32, where RIP_next = P + 4. Setting addend A = -4 yields S - (P + 4), the exact signed 32-bit jump delta!',
                  },
                  {
                    label: 'RIP-Relative Global / GOT Load (`R_X86_64_GOTPCREL`)',
                    tex: '\\text{patch}_{32}(P) = (G + \\text{GOT} + A - P)',
                    note: 'Used by -fPIC code to address a global variable via its GOT slot without patching read-only .text at runtime!',
                  },
                ]}
              />
              <CodeWalkthrough
                title="Inspecting Unresolved Relocations in app.o (readelf -r)"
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
                      'Opcode `e8` is near-relative `call`. At byte offset 5 (the 4-byte displacement), the assembler emits `00 00 00 00` because `helper` is in another `.o` or `.so`.',
                  },
                  {
                    title: 'Relocation entry pointing to offset 5',
                    lines: [5],
                    tag: 'Elf64_Rela',
                    explanation:
                      'The linker reads `.rela.text`: patch 32 bits at r_offset=5 using symbol `helper` and addend `-4` (`helper - (P + 4)`).',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <p>
              Notice why <code>R_X86_64_PLT32</code> is emitted even for static calls in modern GCC/Clang: if{' '}
              <code>helper</code> ends up in the same binary, the linker resolves it directly to <code>helper</code>; if{' '}
              <code>helper</code> lives in a shared library, the linker redirects the call to <code>helper@PLT</code>{' '}
              without needing to recompile <code>app.o</code>!
            </p>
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
      terms: ['SHT_PROGBITS', 'SHT_NOBITS', 'SHT_SYMTAB', 'SHT_DYNSYM', 'SHT_RELA', 'PT_LOAD', 'PT_DYNAMIC', 'PT_GNU_RELRO', 'PT_GNU_STACK'],
      slides: [
        {
          id: 'elf64-sections-vs-segments-dual-view',
          title: 'One File, Two Tables: Section Headers vs. Program Headers',
          subtitle: 'You can strip every section header from a Linux binary and it still runs—because execve() reads only Program Headers.',
          tag: 'ELF64 Architecture',
          fragments: 1,
          takeaway: 'Sections (SHT_*) group bytes by linking semantics (.text, .bss, .symtab); Segments (PT_*) group page-aligned spans by MMU runtime permissions (R-X, RW-, RELRO).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <ElfTwoViewsSvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Key ELF Section Types (`SHT_*` via `readelf -S`)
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
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Key ELF Segments (`PT_*` via `readelf -l`)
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
                Notice how <code>p_filesz</code> vs <code>p_memsz</code> inside the writable <code>PT_LOAD</code> segment
                implements <code>.bss</code>: the kernel maps <code>p_filesz</code> bytes from disk (<code>.data</code>),
                and any remaining pages up to <code>p_memsz</code> are backed by anonymous zeroed memory!
              </p>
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
          subtitle: 'Verify what happens when production CI runs `strip --strip-all` on a dynamically linked Rust/C binary.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A release build pipeline runs `strip --strip-all ./service` before building a container image. `./service` dynamically links `libc.so.6` and `libssl.so.3`."
              prompt="Which statement accurately describes `./service` after `strip --strip-all`?"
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
