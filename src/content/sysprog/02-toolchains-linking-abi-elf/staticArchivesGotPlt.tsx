import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

function RpathVsRunpathSvg() {
  return (
    <svg
      viewBox="0 0 820 176"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Dynamic linker shared library search precedence comparing legacy DT_RPATH against modern DT_RUNPATH and LD_LIBRARY_PATH"
    >
      {/* Row 1: DT_RPATH */}
      <text x="16" y="24" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        1. Legacy DT_RPATH (when DT_RUNPATH is absent — overrides LD_LIBRARY_PATH &amp; propagates transitively!)
      </text>
      {[
        { x: 16, w: 175, label: '1. DT_RPATH ($ORIGIN)', tone: 'warn' },
        { x: 215, w: 185, label: '2. LD_LIBRARY_PATH', tone: 'accent' },
        { x: 424, w: 185, label: '3. /etc/ld.so.cache', tone: 'teal' },
        { x: 633, w: 170, label: '4. /lib64 · /usr/lib64', tone: 'ok' },
      ].map((b, i) => (
        <g key={b.label}>
          <rect x={b.x} y="34" width={b.w} height="38" rx="6" fill={`var(--${b.tone}-soft)`} stroke={`var(--${b.tone})`} strokeWidth="1.5" />
          <text x={b.x + b.w / 2} y="57" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill={`var(--${b.tone})`}>
            {b.label}
          </text>
          {i < 3 && (
            <text x={b.x + b.w + 12} y="57" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-muted)">
              →
            </text>
          )}
        </g>
      ))}

      {/* Row 2: DT_RUNPATH */}
      <text x="16" y="106" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        2. Modern DT_RUNPATH (--enable-new-dtags — LD_LIBRARY_PATH wins, non-transitive!)
      </text>
      {[
        { x: 16, w: 185, label: '1. LD_LIBRARY_PATH', tone: 'accent' },
        { x: 225, w: 175, label: '2. DT_RUNPATH', tone: 'ok' },
        { x: 424, w: 185, label: '3. /etc/ld.so.cache', tone: 'teal' },
        { x: 633, w: 170, label: '4. /lib64 · /usr/lib64', tone: 'purple' },
      ].map((b, i) => (
        <g key={b.label}>
          <rect x={b.x} y="116" width={b.w} height="38" rx="6" fill={`var(--${b.tone}-soft)`} stroke={`var(--${b.tone})`} strokeWidth="1.5" />
          <text x={b.x + b.w / 2} y="139" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill={`var(--${b.tone})`}>
            {b.label}
          </text>
          {i < 3 && (
            <text x={b.x + b.w + 12} y="139" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-muted)">
              →
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}

export const staticArchivesGotPltTopic: Topic = {
  id: 'static-archives-got-plt',
  number: '2.2',
  title: 'Static Archives (.a), -fPIC, GOT/PLT, RPATH & LD_PRELOAD',
  summary:
    'Debug static archive link-order failures and --whole-archive traps, trace -fPIC GOT/PLT lazy vs. BIND_NOW resolution, distinguish DT_RPATH from DT_RUNPATH, and write LD_PRELOAD interposers safely.',
  status: 'ready',
  sections: [
    {
      id: 'static-archives-vs-pic-so',
      number: '2.2.1',
      title: 'Static Archive (.a) Link-Order Traps vs. -fPIC Shared Objects (.so)',
      depth: 'mechanism',
      summary:
        'Why GNU ld’s single-pass archive scanner rejects ld libfoo.a main.o, when --whole-archive is mandatory, and why -fPIC is non-negotiable for shared libraries.',
      prerequisites: ['Topic 2.1 (Toolchain & ELF64)'],
      terms: ['static archive', '.a', 'ar', '--start-group', '--whole-archive', '-fPIC', 'TEXTREL', '.so', '-fPIE'],
      slides: [
        {
          id: 'static-vs-shared-primer',
          title: 'Static Archives (.a) vs. Shared Objects (.so): Core Vocabulary',
          subtitle: 'Understand what ar bundles actually contain, how the linker tracks U vs. D, and why shared libraries cannot hardcode absolute addresses.',
          tag: 'Motivation & Primer',
          takeaway: 'A .a file is an ar bundle of .o objects resolved via the linker’s running sets U and D, while a .so is a linked ET_DYN ELF that relies on -fPIC so .text remains shared under ASLR.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box" style={{ borderLeft: '3px solid var(--accent)' }}>
                <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                  Two Mysteries Every C/Rust Developer Hits Eventually
                </div>
                <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  First: why does <code>cc libmath.a main.o</code> fail with an <code>undefined reference</code> even though
                  the function sits right inside <code>libmath.a</code>? Second: why does forgetting <code>-fPIC</code>{' '}
                  abort with <code>relocation R_X86_64_32S can not be used when making a shared object</code>? Both stem from
                  how static archives and dynamic shared objects resolve addresses.
                </p>
              </div>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--warn)' }}>
                    Static Archive Terms (<code>.a</code> &amp; Linker Sets)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    <li><strong>Static Archive (<code>.a</code> via <code>ar</code>):</strong> Not an ELF binary—just an indexed archive (<code>ar rcs libmath.a a.o b.o</code>) of separate <code>.o</code> files copied selectively into the final binary.</li>
                    <li><strong>Undefined Set (<code>U</code>) vs. Defined Set (<code>D</code>):</strong> Running symbol sets updated left-to-right as the linker reads inputs: <code>U</code> holds symbols needed so far; <code>D</code> holds symbols already defined.</li>
                    <li><strong><code>--start-group</code> &amp; <code>--whole-archive</code>:</strong> Linker flags that either loop over cyclic <code>.a</code> archives or force every <code>.o</code> member in an archive to be kept.</li>
                  </ul>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--ok)' }}>
                    Shared Object Terms (<code>.so</code>, <code>-fPIC</code>, <code>TEXTREL</code>, <code>-fPIE</code>)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    <li><strong>Shared Object (<code>.so</code> / DSO):</strong> A linked <code>ET_DYN</code> ELF loaded at runtime by <code>ld.so</code> whose read-only code pages are shared in RAM across processes.</li>
                    <li><strong>Position-Independent Code (<code>-fPIC</code>):</strong> Machine code using RIP-relative offsets and a Global Offset Table (GOT) so <code>.text</code> works at any ASLR base address without modification.</li>
                    <li><strong><code>TEXTREL</code> &amp; <code>-fPIE</code>:</strong> <code>TEXTREL</code> patches absolute addresses directly inside <code>.text</code> (breaking page sharing and W^X). <code>-fPIE</code> builds ASLR-safe executables while allowing direct RIP-relative access to the executable’s own globals.</li>
                  </ul>
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Keep the fundamental distinction clear: linking against a <code>.a</code> archive happens <em>before</em>{' '}
              execution (copying only needed <code>.o</code> members into your executable, producing a self-contained binary),
              whereas linking against a <code>.so</code> shared object only records a <code>DT_NEEDED</code> dependency so{' '}
              <code>ld-linux.so</code> can map the shared library into memory at process startup.
            </p>
          ),
        },
        {
          id: 'static-archive-resolution-order',
          title: 'The Static Archive (.a) Single-Pass Resolution Trap',
          subtitle: 'An .a file is NOT an ELF—it is an ar bundle of .o members, and traditional linkers pull only members that satisfy already-known undefined symbols.',
          tag: 'Static Linking Trap',
          takeaway: 'List objects before libraries (cc main.o libA.a libB.a), use --start-group ... --end-group for cycles, and --whole-archive to keep unreferenced self-registering constructors.',
          visual: (
            <StateTrace
              title="GNU ld Single-Pass Symbol Table State: cc libmath.a main.o (FAIL) vs cc main.o libmath.a (OK)"
              columns={['Linker Input Step', 'Undefined Set U / Defined Set D', 'Archive Action']}
              steps={[
                {
                  label: 'Bad Order Step 1: libmath.a',
                  summary: 'Linker sees libmath.a first. At this moment, U (undefined symbols) is EMPTY (only _start wants main).',
                  status: 'fault',
                  state: {
                    'Undefined U': '{ main }',
                    'Defined D': '{ }',
                    'Pulled from libmath.a': 'NONE (fast_hash.o skipped!)',
                  },
                },
                {
                  label: 'Bad Order Step 2: main.o',
                  summary: 'Linker reads main.o, defines main, and adds fast_hash to U—too late! ld never backtracks to libmath.a.',
                  status: 'fault',
                  state: {
                    'Undefined U': '{ fast_hash }',
                    'Defined D': '{ main }',
                    'Link Result': 'ERROR: undefined reference to fast_hash!',
                  },
                },
                {
                  label: 'Correct Order Step 1: main.o',
                  summary: 'Put callers first (cc main.o libmath.a). Reading main.o adds fast_hash to U.',
                  status: 'normal',
                  state: {
                    'Undefined U': '{ fast_hash }',
                    'Defined D': '{ main }',
                    'Pulled from libmath.a': 'pending...',
                  },
                },
                {
                  label: 'Correct Order Step 2: libmath.a',
                  summary: 'Linker scans libmath.a index, sees fast_hash matches U, extracts ONLY fast_hash.o (leaving unused .o members out).',
                  status: 'ok',
                  state: {
                    'Undefined U': '{ } (empty!)',
                    'Defined D': '{ main, fast_hash }',
                    'Link Result': 'SUCCESS — minimal static binary',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Step through the trace above to watch how GNU <code>ld.bfd</code> updates <code>U</code> (needed symbols)
                and <code>D</code> (defined symbols) strictly left-to-right. When <code>libmath.a</code> appears first,{' '}
                <code>fast_hash</code> is not yet in <code>U</code>, so <code>fast_hash.o</code> is ignored and never
                revisited. Putting <code>main.o</code> first places <code>fast_hash</code> into <code>U</code> so the
                subsequent scan of <code>libmath.a</code> extracts <code>fast_hash.o</code>. Notice three real-world
                consequences:
              </p>
              <ul>
                <li>
                  <strong>Circular dependencies (<code>libA.a</code> ↔ <code>libB.a</code>):</strong> Wrap them in{' '}
                  <code>-Wl,--start-group libA.a libB.a -Wl,--end-group</code> so the linker loops until no new undefined
                  symbols are pulled (or use LLVM <code>lld</code>, which records archive symbols globally and doesn&apos;t
                  require link-order backtracking for most cases—though CMake/build systems still enforce topological order
                  for <code>ld.bfd</code> portability).
                </li>
                <li>
                  <strong>The <code>--whole-archive</code> trap:</strong> If a C++ static library uses{' '}
                  <code>__attribute__((constructor))</code> or static factory registration (common in protobuf descriptors,
                  gflags, or LLVM passes) with NO direct symbol reference from <code>main.o</code>, the linker skips the
                  <code>.o</code> member entirely! Fix with{' '}
                  <code>-Wl,--whole-archive libplugins.a -Wl,--no-whole-archive</code>.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'pic-shared-libraries-vs-textrel',
          title: 'Why Shared Libraries (.so) Demand -fPIC (Worked ASLR Example)',
          subtitle: 'Absolute addresses inside .text break page sharing, W^X, and ASLR across processes—while RIP-relative GOT offsets stay identical.',
          tag: 'PIC Mechanics',
          fragments: 1,
          takeaway: '-fPIC routes external references through the per-process GOT and uses RIP/PC-relative addressing for internal code/data so .text stays 100% pure read-only across all processes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box" style={{ borderLeft: '3px solid var(--teal)' }}>
                <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--teal)' }}>
                  Worked ASLR Example: Process A (0x7f12_0000_0000) vs. Process B (0x7f88_0000_0000)
                </div>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  Suppose <code>libfoo.so</code> places an instruction at offset <code>+0x1010</code> (7 bytes long, so{' '}
                  <code>RIP_next = +0x1017</code>) and its <code>.got</code> slot at offset <code>+0x4010</code>:
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.55rem', marginTop: '0.35rem' }}>
                    <div style={{ minWidth: 0, padding: '0.4rem 0.55rem', borderRadius: 5, background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
                      <strong>Process A (ASLR base <code>0x7f12_0000_0000</code>):</strong><br />
                      <code>RIP_next</code> = <code>0x7f12_0000_1017</code>, <code>GOT slot</code> = <code>0x7f12_0000_4010</code>.<br />
                      Distance = <code>0x4010 - 0x1017 = +0x2ff9</code> → <code>mov rax, [rip + 0x2ff9]</code>
                    </div>
                    <div style={{ minWidth: 0, padding: '0.4rem 0.55rem', borderRadius: 5, background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
                      <strong>Process B (ASLR base <code>0x7f88_0000_0000</code>):</strong><br />
                      <code>RIP_next</code> = <code>0x7f88_0000_1017</code>, <code>GOT slot</code> = <code>0x7f88_0000_4010</code>.<br />
                      Distance = <code>0x4010 - 0x1017 = +0x2ff9</code> → <strong>IDENTICAL .text bytes!</strong>
                    </div>
                  </div>
                </div>
              </div>
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--danger)' }}>
                      Without -fPIC: Load-Time Text Relocation (<code>TEXTREL</code>)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <li>Compiler emits absolute addresses like <code>mov eax, [0x404020]</code> directly inside <code>.text</code>.</li>
                      <li>Across Process A (<code>0x7f12_0000_0000</code>) and Process B (<code>0x7f88_0000_0000</code>), <code>ld.so</code> would have to make <code>.text</code> writable (<code>mprotect(RWX)</code>!) and patch instructions per process!</li>
                      <li>Destroys RAM sharing (every process gets private COW <code>.text</code>), violates W^X, and is rejected on x86-64 ELF shared objects (<code>relocation R_X86_64_32S can not be used when making a shared object; recompile with -fPIC</code>).</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--ok)' }}>
                      With -fPIC: RIP-Relative + GOT Indirection
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <li>Because the virtual distance between <code>.text</code> and <code>.got</code> within the same DSO is fixed at link time, instructions use <code>mov rax, [rip + got_offset]</code>!</li>
                      <li>Only the tiny per-process <code>.got</code> / <code>.got.plt</code> pages hold different target addresses—leaving 100% of <code>.text</code> shared across every process in the OS!</li>
                      <li><strong><code>-fPIE</code> vs <code>-fPIC</code>:</strong> Executables use <code>-fPIE</code> (allows direct RIP-relative access to own globals assuming no ELF symbol interposition); shared libraries MUST use <code>-fPIC</code>.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Verify the subtraction in the ASLR example: because both <code>.text</code> and <code>.got</code> live inside
              the same <code>libfoo.so</code> mapping and slide together by the same randomized base address (
              <code>0x7f12_0000_0000</code> in Process A or <code>0x7f88_0000_0000</code> in Process B), the base cancels
              out when subtracting <code>GOT_slot - RIP_next = 0x4010 - 0x1017 = 0x2ff9</code>! Only the per-process{' '}
              <code>.got</code> page stores the process-specific pointer. Note an important subtlety in Rust: by default,
              Rust compiles static <code>.rlib</code> crates with relocation-model PIC on Linux so they can link smoothly into
              PIE binaries, <code>cdylib</code> (<code>.so</code>), and proc-macros alike.
            </p>
          ),
        },
        {
          id: 'check-static-archive-and-pic',
          title: 'Retrieval Check: Static Archive Extraction & -fPIC Invariants',
          subtitle: 'Diagnose a silent static-plugin drop and verify why -fPIC keeps shared .text pages unpatched.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A C++ service links a static plugin registry library via cc main.o libplugins.a -o server. Inside libplugins.a, json_codec.o registers itself using __attribute__((constructor)) and is never directly called by name from main.o. At runtime, the JSON codec is missing."
              prompt="Why was json_codec.o omitted from server, and what linker flags fix it cleanly?"
              options={[
                {
                  id: 'a',
                  label: 'json_codec.o must be recompiled with -fPIC because static archives drop non-PIC constructors.',
                  detail: '-fPIC affects shared object relocation mode, not whether ld extracts a .o member from a .a archive.',
                },
                {
                  id: 'b',
                  label: 'Because main.o never puts any symbol from json_codec.o into the Undefined Set U, ld skips that archive member; wrap it in -Wl,--whole-archive libplugins.a -Wl,--no-whole-archive.',
                  detail: 'Remember to close with --no-whole-archive so subsequent archives (like libc.a) are not linked in full.',
                },
                {
                  id: 'c',
                  label: 'Pass -Wl,--start-group libplugins.a -Wl,--end-group so ld scans libplugins.a twice.',
                  detail: '--start-group resolves cyclic dependencies among archives, but still only pulls members that satisfy symbols in U.',
                },
                {
                  id: 'd',
                  label: 'Move libplugins.a before main.o (cc libplugins.a main.o) so constructors run first.',
                  detail: 'Putting libplugins.a before main.o makes U even emptier during the archive scan.',
                },
              ]}
              correctId="b"
              explanation="Traditional static archive resolution only extracts an .o member from a .a archive if that member defines a symbol currently in the linker's Undefined Set U. Self-registering __attribute__((constructor)) or C++ static initializer objects have no incoming symbol references from main.o, so ld skips them. Wrapping the archive in -Wl,--whole-archive ... -Wl,--no-whole-archive forces every .o member in that specific archive to be linked."
            />
          ),
          notes: (
            <p>
              Always remember the pair <code>-Wl,--no-whole-archive</code> immediately after the plugin archive—forgetting
              to turn it off pulls every single <code>.o</code> member of every later static library on the link line into
              your binary!
            </p>
          ),
        },
      ],
    },
    {
      id: 'got-plt-rpath-ld-preload',
      number: '2.2.2',
      title: 'GOT/PLT Lazy vs. BIND_NOW, RPATH vs. RUNPATH & LD_PRELOAD',
      depth: 'internals',
      summary:
        'Trace lazy PLT resolution vs. eager BIND_NOW (-Wl,-z,relro,-z,now), master DT_RPATH vs. DT_RUNPATH precedence, and implement LD_PRELOAD interposition using dlsym(RTLD_NEXT).',
      prerequisites: ['Section 2.2.1 (-fPIC & Shared Objects)'],
      terms: ['GOT', 'PLT', 'BIND_NOW', 'Full RELRO', 'DT_RPATH', 'DT_RUNPATH', '$ORIGIN', 'LD_PRELOAD', 'RTLD_NEXT', 'AT_SECURE'],
      slides: [
        {
          id: 'got-plt-lazy-vs-bind-now',
          title: 'GOT/PLT Resolution: Lazy Binding vs. Eager BIND_NOW (Full RELRO)',
          subtitle: 'Step through how a single indirect table bridges shared .text to randomized shared libraries—and why production servers lock it read-only.',
          tag: 'Dynamic Binding',
          takeaway: 'Lazy PLT defers symbol lookup to first call via _dl_runtime_resolve (keeping .got.plt writable); -Wl,-z,relro,-z,now resolves everything at startup and locks .got/.got.plt read-only.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.55rem' }}>
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                    GOT (Global Offset Table)
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    Per-process writable table (<code>.got</code> / <code>.got.plt</code>) storing resolved runtime addresses of external functions and globals.
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                    PLT (Procedure Linkage Table)
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    Small read-only <code>R-X</code> code trampolines (<code>printf@plt</code>) in <code>.plt</code> that jump through the corresponding <code>.got.plt</code> slot.
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--ok)' }}>
                    <code>BIND_NOW</code> / Full RELRO
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    <code>-Wl,-z,relro,-z,now</code> forces <code>ld.so</code> to resolve all GOT entries before <code>main()</code> and call <code>mprotect(PROT_READ)</code>.
                  </div>
                </div>
              </div>
              <SequenceDiagram
                title="First vs. Second Call to printf() Under Lazy PLT Binding"
                actors={[
                  { id: 'app', label: 'App (.text)', sublabel: 'R-X · Shared' },
                  { id: 'plt', label: '.plt Stub', sublabel: 'R-X · Trampoline' },
                  { id: 'got', label: '.got.plt', sublabel: 'RW- · Per-Proc' },
                  { id: 'ld', label: 'ld-linux.so', sublabel: '_dl_runtime_resolve' },
                ]}
                steps={[
                  {
                    from: 'app',
                    to: 'plt',
                    label: '1st call printf@PLT',
                    detail: 'App executes direct PC-relative call into the read-only PLT trampoline.',
                    cost: '~1 ns',
                  },
                  {
                    from: 'plt',
                    to: 'got',
                    label: 'jmp *GOT.PLT[3]',
                    detail: 'Initially, GOT.PLT[3] points BACK to the next instruction inside PLT[1] (push reloc_idx).',
                    cost: '1 mem load',
                  },
                  {
                    from: 'got',
                    to: 'ld',
                    label: 'PLT[0] → _dl_runtime_resolve(link_map, idx)',
                    detail: 'Dynamic linker walks loaded DSOs (LD_PRELOAD first, then DT_NEEDED) and resolves printf@@GLIBC_2.2.5.',
                    cost: '~1–10 µs',
                  },
                  {
                    from: 'ld',
                    to: 'got',
                    label: 'Patch GOT.PLT[3] = &libc_printf',
                    detail: 'Writes actual libc printf address into writable .got.plt[3], then tail-jumps to printf.',
                    kind: 'return',
                  },
                  {
                    from: 'app',
                    to: 'got',
                    label: '2nd+ call: PLT[1] → jmp *GOT.PLT[3] → libc!',
                    detail: 'Every subsequent call jumps straight to printf in 1 indirect branch—unless Full RELRO (-z now) did step 3-4 before main() and mprotect()ed .got.plt R--!',
                    cost: '~1 ns',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Follow the sequence diagram from left to right across the 4 actors (<code>App (.text)</code> →{' '}
                <code>.plt Stub</code> → <code>.got.plt</code> → <code>ld-linux.so</code>):
              </p>
              <ol>
                <li>
                  <strong>First call (lazy miss, steps 1–4):</strong> <code>App</code> calls <code>printf@PLT</code> inside
                  the read-only <code>.plt</code> stub. The stub jumps through <code>GOT.PLT[3]</code>, which initially
                  points right back into <code>PLT[1]</code> to push the relocation index and jump to <code>PLT[0]</code>.
                  That invokes <code>_dl_runtime_resolve</code> in <code>ld-linux.so</code>, which finds{' '}
                  <code>printf@@GLIBC_2.2.5</code> and patches <code>GOT.PLT[3]</code>.
                </li>
                <li>
                  <strong>Second+ call (fast path, step 5):</strong> Now <code>GOT.PLT[3]</code> holds the real{' '}
                  <code>libc</code> address, so <code>jmp *GOT.PLT[3]</code> goes straight to <code>printf</code> in ~1 ns!
                </li>
              </ol>
              <p>
                Why do modern hardened Linux distros and latency-sensitive C++/Rust services pass{' '}
                <code>-Wl,-z,relro,-z,now</code>?
              </p>
              <ul>
                <li>
                  <strong>Security (Full RELRO):</strong> Eliminates GOT-overwrite exploits because <code>.got</code> and{' '}
                  <code>.got.plt</code> are remapped <code>PROT_READ</code> before <code>main()</code> executes.
                </li>
                <li>
                  <strong>Tail-latency predictability:</strong> Under lazy binding, an error-handling branch that calls{' '}
                  <code>syslog()</code> or <code>backtrace()</code> for the first time 3 hours into uptime suddenly stalls
                  inside <code>_dl_runtime_resolve</code> taking the dynamic linker lock! <code>BIND_NOW</code> pays that
                  cost deterministically at startup.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'rpath-runpath-and-ld-preload',
          title: 'DT_RPATH vs. DT_RUNPATH Precedence & LD_PRELOAD Interposition',
          subtitle: 'Why embedded library paths behave unexpectedly under LD_LIBRARY_PATH, and how allocator interposers chain to libc.',
          tag: 'Loader Policy',
          fragments: 1,
          takeaway: 'DT_RPATH beats LD_LIBRARY_PATH (and leaks transitively); modern DT_RUNPATH yields to LD_LIBRARY_PATH and applies only to the direct binary. LD_PRELOAD wins symbol lookup unless stripped by AT_SECURE.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <RpathVsRunpathSvg />
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderLeft: '3px solid var(--teal)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--teal)' }}>
                    Loader Search &amp; Interposition Terms
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.45rem', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    <div style={{ minWidth: 0 }}>
                      <strong><code>DT_RPATH</code> vs <code>DT_RUNPATH</code>:</strong> Embedded <code>.dynamic</code> library paths; <code>DT_RPATH</code> overrides <code>LD_LIBRARY_PATH</code> transitively, while modern <code>DT_RUNPATH</code> yields to <code>LD_LIBRARY_PATH</code>.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong><code>$ORIGIN</code>:</strong> Special token expanded by <code>ld.so</code> to the directory of the binary/DSO (e.g. <code>$ORIGIN/../lib</code> for portable bundles).
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong><code>LD_PRELOAD</code> &amp; <code>RTLD_NEXT</code>:</strong> <code>LD_PRELOAD</code> inserts a <code>.so</code> first in symbol lookup; <code>dlsym(RTLD_NEXT, ...)</code> finds the next library’s real implementation.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong><code>AT_SECURE</code>:</strong> Kernel <code>auxv</code> flag set on setuid/capability binaries telling <code>ld.so</code> to strip <code>LD_PRELOAD</code> and <code>LD_LIBRARY_PATH</code>.
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <CodeWalkthrough
                  title="Production LD_PRELOAD Hook Using dlsym(RTLD_NEXT, ...)"
                  filename="hook_open.c"
                  language="c"
                  code={`#define _GNU_SOURCE
#include <dlfcn.h>
#include <stdio.h>

static int (*real_openat)(int, const char *, int, ...) = NULL;

int openat(int dirfd, const char *path, int flags, ...) {
    if (!real_openat) {
        // RTLD_NEXT skips our own .so and finds libc's openat!
        real_openat = dlsym(RTLD_NEXT, "openat");
    }
    fprintf(stderr, "[audit] openat(%s)\\n", path);
    // Note: forward optional mode_t arg when O_CREAT/O_TMPFILE set
    return real_openat(dirfd, path, flags);
}`}
                  steps={[
                    {
                      title: 'Compile as -shared -fPIC and preload',
                      lines: [1, 2],
                      tag: 'cc -shared -fPIC -ldl',
                      explanation:
                        '_GNU_SOURCE exposes RTLD_NEXT in <dlfcn.h>. Run via LD_PRELOAD=./libhook.so ./target.',
                    },
                    {
                      title: 'Chaining without infinite recursion',
                      lines: [8, 9, 10, 11],
                      tag: 'RTLD_NEXT',
                      explanation:
                        'Calling dlsym(RTLD_DEFAULT, "openat") would return our own hook and infinitely recurse! RTLD_NEXT searches the dynamic linker link_map starting AFTER the current shared object.',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the two horizontal pipelines in the search-precedence diagram above:
              </p>
              <ul>
                <li>
                  <strong>Top row (Legacy <code>DT_RPATH</code>):</strong> Box 1 is <code>DT_RPATH</code>, BEFORE Box 2 (
                  <code>LD_LIBRARY_PATH</code>). That means an operator cannot override a library using{' '}
                  <code>LD_LIBRARY_PATH</code>, and <code>DT_RPATH</code> also leaks into transitive shared-library loads.
                </li>
                <li>
                  <strong>Bottom row (Modern <code>DT_RUNPATH</code>):</strong> Box 1 is <code>LD_LIBRARY_PATH</code> and
                  Box 2 is <code>DT_RUNPATH</code> (emitted by default with <code>--enable-new-dtags</code>). Operators can
                  test patched libraries via <code>LD_LIBRARY_PATH</code>, and <code>DT_RUNPATH</code> applies only to the
                  object that declared it. Use <code>-Wl,-rpath,&apos;$ORIGIN/../lib&apos;</code> when shipping
                  self-contained binaries alongside private <code>.so</code> dependencies, and verify with{' '}
                  <code>readelf -d</code>.
                </li>
              </ul>
              <Callout kind="invariant" title="AT_SECURE: Why LD_PRELOAD Fails on Sudo / Setuid Binaries">
                When <code>execve()</code> launches a setuid binary or a binary with file capabilities (<code>AT_SECURE = 1</code>{' '}
                in <code>auxv</code>), <code>ld-linux.so</code> automatically strips <code>LD_PRELOAD</code> and{' '}
                <code>LD_LIBRARY_PATH</code> so unprivileged users cannot inject arbitrary hooks into privileged processes.
                Also beware: statically linked binaries (or raw inline <code>syscall</code> instructions like Go&apos;s
                Linux runtime) bypass libc and ignore <code>LD_PRELOAD</code> completely!
              </Callout>
            </>
          ),
        },
        {
          id: 'check-got-rpath-static',
          title: 'Retrieval Check: Static Archive Order, DT_RUNPATH & LD_PRELOAD',
          subtitle: 'Diagnose why an instrumented service ignores LD_LIBRARY_PATH while loading a stale library.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="An engineer sets LD_LIBRARY_PATH=/opt/patched_ssl/lib before launching ./api_server, yet lsof / LD_DEBUG=libs shows it still loads /usr/local/old_ssl/lib/libcrypto.so.3. readelf -d ./api_server shows 0x000000000000000f (RPATH) Library rpath: [/usr/local/old_ssl/lib] and NO RUNPATH entry."
              prompt="Why did LD_LIBRARY_PATH fail to override libcrypto.so.3, and how do you fix it without breaking relocatability?"
              options={[
                {
                  id: 'a',
                  label: 'The binary was compiled with -Wl,-z,now, which disables LD_LIBRARY_PATH.',
                  detail: '-z now controls eager GOT binding, not library directory search order.',
                },
                {
                  id: 'b',
                  label: 'DT_RPATH takes higher precedence than LD_LIBRARY_PATH; convert it to DT_RUNPATH (re-link with --enable-new-dtags or run patchelf --set-rpath without --force-rpath) so LD_LIBRARY_PATH is searched first.',
                  detail: 'DT_RPATH > LD_LIBRARY_PATH > DT_RUNPATH. Modern linkers emit DT_RUNPATH unless forced to RPATH.',
                },
                {
                  id: 'c',
                  label: 'libcrypto.so.3 was statically linked via libcrypto.a so ld.so never searched for it.',
                  detail: 'If it were statically linked into api_server, lsof would not show any mapped libcrypto.so.3.',
                },
                {
                  id: 'd',
                  label: 'AT_SECURE always blocks LD_LIBRARY_PATH for every dynamically linked ELF binary.',
                  detail: 'AT_SECURE only strips LD_* env vars on setuid/privileged binaries (uid != euid or file caps).',
                },
              ]}
              correctId="b"
              explanation="In glibc's dynamic linker, legacy DT_RPATH (without DT_RUNPATH) is searched BEFORE LD_LIBRARY_PATH, preventing environment overrides. Modern DT_RUNPATH (--enable-new-dtags, the default on modern linkers) flips the order so LD_LIBRARY_PATH takes precedence over DT_RUNPATH. Note: patchelf converts RPATH to RUNPATH by default unless --force-rpath is passed."
            />
          ),
          notes: (
            <p>
              Pro debugging tip: run <code>LD_DEBUG=libs,bindings ./api_server</code> (on glibc) to print the exact library
              search path order and every symbol resolution decision made by <code>ld-linux.so</code>!
            </p>
          ),
        },
      ],
    },
  ],
};
