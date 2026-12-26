import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  HelpCircle,
  Layers,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type LabTab = 'layout' | 'abi' | 'types';

const STEP_LABELS = [
  '0. Predict',
  '1. Rules & Env',
  '2. Trace Step',
  '3. Observe & Explain',
] as const;

/* ============================================================================
 * TAB 1: STRUCT PADDING, ALIGNMENT & NICHE CALCULATOR
 * ========================================================================== */

type LayoutPresetId = 'packet-hdr' | 'cache-hot' | 'niche-enum';

interface StructField {
  name: string;
  ty: string;
  size: number;
  align: number;
  tone: 'accent' | 'ok' | 'purple' | 'teal';
}

interface PlacedSegment {
  kind: 'field' | 'pad' | 'tail';
  label: string;
  ty?: string;
  offset: number;
  size: number;
  tone?: 'accent' | 'ok' | 'purple' | 'teal';
}

interface LayoutPreset {
  id: LayoutPresetId;
  shortLabel: string;
  title: string;
  codePreview: string;
  question: string;
  options: Array<{ id: string; label: string }>;
  correctOptionId: string;
  fields: StructField[];
  isNicheDemo?: boolean;
  stepSummaries: [string, string, string, string];
  verdict: string;
}

function computeStructLayout(fields: StructField[], reorderOptimal: boolean): {
  segments: PlacedSegment[];
  sizeof: number;
  alignof: number;
  payloadBytes: number;
  padBytes: number;
} {
  const ordered = reorderOptimal
    ? [...fields].sort((a, b) => b.align - a.align || b.size - a.size)
    : fields;

  const segments: PlacedSegment[] = [];
  let cursor = 0;
  let maxAlign = 1;
  let payloadBytes = 0;

  for (const f of ordered) {
    maxAlign = Math.max(maxAlign, f.align);
    payloadBytes += f.size;
    const rem = cursor % f.align;
    if (rem !== 0) {
      const pad = f.align - rem;
      segments.push({
        kind: 'pad',
        label: `pad (${pad}B)`,
        offset: cursor,
        size: pad,
      });
      cursor += pad;
    }
    segments.push({
      kind: 'field',
      label: f.name,
      ty: f.ty,
      offset: cursor,
      size: f.size,
      tone: f.tone,
    });
    cursor += f.size;
  }

  const tailRem = cursor % maxAlign;
  if (tailRem !== 0) {
    const tail = maxAlign - tailRem;
    segments.push({
      kind: 'tail',
      label: `tail (${tail}B)`,
      offset: cursor,
      size: tail,
    });
    cursor += tail;
  }

  return {
    segments,
    sizeof: cursor,
    alignof: maxAlign,
    payloadBytes,
    padBytes: cursor - payloadBytes,
  };
}

const LAYOUT_PRESETS: Record<LayoutPresetId, LayoutPreset> = {
  'packet-hdr': {
    id: 'packet-hdr',
    shortLabel: '1. PacketHeader (24B → 16B)',
    title: 'Struct Alignment & Field Reordering',
    codePreview: 'struct PacketHeader { bool valid; u64 ts; u8 flags; u32 seq; }',
    question:
      'In C source-order layout (repr(C)), what is sizeof(PacketHeader) including internal and tail padding?',
    options: [
      { id: '16b', label: '16 bytes (packed automatically)' },
      { id: '24b', label: '24 bytes (10 bytes of padding!)' },
      { id: '32b', label: '32 bytes (every field padded to 8B)' },
    ],
    correctOptionId: '24b',
    fields: [
      { name: 'valid', ty: 'bool', size: 1, align: 1, tone: 'accent' },
      { name: 'ts', ty: 'u64', size: 8, align: 8, tone: 'ok' },
      { name: 'flags', ty: 'u8', size: 1, align: 1, tone: 'purple' },
      { name: 'seq', ty: 'u32', size: 4, align: 4, tone: 'teal' },
    ],
    stepSummaries: [
      'Inspect the 4 fields (1 + 8 + 1 + 4 = 14 payload bytes). Predict sizeof(PacketHeader) under C source-order layout before checking offsets.',
      'Natural alignment requires offset(field) mod align(field) == 0. valid sits at byte 0; ts (align 8) forces 7 internal padding bytes at [1..7].',
      'After ts at [8..15], flags sits at byte 16; seq (align 4) forces 3 padding bytes at [17..19] and occupies [20..23]. Total = 24B (already divisible by max_align = 8).',
      '24 bytes total (41.7% wasted!). Toggle "Preview repr(Rust) Optimal Sort" below to watch the compiler sort by alignment (ts, seq, flags, valid) → 16 bytes!',
    ],
    verdict:
      'C repr(C) = 24 B (10 B padding). Rust repr(Rust) reorders fields descending by alignment → 16 B (only 2 B tail padding), saving 33% RAM & cache bandwidth.',
  },
  'cache-hot': {
    id: 'cache-hot',
    shortLabel: '2. HotEntry (40B → 24B)',
    title: 'Interleaved 8B Pointers & Small Integers',
    codePreview: 'struct HotEntry { u8 tag; u64 ptr_a; u16 len; u64 ptr_b; u8 state; }',
    question:
      'Under C source-order layout (repr(C)), how many total padding bytes (internal + tail) are wasted inside HotEntry?',
    options: [
      { id: '12b', label: '12 bytes of padding' },
      { id: '20b', label: '20 bytes of padding (50% waste!)' },
      { id: '28b', label: '28 bytes of padding' },
    ],
    correctOptionId: '20b',
    fields: [
      { name: 'tag', ty: 'u8', size: 1, align: 1, tone: 'accent' },
      { name: 'ptr_a', ty: 'u64', size: 8, align: 8, tone: 'ok' },
      { name: 'len', ty: 'u16', size: 2, align: 2, tone: 'purple' },
      { name: 'ptr_b', ty: 'u64', size: 8, align: 8, tone: 'teal' },
      { name: 'state', ty: 'u8', size: 1, align: 1, tone: 'accent' },
    ],
    stepSummaries: [
      'Payload bytes sum to 1 + 8 + 2 + 8 + 1 = 20 bytes. Predict how many padding bytes C source-order inserts between the interleaved pointers and trailing u8.',
      'tag@0 forces 7B pad before ptr_a@8..15; len@16..17 forces 6B pad before ptr_b@24..31.',
      'state lands at byte 32, leaving struct size 33 — NOT divisible by max_align = 8! Tail padding adds 7 bytes [33..39] so array elements stay aligned.',
      'sizeof = 40 B with 20 B wasted (50%!). Sorting by alignment under repr(Rust) packs both u64s first and clusters u16 + u8 + u8 → 24 B (2.6 entries per 64B cache line instead of 1.6).',
    ],
    verdict:
      'sizeof = 40 B (20 B payload + 13 B internal pad + 7 B tail pad = 20 B wasted). Reordering cuts HotEntry to 24 B.',
  },
  'niche-enum': {
    id: 'niche-enum',
    shortLabel: '3. Niche Enum: Option<NonNull>',
    title: 'Discriminated Union Tag vs. Niche Optimization',
    codePreview: 'C: struct { u8 tag; Node* ptr; } vs Rust: Option<NonNull<Node>>',
    question:
      'What is sizeof(Option<NonNull<Node>>) in Rust compared to a naive C struct { uint8_t tag; Node* ptr; }?',
    options: [
      { id: '8vs16', label: '8 bytes (Rust niche) vs 16 bytes (C tagged struct)' },
      { id: '16vs16', label: '16 bytes for both (tag always needs padding)' },
      { id: '9vs16', label: '9 bytes (Rust packs byte-aligned) vs 16 bytes' },
    ],
    correctOptionId: '8vs16',
    fields: [
      { name: 'tag', ty: 'u8', size: 1, align: 1, tone: 'purple' },
      { name: 'ptr', ty: 'Node*', size: 8, align: 8, tone: 'ok' },
    ],
    isNicheDemo: true,
    stepSummaries: [
      'A non-null pointer NonNull<Node> forbids bit-pattern 0x0000...0000. Predict how Rust lays out Option<NonNull<Node>> versus a manual C { u8 tag; Node* ptr; }.',
      'In C, adding an explicit 1-byte discriminant tag before an 8-byte pointer inserts 7 bytes of alignment padding → 16 bytes total.',
      'Rust’s layout engine sees that NonNull<Node> (and &T / Box<T>) has an unused invalid bit pattern ("niche"): address 0x0.',
      'Rust stores None as 0x0 and Some(ptr) as the raw pointer value in 8 bytes total — zero tag byte, zero padding, 2x denser arrays!',
    ],
    verdict:
      'Niche optimization shrinks Option<NonNull<Node>> (and Option<&T>, Option<Box<T>>) from 16 B to 8 B by encoding None in the pointer’s forbidden 0x0 bit pattern.',
  },
};

