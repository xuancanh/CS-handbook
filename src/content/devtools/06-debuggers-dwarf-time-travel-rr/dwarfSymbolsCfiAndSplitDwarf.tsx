import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MetricChart } from '@/primitives';

function DwarfSectionsSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="ELF DWARF debug sections: .debug_info DIE tree, .debug_loclists for -O2 variables, .eh_frame CFI stack unwinding, and -gsplit-dwarf .dwo/.dwp separation"
    >
      {/* Left: In-binary or .dwp */}
      <rect x="14" y="12" width="256" height="204" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="142" y="34" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        .debug_info + .debug_abbrev (DIEs)
      </text>
      <rect x="28" y="48" width="228" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="38" y="66" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">DW_TAG_compile_unit (&quot;net.c&quot;)</text>
      <text x="38" y="81" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">  └─ DW_TAG_subprogram (&quot;parse&quot;)</text>

      <rect x="28" y="102" width="228" height="52" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="38" y="120" fontSize="8" fontFamily="var(--font-mono)" fill="var(--purple)">DW_TAG_variable (&quot;len&quot;)</text>
      <text x="38" y="135" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">DW_AT_location → .debug_loclists</text>
      <text x="38" y="148" fontSize="7.4" fill="var(--text-muted)">Tracks register/stack across PCs!</text>

      <rect x="28" y="164" width="228" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="142" y="181" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        .debug_line (State Machine)
      </text>
      <text x="142" y="196" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        PC 0x40114a → net.c:84:12
      </text>

      {/* Center: .eh_frame CFI */}
      <rect x="284" y="12" width="252" height="204" rx="10" fill="var(--teal-soft)" stroke="var(--teal-border)" strokeWidth="1.4" />
      <text x="410" y="34" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--teal)">
        .eh_frame + .eh_frame_hdr (CFI)
      </text>
      <rect x="298" y="48" width="224" height="72" rx="6" fill="var(--bg-elevated)" stroke="var(--teal)" />
      <text x="410" y="67" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--text)">
        Unwinds Without Frame Pointer
      </text>
      <text x="308" y="85" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        CFA = rsp + 0x38 (at PC 0x401150)
      </text>
      <text x="308" y="100" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ret_addr = *(CFA - 8), rbx = *(CFA - 16)
      </text>
      <text x="308" y="114" fontSize="7.3" fill="var(--text-muted)">
        Allocates rbp as general register under -O2!
      </text>

      <rect x="298" y="130" width="224" height="74" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="410" y="149" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--warn)">
        Profiler Caveat (perf / eBPF)
      </text>
      <text x="410" y="166" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        CFI tables are large (~MBs) &amp; slow in NMI.
      </text>
      <text x="410" y="181" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Prod fleets often add -fno-omit-frame-pointer
      </text>
      <text x="410" y="195" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        (or SFrame / ORC in kernel) for 10 ns walks!
      </text>

      {/* Right: Split DWARF */}
      <rect x="550" y="12" width="256" height="204" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="678" y="34" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        -gsplit-dwarf (Fission) + .dwp
      </text>
      <rect x="564" y="48" width="228" height="62" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="678" y="67" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--ok)">
        Linked Binary (Tiny Skeleton!)
      </text>
      <text x="574" y="84" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        DW_TAG_skeleton_unit + .debug_addr
      </text>
      <text x="574" y="99" fontSize="7.5" fill="var(--text-muted)">
        Linker never reads full .debug_info!
      </text>

      <rect x="564" y="122" width="228" height="82" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="678" y="141" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--text)">
        Sidecar .dwo Files → llvm-dwp
      </text>
      <text x="574" y="158" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--accent)">
        foo.dwo, bar.dwo → app.dwp
      </text>
      <text x="574" y="174" fontSize="7.5" fill="var(--text-secondary)">
        Linker RAM drops 5–10×; binary stays small;
      </text>
      <text x="574" y="189" fontSize="7.5" fill="var(--text-secondary)">
        paired with debuginfod via NT_GNU_BUILD_ID.
      </text>
    </svg>
  );
}

