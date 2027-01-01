import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
} from '@/primitives';
import { ElfLinkingResolverLab } from './labs/ElfLinkingResolverLab';

function CallingConventionComparisonSvg() {
  return (
    <svg
      viewBox="0 0 820 184"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of System V x86-64 ABI and ARM64 AAPCS64 register roles: argument registers, return registers, callee-saved registers, stack alignment, and red zone"
    >
      {/* x86-64 SysV */}
      <rect x="14" y="12" width="388" height="160" rx="10" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="208" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        SysV AMD64 ABI (Linux x86-64)
      </text>
      <text x="28" y="58" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        Args (int/ptr): rdi, rsi, rdx, rcx, r8, r9
      </text>
      <text x="28" y="78" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        Args (fp/SIMD): xmm0 .. xmm7 (varargs: al=#vec)
      </text>
      <text x="28" y="98" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Return: rax, rdx (128-bit) | xmm0, xmm1
      </text>
      <text x="28" y="118" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--purple)">
        Callee-saved: rbx, rbp, r12, r13, r14, r15
      </text>
      <text x="28" y="138" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--warn)">
        Stack: 16B aligned before call · 128B Red Zone
      </text>
      <text x="28" y="156" fontSize="8.3" fill="var(--text-muted)">
        Note: syscall ABI differs! Kernel uses r10 instead of rcx.
      </text>

      {/* ARM64 AAPCS64 */}
      <rect x="418" y="12" width="388" height="160" rx="10" fill="var(--bg-subtle)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="612" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--teal)">
        AAPCS64 ABI (Linux ARM64 / AArch64)
      </text>
      <text x="432" y="58" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        Args (int/ptr): x0 .. x7 (8 register args!)
      </text>
      <text x="432" y="78" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        Args (fp/SIMD): v0 .. v7 | Indirect ret: x8
      </text>
      <text x="432" y="98" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Return: x0, x1 (or &gt;16B struct via *x8)
      </text>
      <text x="432" y="118" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--purple)">
        Callee-saved: x19..x28, x29(FP), x30(LR), d8..d15
      </text>
      <text x="432" y="138" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--warn)">
        Stack: SP always 16B aligned · NO Red Zone!
      </text>
      <text x="432" y="156" fontSize="8.3" fill="var(--text-muted)">
        x30 (Link Register) holds return address (bl / ret).
      </text>
    </svg>
  );
}