/* ============================================================================
 * TAB 2: SYSTEM V AMD64 vs ARM64 (AAPCS64) ARGUMENT & STACK TRACKER
 * ========================================================================== */

type AbiPresetId = 'mixed-spill' | 'sret-struct' | 'variadic-al';

interface AbiArgPlacement {
  argName: string;
  ty: string;
  classKind: string;
  sysvLocation: string;
  aapcsLocation: string;
  tone: 'accent' | 'ok' | 'purple' | 'warn';
}

interface AbiPreset {
  id: AbiPresetId;
  shortLabel: string;
  title: string;
  signature: string;
  question: string;
  options: Array<{ id: string; label: string }>;
  correctOptionId: string;
  placements: AbiArgPlacement[];
  stackNote: string;
  stepSummaries: [string, string, string, string];
  verdict: string;
}

const ABI_PRESETS: Record<AbiPresetId, AbiPreset> = {
  'mixed-spill': {
    id: 'mixed-spill',
    shortLabel: '1. Mixed Int/FP + 7th Int Spill',
    title: 'Independent Register Banks & Stack Spill',
    signature:
      'fn dispatch(a: i64, w: f64, b: i32, bias: f64, c: i64, d: i64, e: i64, f: i64, tag: i64)',
    question:
      'Under System V AMD64, where does the 7th integer parameter (`tag`, 9th overall parameter) arrive at callee entry?',
    options: [
      { id: 'r10', label: 'In caller-saved register %r10' },
      { id: 'xmm2', label: 'In %xmm2 (since FP registers xmm2..xmm7 are free)' },
      { id: 'stack8', label: 'On the stack at [%rsp + 8] (right above return addr)' },
    ],
    correctOptionId: 'stack8',
    placements: [
      { argName: 'a', ty: 'i64', classKind: 'INTEGER', sysvLocation: '%rdi (int #1)', aapcsLocation: 'x0 (int #1)', tone: 'accent' },
      { argName: 'w', ty: 'f64', classKind: 'SSE / FP', sysvLocation: '%xmm0 (fp #1)', aapcsLocation: 'd0/v0 (fp #1)', tone: 'purple' },
      { argName: 'b', ty: 'i32', classKind: 'INTEGER', sysvLocation: '%esi (int #2)', aapcsLocation: 'w1 (int #2)', tone: 'accent' },
      { argName: 'bias', ty: 'f64', classKind: 'SSE / FP', sysvLocation: '%xmm1 (fp #2)', aapcsLocation: 'd1/v1 (fp #2)', tone: 'purple' },
      { argName: 'c..f', ty: '4 x i64', classKind: 'INTEGER', sysvLocation: '%rdx, %rcx, %r8, %r9 (#3..6)', aapcsLocation: 'x2, x3, x4, x5 (#3..6)', tone: 'ok' },
      { argName: 'tag', ty: 'i64', classKind: 'MEMORY (SysV)', sysvLocation: '[%rsp + 8] (spilled!)', aapcsLocation: 'x6 (int #7 in reg!)', tone: 'warn' },
    ],
    stackNote:
      'Before CALL, caller writes `tag` at [%rsp_caller + 0] (16B aligned). CALL pushes 8B return address, so at callee entry `tag` is at [%rsp + 8] and %rsp % 16 == 8.',
    stepSummaries: [
      'Notice the signature interleaves 7 integer arguments (a, b, c, d, e, f, tag) with 2 f64 arguments (w, bias). Predict where `tag` lands under System V AMD64.',
      'Step 1: Integer and Floating-Point register banks count INDEPENDENTLY. `w` and `bias` consume %xmm0 and %xmm1 without advancing the integer register index!',
      'Step 2: SysV AMD64 has 6 integer argument registers (%rdi, %rsi, %rdx, %rcx, %r8, %r9). `a..f` fill all 6, leaving `tag` spilled to MEMORY; AAPCS64 has 8 (`x0..x7`), so `tag` fits in `x6`!',
      'Confirmed: `tag` is pushed onto the stack before CALL, landing at [%rsp + 8] upon callee entry (above the 8-byte return address).',
    ],
    verdict:
      'Integer and FP register counters are independent: SysV AMD64 places `w, bias` in xmm0–xmm1 and `a..f` in rdi..r9, spilling `tag` to [%rsp + 8]. ARM64 AAPCS64 keeps `tag` in x6.',
  },
  'sret-struct': {
    id: 'sret-struct',
    shortLabel: '2. 24B Struct Return (sret Shift)',
    title: 'Indirect Struct Return (`sret`) Register Shift',
    signature: 'struct Big24 { u64 a, b, c; }; struct Big24 make_big(i64 x, i64 y);',
    question:
      'On System V AMD64, returning Big24 (24 bytes > 16B register limit) requires a hidden caller-allocated output pointer (`sret`). Which register holds `x`?',
    options: [
      { id: 'rsi', label: '%rsi (because hidden sret pointer steals %rdi!)' },
      { id: 'rdi', label: '%rdi (sret uses %rax on entry, leaving %rdi for x)' },
      { id: 'r8', label: '%r8 (dedicated sret register like ARM64 x8)' },
    ],
    correctOptionId: 'rsi',
    placements: [
      { argName: '<sret>', ty: 'Big24*', classKind: 'HIDDEN PTR', sysvLocation: '%rdi (steals arg0!)', aapcsLocation: 'x8 (dedicated XR!)', tone: 'warn' },
      { argName: 'x', ty: 'i64', classKind: 'INTEGER', sysvLocation: '%rsi (shifted to #2!)', aapcsLocation: 'x0 (unshifted!)', tone: 'accent' },
      { argName: 'y', ty: 'i64', classKind: 'INTEGER', sysvLocation: '%rdx (shifted to #3!)', aapcsLocation: 'x1 (unshifted!)', tone: 'ok' },
      { argName: 'ret val', ty: 'Big24*', classKind: 'RETURN', sysvLocation: '%rax returns sret ptr', aapcsLocation: 'caller reads [x8] directly', tone: 'purple' },
    ],
    stackNote:
      'Structs <= 16B (two eightbytes) return in %rax:%rdx (or %xmm0:%xmm1). Anything > 16B falls back to MEMORY class and hidden `sret` pointer.',
    stepSummaries: [
      'Big24 is 24 bytes (exceeds SysV AMD64’s 2-eightbyte / 16B return register limit). Predict which register holds explicit parameter `x` on System V AMD64.',
      'Step 1: Because Big24 cannot fit in %rax:%rdx, the caller allocates 24B in its own stack frame and passes its address as an implicit `sret` pointer.',
      'Step 2: On System V AMD64, `sret` is prepended as hidden parameter #0 in %rdi—shifting `x` → %rsi and `y` → %rdx! (On ARM64 AAPCS64, dedicated register `x8` carries `sret`, keeping `x` in `x0`.)',
      'Confirmed: Adding a field that grows a returned struct from 16B to 24B silently shifts EVERY register parameter in SysV AMD64—a classic C/FFI ABI break!',
    ],
    verdict:
      'Big24 (> 16 B) triggers hidden `sret` in %rdi on SysV AMD64, shifting `x` to %rsi and `y` to %rdx. ARM64 AAPCS64 avoids shifting via dedicated `x8`.',
  },
  'variadic-al': {
    id: 'variadic-al',
    shortLabel: '3. Variadic Call & %al Contract',
    title: 'System V AMD64 Variadic %al XMM Count Invariant',
    signature: 'int printf(const char* fmt, ...); // call: printf("%f %d", 3.14, 42)',
    question:
      'In System V AMD64, why must the caller set `%al = 1` before `call printf` with `(fmt, 3.14, 42)`?',
    options: [
      { id: 'al-total', label: '%al tells printf the total count of all variadic args (2)' },
      { id: 'al-xmm', label: '%al caps how many XMM vector registers (1) printf must spill' },
      { id: 'al-stack', label: '%al specifies how many stack bytes printf must pop on return' },
    ],
    correctOptionId: 'al-xmm',
    placements: [
      { argName: 'fmt', ty: 'const char*', classKind: 'INTEGER', sysvLocation: '%rdi', aapcsLocation: 'x0', tone: 'accent' },
      { argName: '42', ty: 'i32', classKind: 'INTEGER', sysvLocation: '%esi', aapcsLocation: '[sp] (Darwin) / x1 (Linux)', tone: 'ok' },
      { argName: '3.14', ty: 'f64', classKind: 'SSE / FP', sysvLocation: '%xmm0', aapcsLocation: '[sp+8] (Darwin) / d0 (Linux)', tone: 'purple' },
      { argName: '%al', ty: 'u8 (hidden)', classKind: 'VARARG HINT', sysvLocation: 'mov $1, %eax (1 XMM reg)', aapcsLocation: 'N/A (AAPCS64 spills or uses stack)', tone: 'warn' },
    ],
    stackNote:
      'Note: Apple ARM64 (Darwin) passes all variadic arguments on the stack; Linux AAPCS64 uses registers x0..x7 / v0..v7 into a register save area.',
    stepSummaries: [
      'Caller passes 1 pointer (`fmt`), 1 float (`3.14` in %xmm0), and 1 int (`42` in %esi) to variadic `printf`. Predict the exact meaning of `%al` in System V AMD64.',
      'Step 1: Variadic callees build a `va_list` register save area in their prologue to index variadic arguments uniformly.',
      'Step 2: Spilling all eight 128-bit %xmm0..%xmm7 registers on every integer-only `printf("%d", x)` call would waste instructions and stack bandwidth.',
      'Confirmed: %al holds an upper bound (0..8) on SSE/XMM registers passed (`%al = 1` here). If %al == 0, `printf` executes `test %al, %al; je skip_xmm` and skips all 8 XMM spills!',
    ],
    verdict:
      '%al encodes the count of XMM registers holding variadic float arguments (0..8). Skipping SSE spills when %al == 0 makes integer variadic calls fast.',
  },
};

