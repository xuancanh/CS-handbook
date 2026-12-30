import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  RotateCcw,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId =
  | 'pic-got-plt'
  | 'gc-sections-comdat'
  | 'ehframe-lsda-unwind'
  | 'corosplit-halo-cliff';

type Tone = 'neutral' | 'accent' | 'ok' | 'warn' | 'danger' | 'purple';

interface PredictionOption {
  id: string;
  label: string;
}

interface BoxVis {
  id: string;
  label: string;
  sub: string;
  x: number;
  y: number;
  w: number;
  tone: Tone;
}

interface ArrowVis {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  label: string;
  tone: 'ok' | 'warn' | 'danger' | 'accent';
}

interface MetricRow {
  key: string;
  value: string;
  tone?: Tone;
}

interface StepSnapshot {
  ruleBadge: string;
  leftTitle: string;
  boxes: BoxVis[];
  arrows: ArrowVis[];
  rightTitle: string;
  rows: MetricRow[];
  codeLines: string[];
  summary: string;
  bannerTone?: 'normal' | 'ok' | 'warn';
}

interface LinkPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  specLine: string;
  question: string;
  options: PredictionOption[];
  correctOptionId: string;
  steps: [StepSnapshot, StepSnapshot, StepSnapshot, StepSnapshot];
  verdict: string;
}

const STEP_LABELS = [
  '0. Predict',
  '1. Emit Sections / IR',
  '2. Resolve / Lower',
  '3. Runtime & Trade-off',
];

function toneStyle(tone?: Tone) {
  switch (tone) {
    case 'accent':
      return { fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--accent)' };
    case 'ok':
      return { fill: 'var(--ok-soft)', stroke: 'var(--ok)', text: 'var(--ok)' };
    case 'warn':
      return { fill: 'var(--warn-soft)', stroke: 'var(--warn)', text: 'var(--warn)' };
    case 'danger':
      return { fill: 'var(--danger-soft)', stroke: 'var(--danger)', text: 'var(--danger)' };
    case 'purple':
      return { fill: 'var(--purple-soft)', stroke: 'var(--purple)', text: 'var(--purple)' };
    default:
      return { fill: 'var(--bg-elevated)', stroke: 'var(--border-strong)', text: 'var(--text)' };
  }
}

