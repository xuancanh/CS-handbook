import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  Binary,
  Layers,
  Lock,
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Unlock,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabMode = 'gotplt' | 'elfmap';
type BindMode = 'lazy' | 'bind_now';
type SearchAttr = 'runpath' | 'rpath';

interface GotEntry {
  slot: string;
  symbol: string;
  target: string;
  resolved: boolean;
  readOnly: boolean;
  provider: string;
}

interface ResolverState {
  bindMode: BindMode;
  ldPreload: boolean;
  searchAttr: SearchAttr;
  ldLibraryPath: boolean;
  started: boolean;
  printfCalls: number;
  mallocCalls: number;
  exploitAttempted: boolean;
  exploitBlocked: boolean;
  got: GotEntry[];
  activeActor: string;
  lastEvent: string;
  eventTone: 'default' | 'ok' | 'warn' | 'danger';
  revision: number;
}

function buildInitialResolver(
  bindMode: BindMode,
  ldPreload: boolean,
  searchAttr: SearchAttr,
  ldLibraryPath: boolean
): ResolverState {
  return {
    bindMode,
    ldPreload,
    searchAttr,
    ldLibraryPath,
    started: false,
    printfCalls: 0,
    mallocCalls: 0,
    exploitAttempted: false,
    exploitBlocked: false,
    activeActor: 'disk',
    got: [
      {
        slot: '.got.plt[1]',
        symbol: 'link_map*',
        target: '0x0 (uninit)',
        resolved: false,
        readOnly: false,
        provider: 'ld-linux.so',
      },
      {
        slot: '.got.plt[2]',
        symbol: '_dl_runtime_resolve',
        target: '0x0 (uninit)',
        resolved: false,
        readOnly: false,
        provider: 'ld-linux.so',
      },
      {
        slot: '.got.plt[3]',
        symbol: 'printf@GLIBC_2.2.5',
        target: 'PLT[1]+6 (lazy stub)',
        resolved: false,
        readOnly: false,
        provider: 'unresolved',
      },
      {
        slot: '.got.plt[4]',
        symbol: 'malloc@GLIBC_2.2.5',
        target: 'PLT[2]+6 (lazy stub)',
        resolved: false,
        readOnly: false,
        provider: 'unresolved',
      },
    ],
    lastEvent:
      'ELF binary mapped by kernel execve(). Click "1. Run ld.so Startup" to see how binding mode, RELRO, and RPATH/RUNPATH initialize the GOT.',
    eventTone: 'default',
    revision: 0,
  };
}

interface ElfSectionItem {
  id: string;
  name: string;
  shType: string;
  flags: string;
  segId: string;
  desc: string;
}

interface ElfSegmentItem {
  id: string;
  type: string;
  perm: string;
  tone: 'accent' | 'ok' | 'warn' | 'purple' | 'teal';
  desc: string;
}

const ELF_SEGMENTS: ElfSegmentItem[] = [
  {
    id: 'pt_interp',
    type: 'PT_INTERP',
    perm: 'R--',
    tone: 'teal',
    desc: 'Path to userspace dynamic linker (/lib64/ld-linux-x86-64.so.2). Kernel reads this in execve().',
  },
  {
    id: 'pt_load_rx',
    type: 'PT_LOAD (Code)',
    perm: 'R-X',
    tone: 'accent',
    desc: 'Read-only executable pages shared across all processes running this binary (.text, .plt, .rodata).',
  },
  {
    id: 'pt_relro',
    type: 'PT_GNU_RELRO',
    perm: 'RW- → R--',
    tone: 'purple',
    desc: 'Written once by ld.so during startup (.init_array, .dynamic, .data.rel.ro, .got), then mprotect(PROT_READ) before main().',
  },
  {
    id: 'pt_load_rw',
    type: 'PT_LOAD (Data)',
    perm: 'RW-',
    tone: 'ok',
    desc: 'Private per-process Copy-on-Write writable globals (.data, .bss, and .got.plt under Partial RELRO).',
  },
  {
    id: 'unmapped',
    type: 'No Segment (Link/Debug Only)',
    perm: 'NOT MAPPED',
    tone: 'warn',
    desc: 'Kernel ignores these at runtime! strip deletes .symtab/.strtab/.debug_* with zero impact on execution.',
  },
];