/* ============================================================================
 * TAB 3: BIDIRECTIONAL TYPE RULE & SUBTYPING CHECKER
 * ========================================================================== */

type TypePresetId = 'bidir-lambda' | 'contravariant-fn' | 'invariant-mut';

interface TypeRuleNode {
  title: string;
  rule: string;
  env: string;
  judgment: string;
  tone: 'accent' | 'ok' | 'purple' | 'danger';
}

interface TypePreset {
  id: TypePresetId;
  shortLabel: string;
  title: string;
  exprCode: string;
  question: string;
  options: Array<{ id: string; label: string }>;
  correctOptionId: string;
  expectedOutcome: 'accepted' | 'rejected';
  nodes: TypeRuleNode[];
  stepSummaries: [string, string, string, string];
  verdict: string;
}

const TYPE_PRESETS: Record<TypePresetId, TypePreset> = {
  'bidir-lambda': {
    id: 'bidir-lambda',
    shortLabel: '1. Bidirectional Lambda Check',
    title: 'Synthesis (⇒) vs. Checking (⇐) on Unannotated Lambdas',
    exprCode: 'let f: i64 -> i64 = |x| x + 1;',
    question:
      'Why does `|x| x + 1` type-check when checked against `: i64 -> i64`, even though parameter `x` has no type annotation?',
    options: [
      { id: 'check-push', label: 'Checking mode (⇐) pushes i64 into Γ for x before checking body' },
      { id: 'synth-guess', label: 'Synthesis mode (⇒) guesses x : i64 from literal `1` first' },
      { id: 'erasure', label: 'Type erasure skips checking lambda bodies until runtime' },
    ],
    correctOptionId: 'check-push',
    expectedOutcome: 'accepted',
    nodes: [
      {
        title: '1. Annotation Entry (Switch ⇒ to ⇐)',
        rule: 'Anno-Check',
        env: 'Γ = ∅',
        judgment: 'Γ ⊢ (|x| x + 1) ⇐ (i64 → i64)',
        tone: 'accent',
      },
      {
        title: '2. Lambda Introduction (⇐I)',
        rule: 'Abs-Check',
        env: 'Γ, x : i64',
        judgment: 'Γ, x : i64 ⊢ (x + 1) ⇐ i64',
        tone: 'purple',
      },
      {
        title: '3. Body Synthesis + Subsumption (⇒)',
        rule: 'Var + Add + Sub',
        env: 'Γ, x : i64',
        judgment: 'x ⇒ i64, 1 ⇒ i64 ⊢ (x + 1) ⇒ i64 ≡ i64 ✓',
        tone: 'ok',
      },
    ],
    stepSummaries: [
      'The lambda `|x| x + 1` omits `: i64` on `x`. Predict how Bidirectional Typing (Dunfield & Krishnaswami) resolves `x` without global Hindley–Milner unification.',
      'Step 1: The `let f: i64 -> i64` signature supplies a known expected type, entering CHECKING mode (⇐) on the RHS lambda.',
      'Step 2: Rule `Abs-Check` splits `i64 -> i64`, binds `x : i64` into local context Γ, and recurses on body `x + 1 ⇐ i64`.',
      'Accepted! In `Γ, x : i64`, `x` synthesizes `i64`, `1` synthesizes `i64`, and `(x + 1) ⇒ i64` matches expected `i64`. (Without `: i64 -> i64`, `|x| ...` fails synthesis!)',
    ],
    verdict:
      'Checking mode (⇐) propagates known arrow types top-down into unannotated lambda parameters; synthesis mode (⇒) propagates known variable types bottom-up.',
  },
  'contravariant-fn': {
    id: 'contravariant-fn',
    shortLabel: '2. Function Subtyping (Contravariance)',
    title: 'Arrow Subtyping: Contravariant Arg & Covariant Return',
    exprCode: '// Dog <: Animal\nfn run(cb: fn(Dog) -> Animal);  let h: fn(Animal) -> Dog;  run(h);',
    question:
      'Given subtype relation `Dog <: Animal`, should passing `h: fn(Animal) -> Dog` to `run(cb: fn(Dog) -> Animal)` be accepted?',
    options: [
      { id: 'accept-contra', label: 'ACCEPT — Animal is supertype of Dog (arg contravariant), Dog <: Animal (ret covariant)' },
      { id: 'reject-arg', label: 'REJECT — Parameter Animal is wider than expected Dog' },
      { id: 'reject-inv', label: 'REJECT — Function types are always invariant in both positions' },
    ],
    correctOptionId: 'accept-contra',
    expectedOutcome: 'accepted',
    nodes: [
      {
        title: '1. Call-Site Subsumption Check',
        rule: 'App-Sub',
        env: 'Dog <: Animal',
        judgment: 'fn(Animal) → Dog  <:  fn(Dog) → Animal ?',
        tone: 'accent',
      },
      {
        title: '2. Contravariant Domain Check (Flips ≤!)',
        rule: 'Arrow-Arg (-)',
        env: 'cb feeds Dog to h',
        judgment: 'Dog <: Animal  ✓  (h accepts ANY Animal, so Dog is safe)',
        tone: 'purple',
      },
      {
        title: '3. Covariant Codomain Check',
        rule: 'Arrow-Ret (+)',
        env: 'run expects Animal',
        judgment: 'Dog <: Animal  ✓  (h returns Dog, valid where Animal expected)',
        tone: 'ok',
      },
    ],
    stepSummaries: [
      'Subtyping check: `fn(Animal) -> Dog <: fn(Dog) -> Animal` where `Dog <: Animal`. Predict whether `run(h)` is type-safe.',
      'Step 1: `run` promises to pass a `Dog` into `cb`, and expects an `Animal` back. Check parameter and return positions using variance rules.',
      'Step 2: Parameter position is CONTRAVARIANT (flips `<:`): we need `Dog <: Animal`, which holds! `h` handles any `Animal`, so passing a `Dog` never crashes `h`.',
      'Accepted! Return position is COVARIANT (`Dog <: Animal` holds). Because `h` asks for LESS (any Animal) and promises MORE (specific Dog), it safely substitutes for `cb`.',
    ],
    verdict:
      'Sound Arrow Rule: (A1 → R1) <: (A2 → R2) iff A2 <: A1 (contravariant input) and R1 <: R2 (covariant output).',
  },
  'invariant-mut': {
    id: 'invariant-mut',
    shortLabel: '3. Mutable Reference Invariance',
    title: 'Why &mut Vec<T> Must Be Invariant in T',
    exprCode: 'let mut dogs: Vec<Dog> = vec![...];\nlet animals: &mut Vec<Animal> = &mut dogs; // ?',
    question:
      'Given `Dog <: Animal` and `Cat <: Animal`, what happens if the type checker allows `&mut Vec<Dog> <: &mut Vec<Animal>`?',
    options: [
      { id: 'safe-cov', label: 'Safe — every Dog is already an Animal' },
      { id: 'unsound-cat', label: 'Unsound — caller can push(Cat) via animals, corrupting dogs!' },
      { id: 'pad-fail', label: 'Only rejected if sizeof(Cat) != sizeof(Dog)' },
    ],
    correctOptionId: 'unsound-cat',
    expectedOutcome: 'rejected',
    nodes: [
      {
        title: '1. Coercion Check on Mutable Ref',
        rule: 'RefMut-Sub',
        env: 'Dog <: Animal, Cat <: Animal',
        judgment: '&mut Vec<Dog>  <:  &mut Vec<Animal> ?',
        tone: 'accent',
      },
      {
        title: '2. Read + Write Dual Position',
        rule: 'Covariant (+) AND Contravariant (-)',
        env: '*animals = read/write',
        judgment: 'Requires Dog <: Animal (+) AND Animal <: Dog (-)',
        tone: 'danger',
      },
      {
        title: '3. Type Soundness Violation Caught!',
        rule: 'Invariance Rejection',
        env: 'animals.push(Cat)',
        judgment: 'REJECT: Animal </: Dog → prevents Cat inside Vec<Dog>!',
        tone: 'danger',
      },
    ],
    stepSummaries: [
      'We try to alias a mutable `Vec<Dog>` as `&mut Vec<Animal>`. Predict whether `&mut T` can be covariant in `T` like read-only `&T`.',
      'Step 1: Reading from `&mut Vec<Animal>` is covariant (reading a `Dog` as an `Animal` works).',
      'Step 2: Writing into `&mut Vec<Animal>` is CONTRAVARIANT: `animals.push(Cat)` is legal on `Vec<Animal>`, which would write a `Cat` into `dogs`!',
      'Rejected! Mutable cells (`&mut T`, `Cell<T>`, `Vec<T>` behind `&mut`) are INVARIANT: `T1 <: T2` AND `T2 <: T1` (exact type equality required).',
    ],
    verdict:
      'Mutable references (`&mut T`) both read (+) and write (-), forcing INVARIANCE. Java allowed covariant `Object[] = Dog[]`, forcing runtime ArrayStoreException checks on writes!',
  },
};

export function TypeCheckingAndAbiLayoutLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('layout');
  const [layoutPresetId, setLayoutPresetId] = useState<LayoutPresetId>('packet-hdr');
  const [abiPresetId, setAbiPresetId] = useState<AbiPresetId>('mixed-spill');
  const [typePresetId, setTypePresetId] = useState<TypePresetId>('bidir-lambda');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);
  const [rustReorder, setRustReorder] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const switchTab = (next: LabTab) => {
    setTab(next);
    setStep(0);
    setPrediction(null);
    setRustReorder(false);
  };

  const selectLayoutPreset = (id: LayoutPresetId) => {
    setLayoutPresetId(id);
    setStep(0);
    setPrediction(null);
    setRustReorder(false);
  };

  const selectAbiPreset = (id: AbiPresetId) => {
    setAbiPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  const selectTypePreset = (id: TypePresetId) => {
    setTypePresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.abi-lab-anim',
        { opacity: 0.55, y: 5 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.035, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [tab, layoutPresetId, abiPresetId, typePresetId, step, rustReorder, reducedMotion] }
  );

  const activeQuestion =
    tab === 'layout'
      ? LAYOUT_PRESETS[layoutPresetId].question
      : tab === 'abi'
      ? ABI_PRESETS[abiPresetId].question
      : TYPE_PRESETS[typePresetId].question;

  const activeOptions =
    tab === 'layout'
      ? LAYOUT_PRESETS[layoutPresetId].options
      : tab === 'abi'
      ? ABI_PRESETS[abiPresetId].options
      : TYPE_PRESETS[typePresetId].options;

  const correctId =
    tab === 'layout'
      ? LAYOUT_PRESETS[layoutPresetId].correctOptionId
      : tab === 'abi'
      ? ABI_PRESETS[abiPresetId].correctOptionId
      : TYPE_PRESETS[typePresetId].correctOptionId;

  const stepSummary =
    tab === 'layout'
      ? LAYOUT_PRESETS[layoutPresetId].stepSummaries[step]
      : tab === 'abi'
      ? ABI_PRESETS[abiPresetId].stepSummaries[step]
      : TYPE_PRESETS[typePresetId].stepSummaries[step];

  const verdictText =
    tab === 'layout'
      ? LAYOUT_PRESETS[layoutPresetId].verdict
      : tab === 'abi'
      ? ABI_PRESETS[abiPresetId].verdict
      : TYPE_PRESETS[typePresetId].verdict;

  const showVerdict = step === 3;
  const predictionCorrect = prediction !== null && prediction === correctId;

  const layoutPreset = LAYOUT_PRESETS[layoutPresetId];
  const computedLayout = computeStructLayout(layoutPreset.fields, rustReorder);

  const abiPreset = ABI_PRESETS[abiPresetId];
  const typePreset = TYPE_PRESETS[typePresetId];

  const toneColor = (tone?: 'accent' | 'ok' | 'purple' | 'teal' | 'warn' | 'danger') => {
    switch (tone) {
      case 'ok':
        return { fill: 'var(--ok-soft)', stroke: 'var(--ok)' };
      case 'purple':
        return { fill: 'var(--purple-soft)', stroke: 'var(--purple)' };
      case 'teal':
        return { fill: 'var(--teal-soft)', stroke: 'var(--teal)' };
      case 'warn':
        return { fill: 'var(--warn-soft)', stroke: 'var(--warn)' };
      case 'danger':
        return { fill: 'var(--danger-soft)', stroke: 'var(--danger)' };
      default:
        return { fill: 'var(--accent-soft)', stroke: 'var(--accent)' };
    }
  };

  return (
    <CustomLab
      title="Semantic Type Checker, Struct Padding & ABI Register Tracker"
      badge="Interactive Lab · POE"
      actions={
        <>
          <button
            type="button"
            className="step-btn"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="slide-counter">
            {step + 1} / {STEP_LABELS.length}
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={step === STEP_LABELS.length - 1}
            onClick={() => setStep((s) => Math.min(STEP_LABELS.length - 1, s + 1))}
          >
            Next <ChevronRight size={14} />
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setStep(0);
              setPrediction(null);
              setRustReorder(false);
            }}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
        {/* Mode Switcher + Preset Selector */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
          <div className="prim-controls">
            <button
              type="button"
              className={`step-btn ${tab === 'layout' ? 'active' : ''}`}
              onClick={() => switchTab('layout')}
            >
              <Layers size={13} /> Struct Padding &amp; Niche
            </button>
            <button
              type="button"
              className={`step-btn ${tab === 'abi' ? 'active' : ''}`}
              onClick={() => switchTab('abi')}
            >
              <Cpu size={13} /> SysV AMD64 vs AAPCS64
            </button>
            <button
              type="button"
              className={`step-btn ${tab === 'types' ? 'active' : ''}`}
              onClick={() => switchTab('types')}
            >
              <ShieldCheck size={13} /> Bidirectional Types
            </button>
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
        </div>

        {/* Presets Row */}
        <div className="step-pills">
          {tab === 'layout' &&
            (Object.keys(LAYOUT_PRESETS) as LayoutPresetId[]).map((id) => (
              <button
                key={id}
                type="button"
                className={`step-pill ${layoutPresetId === id ? 'active' : ''}`}
                onClick={() => selectLayoutPreset(id)}
              >
                {LAYOUT_PRESETS[id].shortLabel}
              </button>
            ))}
          {tab === 'abi' &&
            (Object.keys(ABI_PRESETS) as AbiPresetId[]).map((id) => (
              <button
                key={id}
                type="button"
                className={`step-pill ${abiPresetId === id ? 'active' : ''}`}
                onClick={() => selectAbiPreset(id)}
              >
                {ABI_PRESETS[id].shortLabel}
              </button>
            ))}
          {tab === 'types' &&
            (Object.keys(TYPE_PRESETS) as TypePresetId[]).map((id) => (
              <button
                key={id}
                type="button"
                className={`step-pill ${typePresetId === id ? 'active' : ''}`}
                onClick={() => selectTypePreset(id)}
              >
                {TYPE_PRESETS[id].shortLabel}
              </button>
            ))}
        </div>

        {/* Step-0 POE Prediction Question Stem Directly ABOVE Predict Buttons */}
        <div className="panel-box" style={{ padding: '0.6rem 0.78rem', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
          <div style={{ fontSize: '0.84rem', fontWeight: 650, color: 'var(--text)' }}>
            {activeQuestion}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
            <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
              <HelpCircle size={13} /> Predict:
            </span>
            {activeOptions.map((opt) => {
              const isChosen = prediction === opt.id;
              const isRight = showVerdict && opt.id === correctId;
              const isWrong = showVerdict && isChosen && opt.id !== correctId;
              return (
                <button
                  key={opt.id}
                  type="button"
                  className={`step-btn ${isRight || (!showVerdict && isChosen) ? 'active' : ''} ${
                    isWrong ? 'danger-active' : ''
                  }`}
                  onClick={() => setPrediction(opt.id)}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* TAB 1 VISUAL: STRUCT BYTE MAP */}
        {tab === 'layout' && (
          <div className="panel-box" style={{ padding: '0.65rem 0.78rem', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
              <span className="mono" style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text)' }}>
                {layoutPreset.codePreview}
              </span>
              {step >= 2 && (
                <button
                  type="button"
                  className={`step-btn ${rustReorder ? 'active' : ''}`}
                  onClick={() => setRustReorder((v) => !v)}
                >
                  {layoutPreset.isNicheDemo
                    ? rustReorder
                      ? 'Showing: Rust Option<NonNull<Node>> (8 B)'
                      : 'Compare: Rust Niche Option<NonNull<Node>>'
                    : rustReorder
                    ? 'Layout: repr(Rust) Optimal Sort'
                    : 'Preview: repr(Rust) Field Reorder'}
                </button>
              )}
            </div>

            {/* 8-Byte Word Row SVG */}
            {layoutPreset.isNicheDemo && rustReorder ? (
              <svg
                viewBox="0 0 820 118"
                style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
                role="img"
                aria-label="Rust Option<NonNull<Node>> 8-byte niche-packed layout"
              >
                <rect x="8" y="8" width="804" height="102" rx="9" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
                <text x="24" y="30" fontSize="11" fontWeight="700" fill="var(--ok)">
                  Rust Niche Optimization: Option&lt;NonNull&lt;Node&gt;&gt; = 8 bytes (align 8, 0 B padding!)
                </text>
                <rect x="24" y="44" width="376" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
                <text x="212" y="64" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  Some(ptr): 0x0000_7fff_... (non-zero 8B)
                </text>
                <text x="212" y="80" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
                  offset [0..7] · raw pointer payload
                </text>
                <rect x="418" y="44" width="378" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
                <text x="607" y="64" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  None: 0x0000_0000_0000_0000 (niche!)
                </text>
                <text x="607" y="80" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--purple)">
                  forbidden NonNull bit-pattern encodes None
                </text>
              </svg>
            ) : (
              (() => {
                const rows = Math.ceil(computedLayout.sizeof / 8);
                const svgH = 38 + rows * 52 + 16;
                const rowX = 86;
                const cellW = 86; // 8 * 86 = 688, total 774 < 820
                return (
                  <svg
                    viewBox={`0 0 820 ${svgH}`}
                    style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
                    role="img"
                    aria-label="8-byte aligned struct memory grid showing fields, internal padding, and tail padding"
                  >
                    <rect x="6" y="6" width="808" height={svgH - 12} rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                    {/* Column header +0 .. +7 */}
                    {Array.from({ length: 8 }, (_, col) => (
                      <text
                        key={col}
                        x={rowX + col * cellW + cellW / 2}
                        y="26"
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill="var(--text-muted)"
                      >
                        +{col}
                      </text>
                    ))}

                    {/* Render rows */}
                    {Array.from({ length: rows }, (_, rowIdx) => {
                      const baseOff = rowIdx * 8;
                      const y = 36 + rowIdx * 52;
                      return (
                        <g key={rowIdx}>
                          <text
                            x="18"
                            y={y + 24}
                            fontSize="10.2"
                            fontWeight="700"
                            fontFamily="var(--font-mono)"
                            fill="var(--text-muted)"
                          >
                            +{String(baseOff).padStart(2, '0')}B
                          </text>
                          {Array.from({ length: 8 }, (__, col) => {
                            const byteOff = baseOff + col;
                            const seg = computedLayout.segments.find(
                              (s) => byteOff >= s.offset && byteOff < s.offset + s.size
                            );
                            const x = rowX + col * cellW;
                            if (!seg) return null;
                            const isStart = seg.offset === byteOff;
                            const isHiddenStep = step === 0 && seg.kind !== 'field';
                            const pal =
                              seg.kind === 'pad'
                                ? { fill: 'var(--danger-soft)', stroke: 'var(--danger)' }
                                : seg.kind === 'tail'
                                ? { fill: 'var(--warn-soft)', stroke: 'var(--warn)' }
                                : toneColor(seg.tone);
                            const showSpanLabel = isStart || col === 0;
                            const bytesInThisRow = Math.min(8 - col, seg.offset + seg.size - byteOff);
                            const boxW = bytesInThisRow * cellW - 4;
                            if (!showSpanLabel) return null;

                            return (
                              <g key={byteOff} className="abi-lab-anim">
                                <rect
                                  x={x + 2}
                                  y={y + 2}
                                  width={boxW}
                                  height="40"
                                  rx="6"
                                  fill={isHiddenStep ? 'var(--bg-subtle)' : pal.fill}
                                  stroke={isHiddenStep ? 'var(--border)' : pal.stroke}
                                  strokeDasharray={seg.kind !== 'field' ? '4 2' : undefined}
                                  strokeWidth="1.5"
                                />
                                <text
                                  x={x + 2 + boxW / 2}
                                  y={y + 19}
                                  textAnchor="middle"
                                  fontSize="10"
                                  fontWeight="700"
                                  fontFamily="var(--font-mono)"
                                  fill={
                                    isHiddenStep
                                      ? 'var(--text-faint)'
                                      : seg.kind === 'pad'
                                      ? 'var(--danger)'
                                      : seg.kind === 'tail'
                                      ? 'var(--warn)'
                                      : 'var(--text)'
                                  }
                                >
                                  {isHiddenStep ? '?' : seg.label}
                                </text>
                                <text
                                  x={x + 2 + boxW / 2}
                                  y={y + 34}
                                  textAnchor="middle"
                                  fontSize="8.8"
                                  fontFamily="var(--font-mono)"
                                  fill="var(--text-muted)"
                                >
                                  {isHiddenStep
                                    ? 'predict'
                                    : seg.ty
                                    ? `${seg.ty} (${seg.size}B)`
                                    : `@${seg.offset}..${seg.offset + seg.size - 1}`}
                                </text>
                              </g>
                            );
                          })}
                        </g>
                      );
                    })}
                  </svg>
                );
              })()
            )}

            {/* Metrics Bar */}
            <div className="lab-grid-4">
              <div className="panel-box" style={{ padding: '0.42rem 0.6rem' }}>
                <div className="panel-box-title">sizeof</div>
                <div className="mono" style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--text)' }}>
                  {step === 0 ? '? bytes' : layoutPreset.isNicheDemo && rustReorder ? '8 bytes' : `${computedLayout.sizeof} bytes`}
                </div>
              </div>
              <div className="panel-box" style={{ padding: '0.42rem 0.6rem' }}>
                <div className="panel-box-title">alignof</div>
                <div className="mono" style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--accent)' }}>
                  {layoutPreset.isNicheDemo && rustReorder ? '8 bytes' : `${computedLayout.alignof} bytes`}
                </div>
              </div>
              <div className="panel-box" style={{ padding: '0.42rem 0.6rem' }}>
                <div className="panel-box-title">Padding Wasted</div>
                <div className="mono" style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--danger)' }}>
                  {step === 0 ? '? bytes' : layoutPreset.isNicheDemo && rustReorder ? '0 bytes' : `${computedLayout.padBytes} bytes`}
                </div>
              </div>
              <div className="panel-box" style={{ padding: '0.42rem 0.6rem' }}>
                <div className="panel-box-title">Cache Density</div>
                <div className="mono" style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--ok)' }}>
                  {step === 0
                    ? '? / 64B line'
                    : layoutPreset.isNicheDemo && rustReorder
                    ? '8.0 / 64B line'
                    : `${(64 / computedLayout.sizeof).toFixed(1)} / 64B line`}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2 VISUAL: ABI REGISTER & STACK TRACKER */}
        {tab === 'abi' && (() => {
          const abiRowH = 34;
          const abiStartY = 58;
          const abiNoteY = abiStartY + abiPreset.placements.length * abiRowH + 18;
          const abiSvgH = abiNoteY + 18;
          return (
            <div className="panel-box" style={{ padding: '0.65rem 0.78rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div className="mono" style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--accent)' }}>
                {abiPreset.signature}
              </div>
              <svg
                viewBox={`0 0 820 ${abiSvgH}`}
                style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
                role="img"
                aria-label={`ABI argument mapping for ${abiPreset.title}`}
              >
                <rect x="6" y="6" width="808" height={abiSvgH - 12} rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                <text x="24" y="27" fontSize="10.8" fontWeight="700" fill="var(--text)">
                  Argument Parameter Classification &amp; Register Assignment (Step {step} of 3)
                </text>

                {/* Header bar */}
                <text x="24" y="48" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">PARAM</text>
                <text x="148" y="48" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">TYPE / CLASS</text>
                <text x="342" y="48" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">SYSTEM V AMD64 (x86-64)</text>
                <text x="594" y="48" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">ARM64 (AAPCS64)</text>

                {abiPreset.placements.map((p, idx) => {
                  const y = abiStartY + idx * abiRowH;
                  const pal = toneColor(p.tone);
                  const revealLoc = step >= 2 || (step === 1 && idx < 2);
                  return (
                    <g key={p.argName} className="abi-lab-anim">
                      <rect x="20" y={y} width="780" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                      <text x="30" y={y + 18} fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                        {p.argName}
                      </text>
                      <rect x="144" y={y + 4} width="176" height="20" rx="4" fill={pal.fill} stroke={pal.stroke} />
                      <text x="232" y={y + 17.5} textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                        {p.ty} · {p.classKind}
                      </text>
                      <text x="342" y={y + 18} fontSize="10" fontWeight="650" fontFamily="var(--font-mono)" fill={revealLoc ? pal.stroke : 'var(--text-faint)'}>
                        {revealLoc ? p.sysvLocation : '??? (predict first)'}
                      </text>
                      <text x="594" y={y + 18} fontSize="10" fontWeight="650" fontFamily="var(--font-mono)" fill={step >= 2 ? 'var(--ok)' : 'var(--text-faint)'}>
                        {step >= 2 ? p.aapcsLocation : '???'}
                      </text>
                    </g>
                  );
                })}

                <text x="24" y={abiNoteY} fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {abiPreset.stackNote}
                </text>
              </svg>
            </div>
          );
        })()}

        {/* TAB 3 VISUAL: BIDIRECTIONAL TYPE RULE & VARIANCE TREE */}
        {tab === 'types' && (
          <div className="panel-box" style={{ padding: '0.65rem 0.78rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <pre className="mono" style={{ margin: 0, fontSize: '0.78rem', padding: '0.45rem 0.65rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-code)', border: '1px solid var(--border)', overflowX: 'auto' }}>
              {typePreset.exprCode}
            </pre>
            <svg
              viewBox="0 0 820 202"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label={`Bidirectional type derivation for ${typePreset.title}`}
            >
              <rect x="6" y="6" width="808" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
              {typePreset.nodes.map((node, idx) => {
                const y = 18 + idx * 58;
                const unlocked = step >= idx + 1 || (step === 0 && idx === 0);
                const pal = toneColor(node.tone);
                return (
                  <g key={node.title} className="abi-lab-anim" opacity={unlocked ? 1 : 0.32}>
                    <rect
                      x="22"
                      y={y}
                      width="776"
                      height="48"
                      rx="7"
                      fill={unlocked ? pal.fill : 'var(--bg-subtle)'}
                      stroke={unlocked ? pal.stroke : 'var(--border)'}
                      strokeWidth="1.5"
                    />
                    <text x="36" y={y + 18} fontSize="10.4" fontWeight="700" fill="var(--text)">
                      {node.title}
                    </text>
                    <rect x="630" y={y + 7} width="154" height="18" rx="9" fill="var(--bg-elevated)" stroke={pal.stroke} />
                    <text x="707" y={y + 19.5} textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill={pal.stroke}>
                      {node.rule}
                    </text>
                    <text x="36" y={y + 37} fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                      {step === 0 && idx > 0 ? 'Advance Next to reveal derivation step...' : `${node.env}  ⊢  ${node.judgment}`}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        )}

        {/* Step Summary & Verdict Banner */}
        <div
          className={`lab-banner ${
            !showVerdict
              ? ''
              : tab === 'types' && typePreset.expectedOutcome === 'rejected'
              ? 'lab-banner--warn'
              : 'lab-banner--ok'
          }`}
          style={{ fontSize: '0.84rem' }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
            <div>
              <strong>{STEP_LABELS[step]}:</strong> {stepSummary}
            </div>
            {showVerdict && (
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem', paddingTop: '0.25rem', borderTop: '1px solid var(--border)' }}>
                {prediction === null ? (
                  <AlertTriangle size={16} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
                ) : predictionCorrect ? (
                  <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
                ) : (
                  <AlertTriangle size={16} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
                )}
                <span>
                  <strong>
                    {prediction === null
                      ? 'Takeaway: '
                      : predictionCorrect
                      ? 'Prediction matched! '
                      : 'Prediction differed — '}
                  </strong>
                  {verdictText}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