export const abiVisibilityForensicsLabTopic: Topic = {
  id: 'abi-visibility-forensics-lab',
  number: '2.3',
  title: 'Symbol Visibility, GLIBC Versioning, Calling Conventions & ELF Forensics',
  summary:
    'Lock down DSO exports with -fvisibility=hidden, understand @@GLIBC_2.xx symbol versioning, compare SysV AMD64 vs. AAPCS64 ABIs, run readelf/objdump/nm/patchelf forensics, and explore the interactive GOT/PLT & ELF Lab.',
  status: 'ready',
  sections: [
    {
      id: 'visibility-symbol-versioning-and-abi',
      number: '2.3.1',
      title: 'Symbol Visibility (-fvisibility=hidden), GLIBC Versioning & ABI Contracts',
      depth: 'sota',
      summary:
        'Why exporting every C++ symbol by default bloats .dynsym and slows dynamic linking, how @@GLIBC_2.xx maintains backward ABI compatibility, and how calling conventions map arguments to registers.',
      prerequisites: ['Topic 2.2 (GOT/PLT & Shared Libraries)'],
      terms: ['-fvisibility=hidden', 'symbol versioning', '@@GLIBC_2.xx', 'SysV AMD64', 'AAPCS64', 'red zone', 'ABI break'],
      slides: [
        {
          id: 'visibility-versioning-abi-primer',
          title: 'Symbol Visibility, Versioning & CPU ABI Contracts: Core Vocabulary',
          subtitle: 'Why ELF shared libraries export everything by default, how glibc evolves without breaking old binaries, and what registers caller and callee agree on.',
          tag: 'Motivation & Primer',
          takeaway: 'Source compatibility (API) does not guarantee binary compatibility (ABI): DSOs need hidden internal visibility, @@GLIBC_2.xx version tags, and matching register/struct rules.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box" style={{ borderLeft: '3px solid var(--accent)' }}>
                <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                  Why Compiling Cleanly Is Not Enough for Shared Libraries
                </div>
                <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  Two binaries compiled separately—an app and a <code>.so</code> plugin—must agree on exact symbol names,
                  versions, CPU registers, and struct byte offsets at machine-code level. Without explicit export controls and
                  strict ABI contracts, a library bloats <code>.dynsym</code> with 10,000+ internal symbols or silently
                  corrupts registers after a 1-field header change.
                </p>
              </div>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                    ELF Export &amp; Versioning Terms
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    <li><strong>Visibility (<code>DEFAULT</code> vs <code>hidden</code>):</strong> <code>DEFAULT</code> exports a symbol into <code>.dynsym</code> (public &amp; interposable via PLT); <code>hidden</code> keeps it private inside its <code>.so</code> for direct calls and dead-code removal.</li>
                    <li><strong>Symbol Versioning (<code>@@GLIBC_2.xx</code>, <code>.gnu.version_r</code>):</strong> Version tags attached to symbols (<code>@@</code> marks the default version for new links). Your binary records required versions in <code>.gnu.version_r</code> so newer <code>libc.so.6</code> still serves legacy implementations to older binaries.</li>
                  </ul>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--teal)', height: '100%' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--teal)' }}>
                    Calling Convention &amp; ABI Terms
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    <li><strong>Calling Convention (SysV AMD64 vs AAPCS64):</strong> Architecture-specific rules mapping function arguments and return values to CPU registers or stack slots.</li>
                    <li><strong>Callee-Saved Registers:</strong> Registers (<code>rbx</code>, <code>rbp</code>, <code>r12–r15</code> on x86-64; <code>x19–x30</code> on ARM64) a function must preserve across calls.</li>
                    <li><strong>128B Red Zone &amp; Silent ABI Break:</strong> SysV AMD64 grants leaf functions 128 bytes of scratch space below <code>RSP</code> (absent on ARM64). A <strong>silent ABI break</strong> occurs when caller and callee disagree on struct layout or size without a compile error.</li>
                  </ul>
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Keep the distinction between <strong>API</strong> (source-level function signatures in a <code>.h</code> header)
              and <strong>ABI</strong> (Application Binary Interface: exact register numbers, struct padding, alignment, and
              symbol versions in compiled machine code). Reordering two fields in a C struct leaves every line of calling
              source code valid (API preserved!) while silently breaking every pre-compiled binary caller (ABI broken!).
            </p>
          ),
        },
        {
          id: 'symbol-visibility-and-glibc-versioning',
          title: 'DSO Export Hygiene (-fvisibility=hidden) & GLIBC Symbol Versioning',
          subtitle: 'Every exported symbol in a shared library adds PLT overhead, prevents dead-code stripping, and risks ODR/interposition collisions.',
          tag: 'DSO Engineering',
          fragments: 1,
          takeaway: 'Compile .so libraries with -fvisibility=hidden and explicit export macros; GLIBC attaches @@GLIBC_2.xx tags in .gnu.version_r so newer symbols never silently break older binaries.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                    ELF Symbol Visibility (<code>-fvisibility=hidden</code>)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    <li>By default on ELF (unlike Windows DLLs), <strong>every non-<code>static</code> function</strong> in a <code>.so</code> is exported with <code>DEFAULT</code> visibility into <code>.dynsym</code>!</li>
                    <li>Internal calls between functions inside the same <code>.so</code> are forced through the PLT/GOT unless marked <code>hidden</code> or <code>-Bsymbolic</code>, blocking inlining and bloating startup.</li>
                    <li><strong>Best Practice:</strong> Build with <code>-fvisibility=hidden -fvisibility-inlines-hidden</code>, export ONLY public API via <code>__attribute__((visibility(&quot;default&quot;)))</code>, and use a linker version script (<code>--version-script</code>) to hide static <code>.a</code> deps!</li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                    GLIBC Symbol Versioning (<code>@@GLIBC_2.xx</code>)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    <li>When GLIBC changed <code>memcpy</code> behavior for overlapping ranges (2.14) or 64-bit <code>time_t</code>, how did old binaries keep working?</li>
                    <li><code>libc.so.6</code> ships <strong>multiple versions</strong> of a symbol: <code>memcpy@GLIBC_2.2.5</code> (legacy) and <code>memcpy@@GLIBC_2.14</code> (<code>@@</code> = current default for new links).</li>
                    <li><strong>Deploy Cliff:</strong> Compiling on Ubuntu 24.04 (glibc 2.39) records <code>@@GLIBC_2.34</code>/<code>2.38</code> in <code>.gnu.version_r</code>, causing <code>version GLIBC_2.38 not found</code> on RHEL 8! Solutions: build in an older sysroot/container, use <code>zig cc --target=x86_64-linux-gnu.2.28</code>, or target <code>musl</code> static binaries.</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the two panels side by side:
              </p>
              <ul>
                <li>
                  <strong>Left panel (DSO Export Hygiene):</strong> Because ELF defaults to <code>DEFAULT</code> visibility,
                  any non-<code>static</code> helper in a C/C++ shared library enters <code>.dynsym</code> and could be
                  interposed via <code>LD_PRELOAD</code>—forcing the compiler to emit PLT/GOT indirections even for intra-library
                  calls! Adding <code>-fvisibility=hidden -fvisibility-inlines-hidden</code> plus an explicit export macro
                  shrinks <code>.dynsym</code>, speeds up <code>ld.so</code> startup, and lets LTO inline internal helpers.
                  Note how Rust handles dynamic visibility cleanly: unless annotated{' '}
                  <code>#[no_mangle] pub extern &quot;C&quot; fn ...</code> inside a <code>cdylib</code>, Rust keeps
                  internal symbols hidden and applies a linker version script automatically.
                </li>
                <li>
                  <strong>Right panel (GLIBC Symbol Versioning):</strong> Symbol versions flow forward cleanly (an old
                  binary runs on a newer distro because <code>libc.so.6</code> keeps old <code>@GLIBC_2.2.5</code> stubs),
                  but NEVER backward! Always compile in a container/sysroot matching your oldest production host.
                </li>
              </ul>
              <Callout kind="production" title="Checking Minimum Required GLIBC Version in CI">
                Run <code>objdump -T ./my_bin | grep GLIBC_ | sort -u</code> or{' '}
                <code>readelf -V ./my_bin</code> in CI to fail builds immediately if a newly linked dependency accidentally
                pulls in a newer <code>GLIBC_2.3x</code> symbol than your oldest production fleet supports!
              </Callout>
            </>
          ),
        },
        {
          id: 'calling-conventions-and-abi-breaks',
          title: 'SysV x86-64 vs. ARM64 Calling Conventions & Silent ABI Breaks',
          subtitle: 'Register contracts between caller and callee—and how a 1-field struct edit crossing 16 bytes corrupts registers across DSOs.',
          tag: 'CPU & ABI Contracts',
          fragments: 1,
          takeaway: 'SysV AMD64 passes 6 int args in rdi..r9 with a 128B red zone; ARM64 AAPCS64 passes 8 int args in x0..x7 with x30 link register and zero red zone. Crossing the 16-byte struct threshold flips register returns to a hidden rdi pointer.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <CallingConventionComparisonSvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--warn)' }}>
                      Worked Example: The &gt;16B Struct Return Cliff (SysV AMD64)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      <li><strong>Old header (16B):</strong> <code>struct Pair {'{'} int64_t a, b; {'}'};</code> Calling <code>Pair f(int x)</code> puts <code>x = 42</code> in <code>rdi</code> and returns <code>a, b</code> in <code>rax, rdx</code>.</li>
                      <li><strong>New header (+1 byte → 24B):</strong> Add <code>uint8_t tag;</code> (padded to 24B &gt; 16B). Now ABI shifts to <code>MEMORY</code> return: caller must put a hidden stack pointer in <code>rdi</code> and move <code>x</code> to <code>rsi</code>!</li>
                      <li><strong>Crash:</strong> Old caller puts <code>42</code> in <code>rdi</code>; new callee treats <code>rdi</code> as a pointer and writes to <code>0x2a</code> → instant <code>SIGSEGV</code>!</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--danger)' }}>
                      Classic Binary ABI Breaks (Compile Cleanly, Corrupt at Runtime!)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      <li><strong>Struct Layout Drift:</strong> Adding or reordering fields in a public header without bumping the <code>.so</code> SONAME (<code>libfoo.so.1</code> → <code>.2</code>) silently shifts offsets or flips return conventions.</li>
                      <li><strong><code>_FILE_OFFSET_BITS=64</code> Mismatch:</strong> App compiled with 64-bit <code>off_t</code> calling a plugin compiled with 32-bit <code>off_t</code> misreads struct fields.</li>
                      <li><strong>Rust ↔ C FFI without <code>#[repr(C)]</code>:</strong> Passing a <code>#[repr(Rust)]</code> struct across <code>extern &quot;C&quot;</code> causes instant register/stack mismatch (compiler warns via <code>improper_ctypes</code>).</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk across both halves of the SVG diagram above to compare the two dominant Linux ABIs:
              </p>
              <ol>
                <li>
                  <strong>Left box (SysV AMD64 on x86-64):</strong> Integer/pointer args go into{' '}
                  <code>rdi, rsi, rdx, rcx, r8, r9</code> (6 registers) and floating-point/SIMD args into{' '}
                  <code>xmm0..xmm7</code>. Return values up to 16 bytes fit in <code>rax, rdx</code> (or{' '}
                  <code>xmm0, xmm1</code>). Callee-saved registers are <code>rbx, rbp, r12–r15</code>. Notice the 16-byte
                  stack alignment requirement before <code>call</code>, the 128-byte Red Zone below <code>RSP</code> for leaf
                  functions, and the kernel <code>syscall</code> quirk (uses <code>r10</code> instead of <code>rcx</code>).
                </li>
                <li>
                  <strong>Right box (AAPCS64 on ARM64):</strong> ARM64 gives 8 integer args (<code>x0..x7</code>) and 8 SIMD
                  args (<code>v0..v7</code>), uses <code>x30</code> (Link Register) for the return address via{' '}
                  <code>bl</code>/<code>ret</code>, preserves <code>x19..x28, x29, x30, d8..d15</code>, enforces strict
                  16-byte <code>SP</code> alignment at all times, has <strong>NO Red Zone</strong>, and passes indirect
                  &gt;16B struct return pointers in dedicated register <code>x8</code> (so integer args <code>x0..x7</code> do
                  not even shift!).
                </li>
              </ol>
              <p>
                That difference explains the worked 16B → 24B cliff on x86-64: because SysV AMD64 reuses <code>rdi</code> for
                the hidden &gt;16B return pointer, adding even a single <code>uint8_t</code> byte to a 16-byte struct shifts
                every argument register down by one slot and causes a silent crash if caller and callee disagree on the
                header.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'elf-forensics-and-lab',
      number: '2.3.2',
      title: 'ELF Forensics Toolkit (readelf, objdump, nm, ldd, patchelf) & Lab',
      depth: 'internals',
      summary:
        'Diagnose broken builds, missing symbols, RPATH leaks, and RELRO flags using standard Linux ELF forensics tools—then experiment live in the GOT/PLT & ELF Simulator.',
      prerequisites: ['Section 2.3.1 (Visibility, Versioning & ABI)'],
      terms: ['readelf', 'objdump', 'nm -D', 'ldd', 'patchelf', 'SONAME', 'BIND_NOW'],
      slides: [
        {
          id: 'elf-forensics-playbook',
          title: 'Production ELF Forensics Playbook: readelf, objdump, nm, ldd & patchelf',
          subtitle: 'Every command a systems engineer needs to inspect binaries without source code.',
          tag: 'Forensics Recipe',
          takeaway: 'Use readelf -WlSs for segments/sections/symbols, nm -D for dynamic exports, objdump -d for PLT/text disassembly, patchelf to rewrite RPATH/interp, and NEVER run ldd on untrusted binaries.',
          visual: (
            <CodeWalkthrough
              title="Essential Linux ELF Forensics Commands"
              filename="elf_forensics.bash"
              language="bash"
              code={`# 1. Inspect ELF header, Program segments (-l), Sections (-S), Symbols (-s)
readelf -WlSs ./service | head -n 60

# 2. Check dynamic tags: DT_NEEDED, DT_RPATH vs DT_RUNPATH, BIND_NOW
readelf -d ./service | grep -E 'NEEDED|RPATH|RUNPATH|BIND_NOW|FLAGS'

# 3. List dynamic exports/undefined imports (demangled C++/Rust)
nm -D --defined-only -C ./libengine.so
objdump -d -M intel --no-show-raw-insn ./service | grep -A6 '<printf@plt>'

# 4. Safe dependency check (avoid running untrusted binaries via ldd!)
readelf -d ./untrusted_bin | grep NEEDED   # Safe static ELF read!
patchelf --set-rpath '$ORIGIN/../lib' ./service`}
              steps={[
                {
                  title: 'readelf -WlSs (wide, segments, sections, symbols)',
                  lines: [1, 2],
                  tag: 'readelf',
                  explanation:
                    '-W prevents 80-col truncation, -l prints Program Headers (PT_LOAD, PT_GNU_RELRO, PT_INTERP) + Section-to-Segment mapping, -S prints sections, -s dumps .dynsym & .symtab.',
                },
                {
                  title: 'Verify Full RELRO & RPATH/RUNPATH in .dynamic',
                  lines: [4, 5],
                  tag: 'readelf -d',
                  explanation:
                    'Full RELRO requires BOTH a PT_GNU_RELRO segment (readelf -l) AND BIND_NOW / FLAGS_1 NOW (readelf -d).',
                },
                {
                  title: 'Inspect public ABI surface & PLT stubs',
                  lines: [7, 8, 9],
                  tag: 'nm -D / objdump',
                  explanation:
                    'nm -D inspects .dynsym (survives strip); -C demangles C++/Itanium symbols. objdump -d disassembles .plt and .text.',
                },
                {
                  title: 'Why ldd is unsafe on untrusted ELFs + patchelf',
                  lines: [11, 12, 13],
                  tag: 'Security & Patching',
                  explanation:
                    'ldd works by invoking the binary’s own PT_INTERP with LD_TRACE_LOADED_OBJECTS=1—so a malicious binary with a custom PT_INTERP executes arbitrary code when you run ldd! Use readelf -d or objdump -p on untrusted binaries. patchelf edits DT_RUNPATH or PT_INTERP directly.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Each of the 4 command groups maps directly to the ELF structures covered in this chapter: start with{' '}
                <code>readelf -WlSs</code> to verify which sections sit inside which <code>PT_LOAD</code> segments, then
                check <code>readelf -d</code> to confirm <code>BIND_NOW</code> (Full RELRO) and <code>DT_RUNPATH</code> vs{' '}
                <code>DT_RPATH</code>. Use <code>nm -D -C</code> to audit your public <code>.dynsym</code> ABI surface
                after enabling <code>-fvisibility=hidden</code>, and use <code>patchelf</code> to rewrite{' '}
                <code>$ORIGIN</code> paths on relocatable release bundles.
              </p>
              <Callout kind="pitfall" title="Never Run ldd on Untrusted Binaries">
                On glibc systems, <code>ldd</code> is a shell script that asks the binary&apos;s dynamic linker to trace loaded
                objects—and if an attacker crafted a custom <code>PT_INTERP</code> pointing to an executable payload (or
                if older glibc variants fell back to executing the binary directly), running <code>ldd ./suspicious</code>{' '}
                triggers arbitrary code execution! Always inspect untrusted binaries with <code>readelf -d</code> or{' '}
                <code>objdump -p</code> first.
              </Callout>
            </>
          ),
        },
        {
          id: 'elf-linking-resolver-lab-slide',
          title: 'Interactive Lab: GOT/PLT Dynamic Resolver & ELF Section-to-Segment Mapper',
          subtitle: 'Step through ld.so startup, lazy PLT vs BIND_NOW, LD_PRELOAD, DT_RPATH vs DT_RUNPATH, GOT overwrite protection, and Section↔Segment packing.',
          tag: 'Interactive Lab',
          visual: <ElfLinkingResolverLab />,
          notes: (
            <>
              <p>Try these three guided experiments in the lab above and watch the GOT table and page permissions update:</p>
              <ol>
                <li>
                  Under <strong>Lazy PLT (Partial RELRO)</strong>, click <em>1. Run ld.so Startup</em> (notice{' '}
                  <code>.got.plt[3]</code> still points to the lazy stub and stays <code>RW-</code>), call <em>printf()</em>{' '}
                  twice to watch the first call patch <code>.got.plt[3]</code> and the second call jump straight to{' '}
                  <code>libc</code>, then click <em>Test GOT Write Exploit</em> to see why writable <code>.got.plt</code> is
                  vulnerable.
                </li>
                <li>
                  Switch to <strong>BIND_NOW (-Wl,-z,relro,-z,now)</strong>, re-run startup (notice all slots resolve
                  immediately and the badge turns <code>R--</code>), and click <em>Test GOT Write Exploit</em> to confirm Full
                  RELRO blocks the overwrite with <code>SIGSEGV</code> before <code>main()</code> ever runs.
                </li>
                <li>
                  Switch to <strong>ELF Sections ↔ Segments</strong> and click <code>PT_GNU_RELRO</code> vs{' '}
                  <code>No Segment</code> to compare which sections are locked read-only vs omitted from memory entirely by{' '}
                  <code>strip</code>.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-visibility-abi-forensics',
          title: 'Retrieval Check: Symbol Visibility, GLIBC Versioning & ABI Breaks',
          subtitle: 'Diagnose a cross-distro deployment failure and a silent struct ABI mismatch.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A shared library libcodec.so compiled on Ubuntu 24.04 fails to load on an older Debian 11 host with: libcodec.so: /lib/x86_64-linux-gnu/libc.so.6: version 'GLIBC_2.38' not found. Meanwhile, you also inspect nm -D libcodec.so and see 14,000 internal helper symbols exported."
              prompt="Which diagnosis and remediation addresses BOTH issues accurately?"
              options={[
                {
                  id: 'a',
                  label: 'Running strip --strip-all libcodec.so deletes the GLIBC_2.38 version tags and fixes Debian 11 compatibility.',
                  detail: 'strip removes .symtab, not .dynsym or .gnu.version_r (removing those breaks dynamic loading entirely).',
                },
                {
                  id: 'b',
                  label: 'Passing -Wl,-z,now at link time downgrades all GLIBC symbols to GLIBC_2.2.5.',
                  detail: '-z now only controls eager relocation binding, not symbol versions.',
                },
                {
                  id: 'c',
                  label: 'GLIBC_2.38 was pulled from .gnu.version_r because libcodec.so linked against newer libc headers/symbols (fix by building against an older glibc sysroot/container or musl); compile with -fvisibility=hidden + explicit exports to shrink the 14,000-symbol .dynsym.',
                  detail: 'Symbol versions are bound at link time against the host glibc; visibility flags control .dynsym exports.',
                },
                {
                  id: 'd',
                  label: 'Setting DT_RPATH to /lib64 overrides GLIBC symbol version checking in ld.so.',
                  detail: 'RPATH controls where libraries are searched, not symbol version compatibility.',
                },
              ]}
              correctId="c"
              explanation="Dynamic binaries embed minimum symbol version tags (like strtol@@GLIBC_2.38 for C23/POSIX updates or pthread_create@@GLIBC_2.34) inside .gnu.version_r based on the glibc headers/stubs present at build time. To support older Linux distros, build inside the oldest target container/sysroot (e.g., manylinux) or cross-compile targeting an older glibc version (zig cc). Separately, adding -fvisibility=hidden with explicit export attributes trims .dynsym down to the public API."
            />
          ),
          notes: (
            <p>
              Note that in <code>glibc 2.34+</code>, functions like <code>pthread_create</code> and <code>dlopen</code>{' '}
              moved from <code>libpthread.so</code>/<code>libdl.so</code> directly into <code>libc.so.6</code> under{' '}
              <code>@@GLIBC_2.34</code>—making Ubuntu 22.04+ builds fail on older Debian/RHEL hosts unless compiled
              against an older sysroot!
            </p>
          ),
        },
      ],
    },
  ],
};