const ELF_SECTIONS: ElfSectionItem[] = [
  { id: 'interp', name: '.interp', shType: 'SHT_PROGBITS', flags: 'A', segId: 'pt_interp', desc: 'Null-terminated dynamic linker path string.' },
  { id: 'text', name: '.text', shType: 'SHT_PROGBITS', flags: 'AX', segId: 'pt_load_rx', desc: 'Compiled machine instructions (shared read-only executable).' },
  { id: 'plt', name: '.plt', shType: 'SHT_PROGBITS', flags: 'AX', segId: 'pt_load_rx', desc: 'Procedure Linkage Table trampolines jumping indirectly via .got.plt.' },
  { id: 'rodata', name: '.rodata', shType: 'SHT_PROGBITS', flags: 'A', segId: 'pt_load_rx', desc: 'Read-only constants, string literals, jump tables.' },
  { id: 'dynsym', name: '.dynsym / .gnu.version_r', shType: 'SHT_DYNSYM', flags: 'A', segId: 'pt_load_rx', desc: 'Runtime dynamic symbol table & GLIBC symbol version requirements (kept after strip!).' },
  { id: 'dynamic', name: '.dynamic', shType: 'SHT_DYNAMIC', flags: 'WA', segId: 'pt_relro', desc: 'DT_NEEDED, DT_RUNPATH/RPATH, DT_FLAGS_1 (NOW) tags read by ld.so.' },
  { id: 'init_arr', name: '.init_array / .data.rel.ro', shType: 'SHT_INIT_ARRAY', flags: 'WA', segId: 'pt_relro', desc: 'Constructor function pointers & relocatable vtables locked R-- by RELRO.' },
  { id: 'got', name: '.got', shType: 'SHT_PROGBITS', flags: 'WA', segId: 'pt_relro', desc: 'Global Offset Table for data globals (and functions under BIND_NOW / Full RELRO).' },
  { id: 'gotplt', name: '.got.plt', shType: 'SHT_PROGBITS', flags: 'WA', segId: 'pt_load_rw', desc: 'Lazy function pointers: RW- under Partial RELRO; merged into RELRO R-- under BIND_NOW!' },
  { id: 'data', name: '.data', shType: 'SHT_PROGBITS', flags: 'WA', segId: 'pt_load_rw', desc: 'Initialized writable globals.' },
  { id: 'bss', name: '.bss', shType: 'SHT_NOBITS', flags: 'WA', segId: 'pt_load_rw', desc: 'Zero-initialized globals (p_filesz=0 on disk, p_memsz>0 in RAM).' },
  { id: 'symtab', name: '.symtab / .debug_info', shType: 'SHT_SYMTAB', flags: '—', segId: 'unmapped', desc: 'Static linker/debugger symbols only; never loaded into RAM by execve().' },
];