const PRESETS: Record<PresetId, LinkPreset> = {
  'pic-got-plt': {
    id: 'pic-got-plt',
    shortLabel: '1. PIC / GOT / PLT vs -fno-plt',
    title: 'Dynamic Linking: Lazy PLT Binding vs. -fno-plt + RELRO',
    specLine: 'call printf@PLT  vs.  call *printf@GOTPCREL(%rip)',
    question:
      'On the 1st call to `printf()` in a dynamically linked ELF binary with lazy binding, where does `jmp *printf@GOT(%rip)` land?',
    options: [
      {
        id: 'plt0-resolver',
        label: 'Back into the PLT stub -> `_dl_runtime_resolve`, which patches `.got.plt` for future calls',
      },
      {
        id: 'direct-libc',
        label: 'Directly into `libc.so` `printf` because the static linker pre-fills ASLR addresses',
      },
      {
        id: 'kernel-trap',
        label: 'Raises `SIGSEGV` so the Linux kernel patches `.text` instructions in-place',
      },
    ],
    correctOptionId: 'plt0-resolver',
    steps: [
      {
        ruleBadge: 'Step 0 · Predict initial state of .got.plt slot before first call',
        leftTitle: 'SHARED LIBRARY CALL PATH',
        boxes: [
          { id: 'caller', label: '.text: call', sub: 'printf@PLT', x: 32, y: 54, w: 128, tone: 'accent' },
          { id: 'plt', label: '.plt stub', sub: 'jmp *GOT[3]', x: 208, y: 54, w: 138, tone: 'warn' },
          { id: 'got', label: '.got.plt[3]', sub: 'Initial: PLT+6', x: 32, y: 190, w: 128, tone: 'warn' },
          { id: 'dl', label: 'ld.so resolver', sub: 'Not yet resolved', x: 208, y: 190, w: 138, tone: 'neutral' },
        ],
        arrows: [
          { fromX: 160, fromY: 82, toX: 206, toY: 82, label: 'call', tone: 'accent' },
        ],
        rightTitle: 'RELOCATION & PIC INVARIANTS',
        rows: [
          { key: '.text RO?', value: 'Read-only & shared across processes', tone: 'ok' },
          { key: 'ASLR Base', value: 'libc.so load addr unknown at link time', tone: 'warn' },
          { key: '.got.plt[3]', value: 'Pre-filled to push-index inside PLT!', tone: 'warn' },
          { key: 'Predict', value: 'What happens on Call #1 vs Call #2?', tone: 'purple' },
        ],
        codeLines: [
          'caller:   call  printf@PLT       ; RIP-relative offset',
          'printf@PLT:',
          '          jmp   *GOT[3](%rip)    ; 1st time jumps to next line!',
          '          pushq $reloc_idx       ; -> jumps to PLT[0] -> ld.so',
        ],
        summary:
          'Predict first! Because `.text` is read-only and `libc.so` moves under ASLR, `call printf` cannot patch `.text`. How does the first call resolve `printf`?',
      },
      {
        ruleBadge: 'Step 1 · Call #1 enters PLT -> pushes reloc_idx -> _dl_runtime_resolve',
        leftTitle: 'CALL #1: LAZY RESOLVER SLOW PATH',
        boxes: [
          { id: 'plt', label: '.plt stub', sub: 'push $3; jmp PLT0', x: 32, y: 54, w: 138, tone: 'warn' },
          { id: 'dl', label: 'ld.so resolve', sub: 'Lookup "printf"', x: 210, y: 54, w: 138, tone: 'danger' },
          { id: 'got', label: '.got.plt[3]', sub: 'PATCHED -> libc!', x: 210, y: 190, w: 138, tone: 'ok' },
          { id: 'libc', label: 'libc.so printf', sub: 'Executes target', x: 32, y: 190, w: 138, tone: 'ok' },
        ],
        arrows: [
          { fromX: 170, fromY: 82, toX: 208, toY: 82, label: 'slow path', tone: 'danger' },
          { fromX: 279, fromY: 112, toX: 279, toY: 188, label: 'writes addr', tone: 'ok' },
          { fromX: 208, fromY: 218, toX: 172, toY: 218, label: 'tail jmp', tone: 'ok' },
        ],
        rightTitle: 'FIRST-CALL OVERHEAD & RELRO',
        rows: [
          { key: 'Cost (Call 1)', value: '~500-2000 cycles (symbol hash lookup)', tone: 'danger' },
          { key: 'GOT Write', value: '.got.plt[3] = &libc_printf', tone: 'ok' },
          { key: 'Security Risk', value: '.got.plt MUST stay RW (hijack target!)', tone: 'danger' },
          { key: 'Next Calls', value: 'Call #2 skips ld.so completely', tone: 'ok' },
        ],
        codeLines: [
          '// _dl_runtime_resolve saves caller regs, looks up "printf",',
          '// writes real ASLR address into writable .got.plt[3],',
          '// and tail-jumps to libc printf!',
        ],
        summary:
          'On the first invocation, the PLT stub falls through to `_dl_runtime_resolve`, which resolves `"printf"` and overwrites `.got.plt[3]` with the true ASLR address.',
        bannerTone: 'warn',
      },
      {
        ruleBadge: 'Step 2 · Call #2 takes 1 indirect jump via patched .got.plt[3]',
        leftTitle: 'CALL #2: WARM PLT FAST PATH (2 JUMPS)',
        boxes: [
          { id: 'caller', label: '.text: call', sub: 'printf@PLT', x: 32, y: 54, w: 128, tone: 'accent' },
          { id: 'plt', label: '.plt stub', sub: 'jmp *GOT[3]', x: 208, y: 54, w: 138, tone: 'accent' },
          { id: 'got', label: '.got.plt[3]', sub: '0x7f..printf', x: 208, y: 190, w: 138, tone: 'ok' },
          { id: 'libc', label: 'libc.so printf', sub: 'Direct entry', x: 32, y: 190, w: 128, tone: 'ok' },
        ],
        arrows: [
          { fromX: 160, fromY: 82, toX: 206, toY: 82, label: '1. call', tone: 'accent' },
          { fromX: 277, fromY: 112, toX: 277, toY: 188, label: '2. jmp *GOT', tone: 'ok' },
          { fromX: 206, fromY: 218, toX: 162, toY: 218, label: 'target', tone: 'ok' },
        ],
        rightTitle: 'REMAINING PLT PENALTY',
        rows: [
          { key: 'Control Flow', value: 'call PLT -> indirect jmp *GOT (2 hops)', tone: 'warn' },
          { key: 'I-Cache / BTB', value: 'Extra 16B PLT stub + extra BTB entry', tone: 'warn' },
          { key: 'Lazy GOT', value: 'Still writable at runtime unless BIND_NOW', tone: 'danger' },
          { key: 'Modern Fix', value: 'Use `-fno-plt` + `-Wl,-z,relro,-z,now`', tone: 'ok' },
        ],
        codeLines: [
          '// Warm call still hops through the PLT trampoline:',
          '// call printf@PLT -> jmp *GOT[3](%rip) -> libc::printf',
          '// Two branch predictor entries consumed per external function!',
        ],
        summary:
          'Even after lazy resolution, every PLT call pays an extra direct jump into the `.plt` stub before the indirect jump through `.got.plt`.',
      },
      {
        ruleBadge: 'Step 3 · -fno-plt + Full RELRO: 1 indirect call + Read-Only GOT!',
        leftTitle: '-fno-plt + FULL RELRO (BIND_NOW)',
        boxes: [
          { id: 'caller', label: '.text: call', sub: '*printf@GOTPCREL', x: 28, y: 66, w: 148, tone: 'ok' },
          { id: 'got', label: '.got (READ-ONLY)', sub: 'Resolved at exec', x: 212, y: 66, w: 142, tone: 'ok' },
          { id: 'libc', label: 'libc.so printf', sub: '1 hop, 0 PLT!', x: 118, y: 192, w: 148, tone: 'ok' },
        ],
        arrows: [
          { fromX: 176, fromY: 94, toX: 210, toY: 94, label: '1-hop call*', tone: 'ok' },
          { fromX: 283, fromY: 124, toX: 212, toY: 190, label: 'direct target', tone: 'ok' },
        ],
        rightTitle: '-fno-plt + RELRO WINS',
        rows: [
          { key: 'Instruction', value: '`call *printf@GOTPCREL(%rip)` (1 hop)', tone: 'ok' },
          { key: 'PLT Stub', value: 'Eliminated (saves .plt size & BTB slots)', tone: 'ok' },
          { key: 'Full RELRO', value: 'ld.so binds at startup, then `mprotect RO`', tone: 'ok' },
          { key: 'Trade-off', value: 'Slightly slower process startup if 10K+ syms', tone: 'warn' },
        ],
        codeLines: [
          'clang -O2 -fPIC -fno-plt -Wl,-z,relro,-z,now app.c -o app',
          '// Result: 1-hop `call *GOT(%rip)`, zero PLT stubs, RO GOT!',
        ],
        summary:
          '`-fno-plt` removes the PLT trampoline via a single memory-indirect `call *printf@GOTPCREL(%rip)`, and Full RELRO hardens the GOT as read-only before `main()` runs.',
        bannerTone: 'ok',
      },
    ],
    verdict: 'Lazy PLT binding uses `.got.plt` initially pointing back to the PLT stub to invoke `_dl_runtime_resolve`; `-fno-plt` + Full RELRO drops the PLT hop and locks the GOT read-only.',
  },
  'gc-sections-comdat': {
    id: 'gc-sections-comdat',
    shortLabel: '2. --gc-sections & COMDAT',
    title: 'Dead-Section GC, COMDAT Deduplication & lld/mold Parallel Link',
    specLine: '-ffunction-sections -Wl,--gc-sections  +  SHT_GROUP COMDAT',
    question:
      'Why does `-Wl,--gc-sections` fail to strip an unused helper function `dead_fn()` if you compile WITHOUT `-ffunction-sections`?',
    options: [
      {
        id: 'whole-text-atom',
        label: 'Without `-ffunction-sections`, all functions share one monolithic `.text` section so live `main` keeps `dead_fn` alive',
      },
      {
        id: 'comdat-pins',
        label: 'Every static function automatically enters a `COMDAT` group pinned by `_start`',
      },
      {
        id: 'lld-disables',
        label: '`lld` and `mold` ignore `--gc-sections` during parallel symbol resolution',
      },
    ],
    correctOptionId: 'whole-text-atom',
    steps: [
      {
        ruleBadge: 'Step 0 · Monolithic .text vs. per-function sections + COMDAT groups',
        leftTitle: 'INPUT OBJECT SECTIONS (a.o & b.o)',
        boxes: [
          { id: 'main', label: '.text.main', sub: 'Root (_start)', x: 28, y: 54, w: 142, tone: 'ok' },
          { id: 'dead', label: '.text.dead_fn', sub: '0 incoming edges', x: 28, y: 188, w: 142, tone: 'danger' },
          { id: 'vec1', label: 'a.o COMDAT', sub: 'Vec<int>::push', x: 208, y: 54, w: 146, tone: 'accent' },
          { id: 'vec2', label: 'b.o COMDAT', sub: 'Vec<int>::push (dup)', x: 208, y: 188, w: 146, tone: 'warn' },
        ],
        arrows: [
          { fromX: 170, fromY: 82, toX: 206, toY: 82, label: 'calls', tone: 'ok' },
        ],
        rightTitle: 'SECTION GC GRAPH UNIT',
        rows: [
          { key: 'GC Atom', value: 'ELF Section (not symbol!)', tone: 'accent' },
          { key: 'Without Flag', value: '1 giant `.text` per `.o` file', tone: 'danger' },
          { key: 'With Flag', value: '`-ffunction-sections` -> `.text.<fn>`', tone: 'ok' },
          { key: 'COMDAT', value: 'Duplicate template instantiations', tone: 'warn' },
        ],
        codeLines: [
          '// Compile with: -ffunction-sections -fdata-sections',
          '// Every function gets its own ELF section (.text.main, .text.dead_fn)',
          '// C++ templates emit SHT_GROUP (COMDAT) signature sections.',
        ],
        summary:
          'Predict first! Linker GC operates at the granularity of ELF sections, not individual symbols inside a merged `.text`.',
      },
      {
        ruleBadge: 'Step 1 · COMDAT / ODR Deduplication drops duplicate template groups',
        leftTitle: 'COMDAT DEDUP (KEEP FIRST, DROP DUPS)',
        boxes: [
          { id: 'main', label: '.text.main', sub: 'Root live', x: 28, y: 54, w: 142, tone: 'ok' },
          { id: 'dead', label: '.text.dead_fn', sub: 'Unreachable', x: 28, y: 188, w: 142, tone: 'danger' },
          { id: 'vec1', label: 'a.o Vec::push', sub: 'KEPT (winner)', x: 208, y: 54, w: 146, tone: 'ok' },
          { id: 'vec2', label: 'b.o Vec::push', sub: 'DISCARDED!', x: 208, y: 188, w: 146, tone: 'neutral' },
        ],
        arrows: [
          { fromX: 170, fromY: 82, toX: 206, toY: 82, label: 'reloc -> a.o', tone: 'ok' },
        ],
        rightTitle: 'ODR VIOLATION HAZARD',
        rows: [
          { key: 'COMDAT Rule', value: 'Linker keeps 1st group matching signature', tone: 'accent' },
          { key: 'Size Savings', value: 'Avoids 100x copies of std::vector', tone: 'ok' },
          { key: 'Silent ODR Bug', value: 'If a.o & b.o used different -D flags -> UB!', tone: 'danger' },
          { key: 'Next Step', value: 'Mark-Sweep GC from entry roots', tone: 'ok' },
        ],
        codeLines: [
          '// Linker sees group signature `_ZN3VecIiE4pushEi`:',
          '// Keeps a.o copy, discards b.o copy, redirects relocs.',
          '// WARNING: Silent miscompile if ODR definitions differed!',
        ],
        summary:
          'COMDAT deduplication merges identical C++ template/inline instantiations across `.o` files—assuming the One Definition Rule (ODR) holds.',
      },
      {
        ruleBadge: 'Step 2 · Mark-Sweep Reachability from `_start` & exported dynamic symbols',
        leftTitle: 'MARK-SWEEP REACHABILITY GRAPH',
        boxes: [
          { id: 'root', label: '_start / main', sub: 'MARKED LIVE', x: 28, y: 54, w: 142, tone: 'ok' },
          { id: 'vec1', label: '.text.Vec::push', sub: 'MARKED LIVE', x: 208, y: 54, w: 146, tone: 'ok' },
          { id: 'dead', label: '.text.dead_fn', sub: 'SWEPT (0 bytes)', x: 118, y: 188, w: 148, tone: 'danger' },
        ],
        arrows: [
          { fromX: 170, fromY: 82, toX: 206, toY: 82, label: 'reloc mark', tone: 'ok' },
        ],
        rightTitle: 'GC-SECTIONS EDGE CASES',
        rows: [
          { key: 'Roots', value: '_start, .init_array, --export-dynamic', tone: 'accent' },
          { key: 'Reachable', value: 'BFS/DFS along `.rela.*` section edges', tone: 'ok' },
          { key: 'Swept', value: '`.text.dead_fn` + its `.eh_frame` FDE!', tone: 'ok' },
          { key: 'Trap', value: 'Missing `SHF_GNU_RETAIN` can drop custom hooks', tone: 'warn' },
        ],
        codeLines: [
          'ld.lld --gc-sections --print-gc-sections a.o b.o -o app',
          '// removing unused section a.o:(.text.dead_fn)',
        ],
        summary:
          'Mark-sweep traces relocation edges from `_start` and `.init_array` roots, discarding unreachable `.text.*` sections and shrinking final binary size.',
      },
      {
        ruleBadge: 'Step 3 · Parallel Linkers (lld / mold): Concurrent Tables & Parallel Relocs',
        leftTitle: 'MOLD / LLD PARALLEL LINK ARCHITECTURE',
        boxes: [
          { id: 'parse', label: 'Parallel Parse', sub: 'All .o in T threads', x: 26, y: 54, w: 146, tone: 'accent' },
          { id: 'sym', label: 'Concurrent Map', sub: 'Lock-free symbol tab', x: 206, y: 54, w: 148, tone: 'ok' },
          { id: 'rel', label: 'Parallel Patch', sub: 'Copy-on-write mmap', x: 112, y: 188, w: 162, tone: 'ok' },
        ],
        arrows: [
          { fromX: 172, fromY: 82, toX: 204, toY: 82, label: 'insert', tone: 'accent' },
          { fromX: 280, fromY: 112, toX: 214, toY: 186, label: 'emit', tone: 'ok' },
        ],
        rightTitle: 'LINK SPEEDUP COMPARISON',
        rows: [
          { key: 'GNU ld.bfd', value: 'Single-threaded, ~18s on 2 GiB binary', tone: 'danger' },
          { key: 'LLVM lld', value: 'Parallel sections/relocs, ~2.8s', tone: 'accent' },
          { key: 'mold', value: 'Lock-free concurrent map + CoW, ~0.8s', tone: 'ok' },
          { key: 'ICF Bonus', value: '`--icf=safe` folds identical machine code', tone: 'ok' },
        ],
        codeLines: [
          'clang++ -fuse-ld=mold -ffunction-sections -Wl,--gc-sections -Wl,--icf=safe ...',
          '// Fast parallel link + dead-section GC + Identical Code Folding!',
        ],
        summary:
          'Parallel linkers like `lld` and `mold` replace serial symbol resolution with concurrent hash tables and multi-threaded relocation patching—slashing link times by 5–20x.',
        bannerTone: 'ok',
      },
    ],
    verdict: 'Linker `--gc-sections` works per ELF section: without `-ffunction-sections`, live functions in `.text` pin dead neighbors.',
  },
  'ehframe-lsda-unwind': {
    id: 'ehframe-lsda-unwind',
    shortLabel: '3. .eh_frame & LSDA Unwind',
    title: 'Itanium C++ ABI Two-Phase Unwinding & .eh_frame Cost',
    specLine: 'throw Err{};  ->  _Unwind_RaiseException (Phase 1 Search + Phase 2 Cleanup)',
    question:
      'Why does C++ "zero-cost" exception handling execute zero extra instructions on the `try` non-throw path, yet inflate binary size and take microseconds when thrown?',
    options: [
      {
        id: 'pc-tables-dwarf',
        label: 'PC-to-stack/handler maps sit off-line in `.eh_frame` + LSDA; throwing binary-searches FDEs and interprets DWARF CFI twice',
      },
      {
        id: 'setjmp-longjmp',
        label: 'The compiler inserts `setjmp` buffers on every `try` entry and `longjmp` on `throw`',
      },
      {
        id: 'eh-free-throw',
        label: 'Exceptions execute in 1 cycle on both happy and throw paths via hardware shadow registers',
      },
    ],
    correctOptionId: 'pc-tables-dwarf',
    steps: [
      {
        ruleBadge: 'Step 0 · Happy path inside `try { work(); }` executes zero setup ops',
        leftTitle: 'RUNTIME CODE vs. OFFLINE TABLES',
        boxes: [
          { id: 'txt', label: '.text: work()', sub: '0 try-enter instrs!', x: 28, y: 54, w: 146, tone: 'ok' },
          { id: 'eh', label: '.eh_frame (FDE)', sub: 'PC -> CFA/Reg rules', x: 206, y: 54, w: 148, tone: 'accent' },
          { id: 'lsda', label: '.gcc_except_table', sub: 'LSDA: callsite->pad', x: 112, y: 188, w: 162, tone: 'warn' },
        ],
        arrows: [
          { fromX: 174, fromY: 82, toX: 204, toY: 82, label: 'PC range', tone: 'accent' },
          { fromX: 280, fromY: 112, toX: 214, toY: 186, label: 'personality', tone: 'warn' },
        ],
        rightTitle: 'TABLE LAYOUT (10-25% BLOAT)',
        rows: [
          { key: 'Happy Path', value: '0 extra instructions on `try` entry', tone: 'ok' },
          { key: '.eh_frame', value: 'DWARF CFI bytecode restoring SP & callee regs', tone: 'accent' },
          { key: 'LSDA', value: 'Call-site table -> Landing Pad + TypeInfo', tone: 'warn' },
          { key: 'Predict', value: 'What happens during `throw Err{}`?', tone: 'purple' },
        ],
        codeLines: [
          'void outer() { try { mid(); } catch (Err &e) { handle(e); } }',
          'void mid()   { Guard g; inner(); } // ~Guard() needs cleanup!',
          'void inner() { throw Err{}; }      // -> __cxa_throw()',
        ],
        summary:
          'Predict first! The happy path pays zero runtime instructions on `try` entry because all frame-unwinding metadata lives off-line in `.eh_frame` and LSDA.',
      },
      {
        ruleBadge: 'Step 1 · Phase 1 (Search): Find matching `catch` without running destructors',
        leftTitle: 'PHASE 1: SEARCH STACK (READ-ONLY)',
        boxes: [
          { id: 'f1', label: 'inner() FDE', sub: 'No catch -> step up', x: 28, y: 54, w: 146, tone: 'warn' },
          { id: 'f2', label: 'mid() FDE', sub: 'Cleanup only -> skip', x: 206, y: 54, w: 148, tone: 'warn' },
          { id: 'f3', label: 'outer() LSDA', sub: 'MATCH catch(Err)!', x: 112, y: 188, w: 162, tone: 'ok' },
        ],
        arrows: [
          { fromX: 174, fromY: 82, toX: 204, toY: 82, label: 'unwind PC', tone: 'warn' },
          { fromX: 280, fromY: 112, toX: 214, toY: 186, label: 'unwind PC', tone: 'ok' },
        ],
        rightTitle: 'PHASE 1 WORKLOAD',
        rows: [
          { key: 'Binary Search', value: 'Finds FDE for each return PC in .eh_frame', tone: 'warn' },
          { key: 'DWARF Eval', value: 'Interprets CFI bytecode to virtualize regs', tone: 'warn' },
          { key: 'Personality', value: '`__gxx_personality_v0` checks LSDA types', tone: 'accent' },
          { key: 'No Catch?', value: 'Calls `std::terminate()` BEFORE destructors!', tone: 'danger' },
        ],
        codeLines: [
          '// Phase 1 inspects frames top-down without modifying stack:',
          '// inner: no handler -> mid: cleanup-only (continue) -> outer: catch(Err) MATCH!',
          '// Records target frame SP & stops Phase 1.',
        ],
        summary:
          'Phase 1 walks frames non-destructively to confirm a matching `catch` exists (preserving crash state for `std::terminate` if uncaught!).',
      },
      {
        ruleBadge: 'Step 2 · Phase 2 (Cleanup): Re-walk stack executing destructors -> catch pad',
        leftTitle: 'PHASE 2: CLEANUP & LANDING PADS',
        boxes: [
          { id: 'f1', label: 'inner() frame', sub: 'Popped', x: 28, y: 54, w: 138, tone: 'neutral' },
          { id: 'f2', label: 'mid() LandingPad', sub: 'Runs ~Guard(); Resume', x: 198, y: 54, w: 158, tone: 'warn' },
          { id: 'f3', label: 'outer() CatchPad', sub: 'Enters catch(Err&)', x: 112, y: 188, w: 162, tone: 'ok' },
        ],
        arrows: [
          { fromX: 166, fromY: 82, toX: 196, toY: 82, label: 'jump pad', tone: 'warn' },
          { fromX: 277, fromY: 112, toX: 214, toY: 186, label: '_Unwind_Resume', tone: 'ok' },
        ],
        rightTitle: 'WHY THROW COSTS MICROSECONDS',
        rows: [
          { key: '2x Stack Walk', value: 'Phase 1 Search + Phase 2 Cleanup', tone: 'danger' },
          { key: 'Global Lock', value: '`dl_iterate_phdr` lock in older glibc!', tone: 'danger' },
          { key: 'Cold Cache', value: '.eh_frame pages faulted from disk/DRAM', tone: 'warn' },
          { key: 'Total Latency', value: '~1,500 - 10,000 ns per `throw`!', tone: 'danger' },
        ],
        codeLines: [
          '// Phase 2 jumps to mid()\'s landing pad -> ~Guard() runs,',
          '// then calls `_Unwind_Resume` to reach outer()\'s catch block!',
        ],
        summary:
          'Phase 2 re-walks frames from `throw` down to `outer()`, restoring callee-saved registers and transferring control to each `~Guard()` cleanup landing pad.',
        bannerTone: 'warn',
      },
      {
        ruleBadge: 'Step 3 · Production Trade-off: -fno-exceptions vs. SFrame Unwinding',
        leftTitle: 'UNWIND BLOAT VS. -fno-exceptions / SFRAME',
        boxes: [
          { id: 'cpp', label: 'C++ Exceptions', sub: '+15% .eh_frame+LSDA', x: 28, y: 54, w: 148, tone: 'warn' },
          { id: 'noex', label: '-fno-exceptions', sub: 'Result<T,E> / Status', x: 206, y: 54, w: 148, tone: 'ok' },
          { id: 'sf', label: 'SOTA: .sframe', sub: 'O(1) flat stack rows', x: 112, y: 188, w: 162, tone: 'accent' },
        ],
        arrows: [
          { fromX: 176, fromY: 82, toX: 204, toY: 82, label: 'strip LSDA', tone: 'ok' },
          { fromX: 102, fromY: 112, toX: 170, toY: 186, label: 'replaces DWARF', tone: 'accent' },
        ],
        rightTitle: 'STAFF DESIGN GUIDANCE',
        rows: [
          { key: '-fno-exceptions', value: 'Drops LSDA + unlocks code motion/tail calls', tone: 'ok' },
          { key: '-fno-asynchronous', value: 'Or `-fno-unwind-tables` if no unwind/perf', tone: 'accent' },
          { key: '.sframe (2024+)', value: 'Fixed-layout stack unwind without FP/DWARF', tone: 'ok' },
          { key: 'Golden Rule', value: 'Never use exceptions for expected control flow', tone: 'warn' },
        ],
        codeLines: [
          '// Hot error paths use expected<T, Err> / StatusOr<T>;',
          '// Embedded/kernel/LLVM itself build with `-fno-exceptions`!',
        ],
        summary:
          '"Zero-cost" means zero instructions on the happy path—at the price of `.eh_frame`/LSDA size bloat, restricted code motion, and microsecond throw latency.',
        bannerTone: 'ok',
      },
    ],
    verdict: 'Itanium C++ ABI stores PC-to-CFA/landing-pad maps offline in `.eh_frame` + LSDA; throwing runs two stack walks interpreting DWARF CFI.',
  },
  'corosplit-halo-cliff': {
    id: 'corosplit-halo-cliff',
    shortLabel: '4. CoroSplit & HALO Cliff',
    title: 'LLVM CoroSplit State Machine & HALO Heap-Elision Cliffs',
    specLine: 'task<int> f(int x) { int y = co_await g(); co_return x + y; }',
    question:
      'What forces LLVM `CoroSplit` to allocate the coroutine frame `{resume_fn, state, x}` on the heap via `operator new`, and when can HALO elide it?',
    options: [
      {
        id: 'halo-lifetime',
        label: 'Cross-suspension locals live in a coroutine frame; HALO stack-promotes it ONLY if lifetime fits inside the caller without escaping',
      },
      {
        id: 'os-stack',
        label: 'C++20 stackless coroutines allocate a 2 MiB OS thread stack per `co_await`',
      },
      {
        id: 'always-elided',
        label: 'HALO elides heap allocation even when `coroutine_handle` is pushed into a global `epoll` queue',
      },
    ],
    correctOptionId: 'halo-lifetime',
    steps: [
      {
        ruleBadge: 'Step 0 · Coroutine `f(x)` suspends across `co_await`—stack frame cannot survive!',
        leftTitle: 'SOURCE COROUTINE BEFORE COROSPLIT',
        boxes: [
          { id: 'f', label: 'task<int> f(x)', sub: 'Live across suspend: x', x: 28, y: 54, w: 148, tone: 'accent' },
          { id: 'await', label: 'co_await g()', sub: 'Returns to caller!', x: 206, y: 54, w: 148, tone: 'warn' },
          { id: 'frame', label: 'Coro Frame ?', sub: 'Heap vs HALO Stack', x: 112, y: 188, w: 162, tone: 'purple' },
        ],
        arrows: [
          { fromX: 176, fromY: 82, toX: 204, toY: 82, label: 'suspends', tone: 'warn' },
          { fromX: 102, fromY: 112, toX: 170, toY: 186, label: 'spills x', tone: 'accent' },
        ],
        rightTitle: 'STACKLESS COROUTINE PROBLEM',
        rows: [
          { key: 'Live Across', value: '`x` is needed AFTER `co_await g()` resumes', tone: 'accent' },
          { key: 'Caller Stack', value: '`f()` returns on suspend -> stack pops!', tone: 'danger' },
          { key: 'LLVM Intrinsic', value: '`@llvm.coro.begin` / `@llvm.coro.suspend`', tone: 'purple' },
          { key: 'Predict', value: 'Where does `x` live, and when is heap elided?', tone: 'warn' },
        ],
        codeLines: [
          'task<int> f(int x) {',
          '  int y = co_await g();  // Suspend point #1: x is live!',
          '  co_return x + y;',
          '}',
        ],
        summary:
          'Predict first! Because a stackless coroutine returns to its caller when suspending, variables live across `co_await` cannot remain on `f()`\'s ephemeral stack frame.',
      },
      {
        ruleBadge: 'Step 1 · LLVM CoroSplit outlines `f.resume()` + builds state struct',
        leftTitle: 'COROSPLIT STATE MACHINE LOWERING',
        boxes: [
          { id: 'hdr', label: 'CoroFrame (32B)', sub: '{resume,destroy,idx,x}', x: 28, y: 54, w: 156, tone: 'accent' },
          { id: 'ramp', label: 'f(x) Ramp Fn', sub: 'Alloc + init + start', x: 208, y: 54, w: 146, tone: 'ok' },
          { id: 'res', label: 'f.resume(frame)', sub: 'switch(idx): case 1', x: 112, y: 188, w: 162, tone: 'ok' },
        ],
        arrows: [
          { fromX: 206, fromY: 82, toX: 186, toY: 82, label: 'allocs', tone: 'accent' },
          { fromX: 106, fromY: 112, toX: 170, toY: 186, label: 'state ptr', tone: 'ok' },
        ],
        rightTitle: 'GENERATED COROUTINE FRAME',
        rows: [
          { key: 'Slot 0-15B', value: 'void (*resume)(frame*); void (*destroy)', tone: 'accent' },
          { key: 'Slot 16B', value: 'uint8_t suspend_idx (0, 1, ...)', tone: 'ok' },
          { key: 'Slot 20B', value: 'int x (spilled cross-suspend local)', tone: 'warn' },
          { key: 'Default Alloc', value: '`operator new(32)` unless HALO fires!', tone: 'danger' },
        ],
        codeLines: [
          'struct f_frame { void (*resume)(void*); void (*destroy)(void*); int idx; int x; };',
          '// Ramp f(x) runs until first suspend; f.resume() jumps to `case 1`!',
        ],
        summary:
          '`LLVM CoroSplit` splits `f()` into a Ramp function, a `f.resume()` switch state machine, and a compact frame struct holding cross-suspend locals (`x`).',
      },
      {
        ruleBadge: 'Step 2 · HALO Success vs. Heap-Elision Cliff',
        leftTitle: 'HALO STACK PROMOTION VS. ESCAPE CLIFF',
        boxes: [
          { id: 'sync', label: 'sync_wait(f(5))', sub: 'Inline Ramp -> HALO!', x: 28, y: 54, w: 152, tone: 'ok' },
          { id: 'alloca', label: 'Caller alloca', sub: '0 heap mallocs!', x: 206, y: 54, w: 148, tone: 'ok' },
          { id: 'cliff', label: 'HALO Cliff!', sub: 'Vector / virtual -> new', x: 112, y: 188, w: 162, tone: 'danger' },
        ],
        arrows: [
          { fromX: 180, fromY: 82, toX: 204, toY: 82, label: 'elides new', tone: 'ok' },
          { fromX: 105, fromY: 112, toX: 170, toY: 186, label: 'if escapes', tone: 'danger' },
        ],
        rightTitle: 'WHEN HALO FIRES VS. FAILS',
        rows: [
          { key: 'HALO Fires', value: 'Caller inlines Ramp + proves destroy before ret', tone: 'ok' },
          { key: 'Cliff #1', value: 'No inlining (separate TU without ThinLTO)', tone: 'danger' },
          { key: 'Cliff #2', value: 'Storing `task` in `std::vector` or epoll queue', tone: 'danger' },
          { key: 'Cliff #3', value: 'Loop creating `N` tasks -> dynamic lifetime!', tone: 'warn' },
        ],
        codeLines: [
          '// HALO succeeds: int r = sync_wait(f(5));  // frame = stack alloca!',
          '// HALO FAILS:   tasks.push_back(f(5));    // escapes -> operator new!',
        ],
        summary:
          'HALO replaces `coro.alloc` with a caller stack `alloca` ONLY when the ramp is inlined and escape analysis proves `coro.destroy` completes before the caller returns!',
        bannerTone: 'warn',
      },
      {
        ruleBadge: 'Step 3 · Symmetric Transfer (musttail): O(1) Stack Across Chained co_awaits',
        leftTitle: 'SYMMETRIC TRANSFER (`musttail` RETURN)',
        boxes: [
          { id: 'c1', label: 'coro_A.resume', sub: 'await_suspend()', x: 28, y: 66, w: 144, tone: 'accent' },
          { id: 'c2', label: 'coro_B.resume', sub: 'musttail jmp!', x: 208, y: 66, w: 144, tone: 'ok' },
          { id: 'stk', label: '1 Stack Frame', sub: 'O(1) stack depth!', x: 112, y: 192, w: 162, tone: 'ok' },
        ],
        arrows: [
          { fromX: 172, fromY: 94, toX: 206, toY: 94, label: 'tail-call', tone: 'ok' },
          { fromX: 280, fromY: 124, toX: 214, toY: 190, label: 'reuses RSP', tone: 'ok' },
        ],
        rightTitle: 'WHY SYMMETRIC TRANSFER MATTERS',
        rows: [
          { key: 'Naive Resume', value: 'A calls B.resume() -> B calls A -> stack O(N)!', tone: 'danger' },
          { key: 'Sym Transfer', value: 'Returns `coroutine_handle<>` -> `jmp` tailcall', tone: 'ok' },
          { key: 'Stack Depth', value: 'Constant O(1) even for 1,000,000 hops', tone: 'ok' },
          { key: 'ABI Guard', value: 'All `.resume()` share uniform `void(void*)` ABI', tone: 'accent' },
        ],
        codeLines: [
          'std::coroutine_handle<> await_suspend(std::coroutine_handle<> h) noexcept {',
          '  return next_coro; // Lowered to `musttail call next.resume` (jmp)!',
          '}',
        ],
        summary:
          'Symmetric transfer lets `await_suspend` return the next `coroutine_handle<>` so LLVM emits a `musttail` jump—eliminating recursive stack overflow across chained `co_await` loops.',
        bannerTone: 'ok',
      },
    ],
    verdict: 'LLVM `CoroSplit` turns coroutines into `{resume, destroy, idx, locals}` frames; HALO elides heap `new` when local & inlined, and symmetric transfer uses `musttail` jumps for O(1) stack.',
  },
};