export const dwarfSymbolsCfiAndSplitDwarfTopic: Topic = {
  id: 'dwarf-symbols-cfi-and-split-dwarf',
  number: '6.2',
  title: 'DWARF Internals, -O2 Location Lists, CFI Unwinding & Split-DWARF',
  summary:
    'Decode ELF DWARF sections (.debug_info DIEs, .debug_line, .debug_loclists for -O2 variables), trace .eh_frame CFI stack unwinding without frame pointers, and slash C++/Rust link RAM with -gsplit-dwarf / .dwp and debuginfod.',
  status: 'ready',
  sections: [
    {
      id: 'dwarf-dies-location-lists-and-cfi',
      number: '6.2.1',
      title: 'DWARF DIEs, Location Expressions (-O2) & .eh_frame CFI Unwinding',
      depth: 'internals',
      summary:
        'How debuggers map raw instruction pointers back to source trees, lexical scopes, and register-spilled variables under -O2, and how .eh_frame unwinds stacks when RBP is repurposed.',
      prerequisites: ['Topic 6.1 (ptrace & Registers)'],
      terms: ['DWARF', 'DIE', '.debug_info', '.debug_loclists', '.eh_frame', 'CFA', 'CFI'],
      slides: [
        {
          id: 'dwarf-architecture-overview',
          title: 'Inside DWARF: DIE Trees, Location Expressions & `.eh_frame` CFI',
          subtitle: 'DWARF is a compact, bytecode-encoded tree of types, scopes, line programs, and register-recovery rules.',
          tag: 'Symbolization',
          fragments: 1,
          takeaway: '`.debug_info` stores Debugging Information Entries (DIEs), `.debug_loclists` tracks where an `-O2` variable lives across PC ranges, and `.eh_frame` computes the Canonical Frame Address (CFA) without needing `RBP`.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={0}>
                <DwarfSectionsSvg />
              </Fragment>
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <strong style={{ color: 'var(--purple)' }}>Why `-O2` Prints `&lt;optimized out&gt;`:</strong> When a compiler dead-stores a variable, hoists it out of a loop, or overwrites its caller-saved register (`rdi`) without spilling, no DWARF location expression covers the current PC range (`DW_OP_entry_value` in DWARF 5 recovers some parameter values!).
                  </div>
                  <div className="panel-box" style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <strong style={{ color: 'var(--teal)' }}>Location Expressions (Stack Machine):</strong> A variable isn’t pinned to one slot—across 3 PC intervals it can live in <span className="mono">DW_OP_reg5 (rdi)</span> → <span className="mono">DW_OP_fbreg -24</span> → <span className="mono">DW_OP_lit42; DW_OP_stack_value</span>.
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice <code>.debug_abbrev</code>: instead of repeating attribute schemas (<code>DW_AT_name</code>, <code>DW_AT_type</code>, <code>DW_AT_decl_line</code>) inside every single DIE in <code>.debug_info</code>, DWARF factors the schemas into an abbreviation table—making <code>.debug_info</code> a stream of compact LEB128-encoded tags and values.
              </p>
              <Callout kind="invariant" title="CFI / .eh_frame Is Loaded at Runtime, Unlike .debug_*">
                <p>
                  Because C++ exceptions (<code>libunwind</code> / <code>_Unwind_Backtrace</code>) and Rust panics need stack unwinding in production even on stripped binaries, <code>.eh_frame</code> and <code>.eh_frame_hdr</code> live inside an allocated <code>PT_LOAD</code> segment, whereas <code>.debug_*</code> sections are non-allocatable and can be stripped into separate debug packages!
                </p>
              </Callout>
            </div>
          ),
        },
      ],
    },
    {
      id: 'split-dwarf-dwp-and-debuginfod',
      number: '6.2.2',
      title: 'Scaling Cliff: -gsplit-dwarf (.dwo / .dwp) & debuginfod',
      depth: 'internals',
      summary:
        'Why linking huge C++/Rust binaries with full DWARF blows up linker RAM and disk I/O, and how Split DWARF (-gsplit-dwarf + llvm-dwp) and debuginfod solve it.',
      prerequisites: ['Section 6.2.1 (DWARF Sections)'],
      terms: ['-gsplit-dwarf', '.dwo', '.dwp', 'DW_TAG_skeleton_unit', 'debuginfod', 'NT_GNU_BUILD_ID'],
      slides: [
        {
          id: 'split-dwarf-ram-and-link-speed',
          title: 'Why Full DWARF Crushes Linkers — And How `-gsplit-dwarf` Fixes It',
          subtitle: 'In large C++/Rust codebases, debug info accounts for 80–90% of `.o` file size and forces `ld`/`lld` to apply millions of relocations.',
          tag: 'Build Scaling',
          fragments: 1,
          takeaway: '`-gsplit-dwarf` leaves `.debug_info.dwo` out of `.o` files (leaving tiny skeleton DIEs for the linker) and bundles `.dwo` files post-link into `.dwp`, cutting linker RAM and output binary size dramatically.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={0}>
                <MetricChart
                  title="Representative Large C++ Service Link Footprint (Full DWARF vs. Split DWARF)"
                  defaultScale="linear"
                  items={[
                    {
                      label: 'Full DWARF (-g) with GNU ld',
                      sublabel: 'Linker reads & relocates gigabytes of .debug_info across all .o files',
                      value: 18500,
                      displayValue: '~18.5 GB RAM · 2.4 GB binary',
                      tone: 'danger',
                    },
                    {
                      label: 'Full DWARF (-g) with lld / mold',
                      sublabel: 'Parallel relocation application, still copies full .debug_* into output',
                      value: 6800,
                      displayValue: '~6.8 GB RAM · 2.4 GB binary',
                      tone: 'warn',
                    },
                    {
                      label: 'Split DWARF (-gsplit-dwarf) + lld',
                      sublabel: 'Linker only links tiny skeleton units + .debug_addr; .dwo stays separate',
                      value: 1400,
                      displayValue: '~1.4 GB RAM · 180 MB binary',
                      tone: 'ok',
                    },
                  ]}
                  footnote="Illustrative scale for ~5,000 C++ translation units; exact savings depend on template instantiation density and -g1 vs -g2."
                />
              </Fragment>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <strong style={{ color: 'var(--accent)' }}>How `.dwp` Packaging Works:</strong> Run <code>llvm-dwp -e app -o app.dwp</code> (or pass <code>-Wl,--gdb-index</code> / <code>.debug_names</code>) to merge thousands of <code>.dwo</code> files into one indexed archive shipped next to <code>app</code>—so <code>gdb</code>/<code>lldb</code> open 1 file instead of 5,000!
                  </div>
                  <div className="panel-box" style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <strong style={{ color: 'var(--ok)' }}>Zero-Friction Prod Symbols (`debuginfod`):</strong> Stripped production binaries still retain their unique 20-byte ELF <code>NT_GNU_BUILD_ID</code>. Setting <code>DEBUGINFOD_URLS</code> lets <code>gdb</code>, <code>lldb</code>, and <code>perf</code> auto-fetch matching <code>debuginfo</code> + source over HTTPS on demand!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <Callout kind="production" title="Watch Out for DWARF 32-bit 4 GiB Offset Overflow">
                <p>
                  Because standard DWARF32 uses 32-bit section offsets inside <code>.debug_info</code>, giant monolithic binaries exceeding 4 GiB of merged debug info fail to link with <code>relocation truncated to fit</code>! Using <code>-gsplit-dwarf</code> (keeping each <code>.dwo</code> tiny) or DWARF64 (<code>-gdwarf64</code>) prevents this link cliff completely.
                </p>
              </Callout>
            </div>
          ),
        },
        {
          id: 'check-dwarf-and-split-dwarf',
          title: 'Retrieval Check: DWARF Location Lists & Split DWARF',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              scenario="A 300 MB C++ microservice links cleanly in release mode, but compiling with `-g` causes `ld` to OOM on 16 GB CI runners and produces a 2.8 GB binary."
              prompt="Which combination cuts linker memory usage without sacrificing local source-level variable debugging?"
              options={[
                {
                  id: 'a',
                  label: 'Strip `.eh_frame` with `strip --remove-section=.eh_frame` before linking.',
                  detail: 'Breaks C++ exception unwinding and is unrelated to DWARF .debug_info',
                },
                {
                  id: 'b',
                  label: 'Compile with `-gsplit-dwarf` (moving heavy `.debug_*` out into `.dwo` sidecars) and package with `llvm-dwp` into `.dwp`.',
                  detail: 'DWARF Fission keeps linker working set small',
                },
                {
                  id: 'c',
                  label: 'Pass `-fno-omit-frame-pointer` so the compiler stops emitting `.debug_info`.',
                  detail: 'Frame pointers only aid stack walking, not type/variable info',
                },
                {
                  id: 'd',
                  label: 'Replace DWARF with `INT3` breakpoints during compilation.',
                  detail: 'Confuses runtime breakpoints with compile-time debug metadata',
                },
              ]}
              correctId="b"
              explanation="With `-gsplit-dwarf` (DWARF Fission), the compiler emits full DIE trees into `.dwo` files that the linker never touches, linking only tiny `DW_TAG_skeleton_unit` stubs and `.debug_addr` entries. Packaging `.dwo` files into `.dwp` keeps symbols fast and cleanly separated from the executable."
            />
          ),
          notes: (
            <p>
              Combining <code>-gsplit-dwarf</code> + <code>lld</code>/<code>mold</code> + <code>-Wl,--gdb-index</code> (or DWARF 5 <code>.debug_names</code>) also speeds up <code>gdb</code> startup from ~30 seconds to under 1 second!
            </p>
          ),
        },
      ],
    },
  ],
};