export function ElfLinkingResolverLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('gotplt');
  const [state, setState] = useState<ResolverState>(() =>
    buildInitialResolver('lazy', false, 'runpath', false)
  );
  const [selectedSeg, setSelectedSeg] = useState<string>('pt_relro');
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || state.revision === 0 || !rootRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-got-row]',
        { backgroundColor: 'var(--accent-soft)' },
        { backgroundColor: 'transparent', duration: 0.45, stagger: 0.04, ease: 'power2.out' }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [state.revision, reducedMotion]);

  const resetWithConfig = (
    bindMode = state.bindMode,
    ldPreload = state.ldPreload,
    searchAttr = state.searchAttr,
    ldLibraryPath = state.ldLibraryPath
  ) => {
    setState(buildInitialResolver(bindMode, ldPreload, searchAttr, ldLibraryPath));
  };

  const runStartup = () => {
    setState((prev) => {
      const isFullRelro = prev.bindMode === 'bind_now';
      const mallocProv = prev.ldPreload ? 'libmalloc_trace.so (LD_PRELOAD)' : 'libc.so.6@@GLIBC_2.2.5';
      const searchWinner =
        prev.searchAttr === 'rpath'
          ? '$ORIGIN/lib (DT_RPATH overrides LD_LIBRARY_PATH!)'
          : prev.ldLibraryPath
          ? '/opt/override (LD_LIBRARY_PATH overrides DT_RUNPATH)'
          : '$ORIGIN/lib (DT_RUNPATH)';

      const nextGot: GotEntry[] = [
        {
          slot: '.got.plt[1]',
          symbol: 'link_map*',
          target: '0x7f9a_1020 (link_map)',
          resolved: true,
          readOnly: isFullRelro,
          provider: 'ld-linux.so',
        },
        {
          slot: '.got.plt[2]',
          symbol: '_dl_runtime_resolve',
          target: isFullRelro ? 'unused (BIND_NOW)' : '0x7f9a_8840',
          resolved: true,
          readOnly: isFullRelro,
          provider: 'ld-linux.so',
        },
        {
          slot: '.got.plt[3]',
          symbol: 'printf@GLIBC_2.2.5',
          target: isFullRelro ? '0x7f99_4410 (eager!)' : 'PLT[1]+6 (lazy stub)',
          resolved: isFullRelro,
          readOnly: isFullRelro,
          provider: isFullRelro ? 'libc.so.6@@GLIBC_2.2.5' : 'unresolved',
        },
        {
          slot: '.got.plt[4]',
          symbol: 'malloc@GLIBC_2.2.5',
          target: isFullRelro ? (prev.ldPreload ? '0x7f9b_0120 (hook)' : '0x7f99_9100 (eager!)') : 'PLT[2]+6 (lazy stub)',
          resolved: isFullRelro,
          readOnly: isFullRelro,
          provider: isFullRelro ? mallocProv : 'unresolved',
        },
      ];

      return {
        ...prev,
        started: true,
        exploitAttempted: false,
        exploitBlocked: false,
        activeActor: 'ld.so',
        got: nextGot,
        lastEvent: isFullRelro
          ? `ld.so startup (Full RELRO + BIND_NOW): Search path = ${searchWinner}. All GOT slots eagerly resolved, then mprotect(PT_GNU_RELRO, PROT_READ) locked .got.plt READ-ONLY before main()!`
          : `ld.so startup (Partial RELRO + Lazy PLT): Search path = ${searchWinner}. .got.plt stays RW- so _dl_runtime_resolve can patch slots on first call.`,
        eventTone: isFullRelro ? 'ok' : 'warn',
        revision: prev.revision + 1,
      };
    });
  };

  const callPrintf = () => {
    setState((prev) => {
      if (!prev.started) return prev;
      const callNum = prev.printfCalls + 1;
      const alreadyResolved = prev.got[2].resolved;
      const nextGot = prev.got.map((g, idx) =>
        idx === 2
          ? {
              ...g,
              target: '0x7f99_4410 (libc printf)',
              resolved: true,
              provider: 'libc.so.6@@GLIBC_2.2.5',
            }
          : g
      );
      return {
        ...prev,
        printfCalls: callNum,
        activeActor: alreadyResolved ? 'direct' : 'resolver',
        got: nextGot,
        lastEvent: alreadyResolved
          ? `Call #${callNum} to printf(): Direct jump jmp *GOT.PLT[3] → 0x7f99_4410 (1 memory load + jmp, zero ld.so overhead!).`
          : `Call #${callNum} to printf() [LAZY MISS]: app → PLT[1] → GOT.PLT[3] → PLT[0] → _dl_runtime_resolve(link_map, reloc_idx=0) → patches GOT.PLT[3]=0x7f99_4410.`,
        eventTone: alreadyResolved ? 'ok' : 'default',
        revision: prev.revision + 1,
      };
    });
  };

  const callMalloc = () => {
    setState((prev) => {
      if (!prev.started) return prev;
      const callNum = prev.mallocCalls + 1;
      const prov = prev.ldPreload ? 'libmalloc_trace.so (LD_PRELOAD)' : 'libc.so.6@@GLIBC_2.2.5';
      const nextGot = prev.got.map((g, idx) =>
        idx === 3
          ? {
              ...g,
              target: prev.ldPreload ? '0x7f9b_0120 (trace_malloc)' : '0x7f99_9100 (libc malloc)',
              resolved: true,
              provider: prov,
            }
          : g
      );
      return {
        ...prev,
        mallocCalls: callNum,
        activeActor: prev.ldPreload ? 'preload' : 'direct',
        got: nextGot,
        lastEvent: prev.ldPreload
          ? `malloc() interposed via LD_PRELOAD! libmalloc_trace.so logs size, then calls dlsym(RTLD_NEXT, "malloc") to forward to next library in link_map (libc.so.6).`
          : `malloc() resolved to libc.so.6@@GLIBC_2.2.5 (call #${callNum}).`,
        eventTone: prev.ldPreload ? 'ok' : 'default',
        revision: prev.revision + 1,
      };
    });
  };

  const attemptGotOverwrite = () => {
    setState((prev) => {
      if (!prev.started) return prev;
      const isReadOnly = prev.got[2].readOnly;
      if (isReadOnly) {
        return {
          ...prev,
          exploitAttempted: true,
          exploitBlocked: true,
          lastEvent:
            'Exploit write to .got.plt[3] BLOCKED! Because Full RELRO (-Wl,-z,relro,-z,now) remapped .got.plt to R--, the CPU raises SIGSEGV on write.',
          eventTone: 'ok',
          revision: prev.revision + 1,
        };
      }
      const nextGot = prev.got.map((g, idx) =>
        idx === 2 ? { ...g, target: '0xdead_beef (system() hijack!)', resolved: true, provider: 'HIJACKED' } : g
      );
      return {
        ...prev,
        exploitAttempted: true,
        exploitBlocked: false,
        got: nextGot,
        lastEvent:
          'CRITICAL: Partial RELRO left .got.plt RW-! Memory corruption overwrote .got.plt[3] (printf) → next printf(user_str) jumps to attacker payload!',
        eventTone: 'danger',
        revision: prev.revision + 1,
      };
    });
  };

  return (
    <CustomLab
      title="Interactive Lab: GOT/PLT Dynamic Resolver & ELF Section-to-Segment Mapper"
      badge="Toolchain & ABI"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${mode === 'gotplt' ? 'primary' : ''}`}
            onClick={() => setMode('gotplt')}
          >
            <Binary size={13} /> GOT/PLT &amp; RELRO Resolver
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'elfmap' ? 'primary' : ''}`}
            onClick={() => setMode('elfmap')}
          >
            <Layers size={13} /> ELF Sections ↔ Segments
          </button>
        </div>
      }
    >
      <div ref={rootRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
        {mode === 'gotplt' ? (
          <>
            {/* Linker / Environment Config Toggles */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
              <button
                type="button"
                className={`step-btn ${state.bindMode === 'lazy' ? 'active' : ''}`}
                onClick={() => resetWithConfig('lazy', state.ldPreload, state.searchAttr, state.ldLibraryPath)}
              >
                <Unlock size={12} /> Lazy PLT (Partial RELRO)
              </button>
              <button
                type="button"
                className={`step-btn ${state.bindMode === 'bind_now' ? 'active' : ''}`}
                onClick={() => resetWithConfig('bind_now', state.ldPreload, state.searchAttr, state.ldLibraryPath)}
              >
                <Lock size={12} /> BIND_NOW (-Wl,-z,relro,-z,now)
              </button>
              <button
                type="button"
                className={`step-btn ${state.ldPreload ? 'active' : ''}`}
                onClick={() => resetWithConfig(state.bindMode, !state.ldPreload, state.searchAttr, state.ldLibraryPath)}
              >
                LD_PRELOAD: {state.ldPreload ? 'ON' : 'OFF'}
              </button>
              <button
                type="button"
                className="step-btn"
                onClick={() =>
                  resetWithConfig(
                    state.bindMode,
                    state.ldPreload,
                    state.searchAttr === 'runpath' ? 'rpath' : 'runpath',
                    state.ldLibraryPath
                  )
                }
              >
                Tag: {state.searchAttr === 'runpath' ? 'DT_RUNPATH' : 'DT_RPATH'}
              </button>
              <button
                type="button"
                className={`step-btn ${state.ldLibraryPath ? 'active' : ''}`}
                onClick={() => resetWithConfig(state.bindMode, state.ldPreload, state.searchAttr, !state.ldLibraryPath)}
              >
                LD_LIBRARY_PATH: {state.ldLibraryPath ? 'SET' : 'UNSET'}
              </button>
            </div>

            {/* Execution Action Buttons */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
              <button type="button" className="step-btn primary" onClick={runStartup}>
                <Play size={13} /> 1. Run ld.so Startup
              </button>
              <button type="button" className="step-btn" disabled={!state.started} onClick={callPrintf}>
                2. Call printf() ({state.printfCalls}x)
              </button>
              <button type="button" className="step-btn" disabled={!state.started} onClick={callMalloc}>
                3. Call malloc() ({state.mallocCalls}x)
              </button>
              <button type="button" className="step-btn danger-active" disabled={!state.started} onClick={attemptGotOverwrite}>
                <ShieldAlert size={13} /> 4. Test GOT Write Exploit
              </button>
              <button type="button" className="step-btn" onClick={() => resetWithConfig()}>
                <RotateCcw size={13} /> Reset
              </button>
            </div>

            <div
              className={`lab-banner ${
                state.eventTone === 'danger'
                  ? 'lab-banner--danger'
                  : state.eventTone === 'warn'
                  ? 'lab-banner--warn'
                  : state.eventTone === 'ok'
                  ? 'lab-banner--ok'
                  : ''
              }`}
              style={{ fontSize: '0.82rem' }}
            >
              {state.lastEvent}
            </div>

            {/* GOT Table */}
            <div className="panel-box">
              <div className="panel-box-title" style={{ textTransform: 'none', display: 'flex', justifyContent: 'space-between' }}>
                <span>Live .got.plt Table (Process Memory)</span>
                <span className="mono" style={{ textTransform: 'none', color: state.got[2].readOnly ? 'var(--ok)' : 'var(--warn)' }}>
                  Page Perm: {state.got[2].readOnly ? 'R-- (Full RELRO Protected)' : 'RW- (Writable!)'}
                </span>
              </div>
              <table className="state-trace-table">
                <thead>
                  <tr>
                    <th>GOT Slot</th>
                    <th>Symbol</th>
                    <th>Target Address / Stub</th>
                    <th>Resolved Provider</th>
                    <th>Protection</th>
                  </tr>
                </thead>
                <tbody>
                  {state.got.map((entry) => (
                    <tr
                      key={entry.slot}
                      data-got-row="1"
                      className={`state-trace-row ${
                        entry.provider === 'HIJACKED' ? 'fault' : entry.resolved ? 'changed' : ''
                      }`}
                    >
                      <td className="mono" style={{ fontWeight: 700 }}>{entry.slot}</td>
                      <td className="mono">{entry.symbol}</td>
                      <td className="mono" style={{ color: entry.provider === 'HIJACKED' ? 'var(--danger)' : 'var(--text)' }}>
                        {entry.target}
                      </td>
                      <td className="mono" style={{ fontSize: '0.76rem' }}>{entry.provider}</td>
                      <td className="mono" style={{ fontSize: '0.74rem' }}>
                        {entry.readOnly ? (
                          <span style={{ color: 'var(--ok)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                            <ShieldCheck size={12} /> R--
                          </span>
                        ) : (
                          <span style={{ color: 'var(--warn)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                            <Unlock size={12} /> RW-
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <div className="lab-grid-2" style={{ alignItems: 'start' }}>
            {/* Left: Program Headers (Loader View) */}
            <div className="panel-box">
              <div className="panel-box-title" style={{ textTransform: 'none' }}>
                1. Kernel / Loader View (Program Headers <code>readelf -l</code>)
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                {ELF_SEGMENTS.map((seg) => {
                  const isSel = selectedSeg === seg.id;
                  const count = ELF_SECTIONS.filter((s) => s.segId === seg.id).length;
                  return (
                    <button
                      key={seg.id}
                      type="button"
                      onClick={() => setSelectedSeg(seg.id)}
                      style={{
                        textAlign: 'left',
                        padding: '0.5rem 0.6rem',
                        borderRadius: 'var(--radius-sm)',
                        border: `1.5px solid ${isSel ? `var(--${seg.tone})` : 'var(--border)'}`,
                        background: isSel ? `var(--${seg.tone}-soft)` : 'var(--bg-subtle)',
                        cursor: 'pointer',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span className="mono" style={{ fontWeight: 700, fontSize: '0.8rem', color: `var(--${seg.tone})` }}>
                          {seg.type}
                        </span>
                        <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                          {seg.perm} · {count} section(s)
                        </span>
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                        {seg.desc}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Sections (Linker View) */}
            <div className="panel-box">
              <div className="panel-box-title" style={{ textTransform: 'none' }}>
                2. Linker View (Sections <code>readelf -S</code> in Selected Segment)
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                {ELF_SECTIONS.map((sec) => {
                  const active = sec.segId === selectedSeg;
                  const seg = ELF_SEGMENTS.find((s) => s.id === sec.segId)!;
                  return (
                    <div
                      key={sec.id}
                      onClick={() => setSelectedSeg(sec.segId)}
                      style={{
                        padding: '0.4rem 0.55rem',
                        borderRadius: 5,
                        border: `1px solid ${active ? `var(--${seg.tone})` : 'var(--border)'}`,
                        background: active ? `var(--${seg.tone}-soft)` : 'var(--bg-elevated)',
                        opacity: active ? 1 : 0.45,
                        cursor: 'pointer',
                        transition: 'opacity 0.2s ease',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem' }}>
                        <strong className="mono" style={{ color: active ? `var(--${seg.tone})` : 'var(--text)' }}>
                          {sec.name}
                        </strong>
                        <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                          {sec.shType} [{sec.flags}]
                        </span>
                      </div>
                      <div style={{ fontSize: '0.73rem', color: 'var(--text-secondary)', marginTop: '0.12rem' }}>
                        {sec.desc}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </CustomLab>
  );
}