export function LinkingCoroLoweringLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('pic-got-plt');
  const [step, setStep] = useState(0);
  const [prediction, setPrediction] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];
  const current = preset.steps[step];
  const isFinal = step === preset.steps.length - 1;
  const predictionMatched = prediction === preset.correctOptionId;

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        containerRef.current.querySelectorAll('.link-lab-anim'),
        { opacity: 0.35, y: 6 },
        { opacity: 1, y: 0, duration: 0.25, stagger: 0.03, ease: 'power2.out' },
      );
    },
    { dependencies: [presetId, step, reducedMotion], scope: containerRef },
  );

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  return (
    <CustomLab
      title="ELF Linking, PIC/GOT/PLT, .eh_frame Unwind & Coroutine Lowering Simulator"
      badge="Interactive Lab · POE"
      actions={
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          <button
            type="button"
            className="step-btn"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="slide-counter">
            {step + 1} / {preset.steps.length}
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={step === preset.steps.length - 1}
            onClick={() => setStep((s) => Math.min(preset.steps.length - 1, s + 1))}
          >
            Next <ChevronRight size={14} />
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setStep(0);
              setPrediction(null);
            }}
            title="Reset preset"
          >
            <RotateCcw size={13} />
          </button>
        </div>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
          {(Object.keys(PRESETS) as PresetId[]).map((id) => (
            <button
              key={id}
              type="button"
              className={`step-btn ${presetId === id ? 'active' : ''}`}
              onClick={() => selectPreset(id)}
            >
              {PRESETS[id].shortLabel}
            </button>
          ))}
        </div>

        <div className="step-pills">
          {STEP_LABELS.map((lbl, idx) => (
            <button
              key={lbl}
              type="button"
              className={`step-pill ${step === idx ? 'active' : ''}`}
              onClick={() => setStep(idx)}
            >
              {lbl}
            </button>
          ))}
        </div>

        <div className="panel-box" style={{ padding: '0.6rem 0.85rem', background: 'var(--bg-subtle)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.45rem', fontSize: '0.82rem' }}>
            <HelpCircle size={14} style={{ color: 'var(--accent)', flexShrink: 0 }} />
            <strong>Predict before stepping:</strong>
            <span>{preset.question}</span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {preset.options.map((opt) => {
              const selected = prediction === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  className={`step-btn ${selected ? 'active' : ''}`}
                  onClick={() => setPrediction(opt.id)}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.35rem', fontSize: '0.76rem' }}>
            <strong className="mono">{preset.title}</strong>
            <span className="mono" style={{ color: 'var(--text-muted)' }}>
              {preset.specLine}
            </span>
          </div>

          <svg
            viewBox="0 0 840 330"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
            role="img"
            aria-label={`Interactive linking, unwinding, and coroutine lowering diagram for ${preset.title}`}
          >
            <defs>
              <marker id="link-lab-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="link-lab-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
              </marker>
              <marker id="link-lab-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
              <marker id="link-lab-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
            </defs>

            <rect
              x={14}
              y={10}
              width={368}
              height={310}
              rx={10}
              fill="var(--bg-subtle)"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />
            <text x={28} y={30} fontSize="9.4" fontWeight="700" fill="var(--text-muted)">
              {current.leftTitle}
            </text>

            {current.arrows.map((arr, idx) => {
              const color =
                arr.tone === 'ok'
                  ? 'var(--ok)'
                  : arr.tone === 'warn'
                  ? 'var(--warn)'
                  : arr.tone === 'danger'
                  ? 'var(--danger)'
                  : 'var(--accent)';
              const mx = (arr.fromX + arr.toX) / 2;
              const my = (arr.fromY + arr.toY) / 2;
              return (
                <g key={`arr-${idx}`} className="link-lab-anim">
                  <line
                    x1={arr.fromX}
                    y1={arr.fromY}
                    x2={arr.toX}
                    y2={arr.toY}
                    stroke={color}
                    strokeWidth="2"
                    markerEnd={`url(#link-lab-arr-${arr.tone})`}
                  />
                  <rect
                    x={mx - 34}
                    y={my - 9}
                    width={68}
                    height={16}
                    rx={5}
                    fill="var(--bg-elevated)"
                    stroke={color}
                    strokeWidth="1.1"
                  />
                  <text
                    x={mx}
                    y={my + 2.5}
                    textAnchor="middle"
                    fontSize="7.4"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={color}
                  >
                    {arr.label}
                  </text>
                </g>
              );
            })}

            {current.boxes.map((b) => {
              const st = toneStyle(b.tone);
              return (
                <g key={b.id} className="link-lab-anim">
                  <rect
                    x={b.x}
                    y={b.y}
                    width={b.w}
                    height={56}
                    rx={8}
                    fill={st.fill}
                    stroke={st.stroke}
                    strokeWidth="1.6"
                  />
                  <text
                    x={b.x + b.w / 2}
                    y={b.y + 22}
                    textAnchor="middle"
                    fontSize="8.9"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {b.label}
                  </text>
                  <text
                    x={b.x + b.w / 2}
                    y={b.y + 40}
                    textAnchor="middle"
                    fontSize="7.5"
                    fontFamily="var(--font-mono)"
                    fill={st.text}
                  >
                    {b.sub}
                  </text>
                </g>
              );
            })}

            <rect
              x={394}
              y={10}
              width={432}
              height={164}
              rx={10}
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />
            <text x={410} y={30} fontSize="9.8" fontWeight="700" fill="var(--text-muted)">
              {current.rightTitle}
            </text>

            {current.rows.map((row, idx) => {
              const ry = 40 + idx * 31;
              const st = toneStyle(row.tone);
              return (
                <g key={`${row.key}-${idx}`} className="link-lab-anim">
                  <rect
                    x={408}
                    y={ry}
                    width={404}
                    height={26}
                    rx={6}
                    fill={st.fill}
                    stroke={st.stroke}
                    strokeWidth="1.2"
                  />
                  <text
                    x={418}
                    y={ry + 16.5}
                    fontSize="8.2"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {row.key}
                  </text>
                  <text
                    x={526}
                    y={ry + 16.5}
                    fontSize="7.9"
                    fontFamily="var(--font-mono)"
                    fill="var(--text-secondary)"
                  >
                    {row.value}
                  </text>
                </g>
              );
            })}

            <rect
              x={394}
              y={184}
              width={432}
              height={136}
              rx={10}
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />
            <text x={410} y={204} fontSize="9.8" fontWeight="700" fill="var(--text-muted)">
              ASSEMBLY / ELF / IR LOWERING TRACE
            </text>

            {current.codeLines.map((line, idx) => (
              <text
                key={`${line}-${idx}`}
                x={410}
                y={224 + idx * 16}
                fontSize="8.2"
                fontFamily="var(--font-mono)"
                fill="var(--text)"
                className="link-lab-anim"
              >
                {line}
              </text>
            ))}

            <rect
              x={408}
              y={286}
              width={404}
              height={24}
              rx={6}
              fill="var(--bg-subtle)"
              stroke="var(--accent-border)"
            />
            <text
              x={610}
              y={301.5}
              textAnchor="middle"
              fontSize="7.8"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill="var(--accent)"
            >
              {current.ruleBadge}
            </text>
          </svg>
        </div>

        <div
          className={`lab-banner ${
            current.bannerTone === 'ok'
              ? 'lab-banner--ok'
              : current.bannerTone === 'warn'
              ? 'lab-banner--warn'
              : ''
          }`}
          style={{ fontSize: '0.83rem' }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {current.bannerTone === 'ok' && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {current.bannerTone === 'warn' && (
                <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {current.summary}
              </div>
            </div>

            {isFinal && (
              <div
                className="mono"
                style={{
                  fontSize: '0.78rem',
                  paddingTop: '0.25rem',
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                }}
              >
                <span>
                  <strong>Outcome:</strong> {preset.verdict}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched
                      ? 'Prediction matched ✓'
                      : 'Prediction differed — inspect ELF / frame diagram above'}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
