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

type PresetId = 'ic-mono-poly' | 'osr-deopt' | 'satb-barrier' | 'zgc-load-barrier';
type Tone = 'default' | 'accent' | 'ok' | 'warn' | 'purple' | 'danger';

interface PredictionOption {
  id: string;
  label: string;
}

interface LabCardItem {
  title: string;
  detail: string;
  tone?: Tone;
}

interface GraphNode {
  id: string;
  label: string;
  sub: string;
  x: number;
  y: number;
  w?: number;
  tone?: Tone;
}

interface GraphEdge {
  from: string;
  to: string;
  label?: string;
  labelX?: number;
  labelY?: number;
  dashed?: boolean;
  tone?: Tone;
}

interface StepSnapshot {
  cursorIdx: number;
  activeBadge: string;
  ruleBadge: string;
  leftTitle: string;
  leftCards: LabCardItem[];
  rightTitle: string;
  rightMode: 'slots' | 'graph';
  rightSlots?: LabCardItem[];
  rightFooter?: string;
  nodes?: GraphNode[];
  edges?: GraphEdge[];
  summary: string;
  bannerTone?: 'normal' | 'ok' | 'warn';
}

interface JitGcPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  specLine: string;
  ribbon: string[];
  question: string;
  options: PredictionOption[];
  correctOptionId: string;
  steps: [StepSnapshot, StepSnapshot, StepSnapshot, StepSnapshot];
  verdict: string;
}

const PRESETS: Record<PresetId, JitGcPreset> = {
  'ic-mono-poly': {
    id: 'ic-mono-poly',
    shortLabel: '1. V8 Inline Cache',
    title: 'V8 Hidden Classes (Maps) & Inline Cache Specialization',
    specLine: 'sum(p): return p.x + p.y · IC: Uninit -> Mono -> Poly (<=4) -> Mega',
    ribbon: ['Uninit IC', 'Call {x,y}', 'Mono Hit', 'Call {y,x}', 'Mega >4'],
    question:
      'After 500 calls with {x: 1, y: 2} (Map#1), what happens when {y: 2, x: 1} (Map#2) hits the p.x Inline Cache?',
    options: [
      {
        id: 'stays-mono',
        label: 'Stays Monomorphic because both objects own keys named x and y',
      },
      {
        id: 'poly-then-mega',
        label: 'Transitions Mono -> Polymorphic (2-Map stub), then Megamorphic at >4 Maps',
      },
      {
        id: 'reorders-obj',
        label: 'V8 reorders the object properties in place back to {x, y} silently',
      },
    ],
    correctOptionId: 'poly-then-mega',
    steps: [
      {
        cursorIdx: 0,
        activeBadge: 'IC state: PRE-MONOMORPHIC',
        ruleBadge: 'Predict IC + Hidden Class transition before stepping',
        leftTitle: 'CALL-SITE INLINE CACHE (FEEDBACK VECTOR)',
        leftCards: [
          { title: 'Slot[0] for p.x', detail: 'State: UNINITIALIZED (no cached Map)', tone: 'accent' },
          { title: 'Slot[1] for p.y', detail: 'State: UNINITIALIZED (no cached Map)', tone: 'accent' },
          { title: 'Fallback Path', detail: 'Slow property dictionary lookup', tone: 'default' },
        ],
        rightTitle: 'OBJECT LAYOUT & HIDDEN CLASS (MAP)',
        rightMode: 'slots',
        rightSlots: [
          { title: 'Object A = { x: 1, y: 2 }', detail: 'Map#1: x @ +8B, y @ +16B', tone: 'ok' },
          { title: 'Object B = { y: 2, x: 1 }', detail: 'Map#2: y @ +8B, x @ +16B (differs!)', tone: 'warn' },
        ],
        rightFooter: 'Hidden Class tracks key order -> differing offsets!',
        summary:
          'Predict first! Object A and Object B have the same keys in different insertion orders. How does V8 update the Inline Cache when Object B arrives?',
      },
      {
        cursorIdx: 2,
        activeBadge: 'IC state: MONOMORPHIC (Map#1)',
        ruleBadge: 'cmp [obj+0], Map#1 -> mov rax, [obj+8] (1-cycle hit)',
        leftTitle: 'CALL-SITE INLINE CACHE (FEEDBACK VECTOR)',
        leftCards: [
          { title: 'Slot[0] for p.x', detail: 'MONOMORPHIC: Map#1 -> offset +8B', tone: 'ok' },
          { title: 'Slot[1] for p.y', detail: 'MONOMORPHIC: Map#1 -> offset +16B', tone: 'ok' },
          { title: 'TurboFan Speculation', detail: 'Emits CheckMaps(Map#1) + direct load', tone: 'accent' },
        ],
        rightTitle: 'OBJECT LAYOUT & HIDDEN CLASS (MAP)',
        rightMode: 'slots',
        rightSlots: [
          { title: 'Object A (500 calls)', detail: '[0]: Map#1 | [+8]: 1 | [+16]: 2', tone: 'ok' },
          { title: 'Compiled Machine Load', detail: 'Direct [rax + 8] without hash lookup', tone: 'ok' },
        ],
        rightFooter: '100% hit on Map#1; TurboFan hoists CheckMaps.',
        summary:
          'Calls 1..500 pass {x, y} with Map#1 (Hidden Class). The IC specializes to Monomorphic (1 Map pointer + fixed byte offset), letting TurboFan emit direct memory loads.',
      },
      {
        cursorIdx: 3,
        activeBadge: 'IC state: POLYMORPHIC (2 Maps)',
        ruleBadge: 'Map#2 misses Map#1 -> 2-entry Polymorphic IC stub',
        leftTitle: 'CALL-SITE INLINE CACHE (FEEDBACK VECTOR)',
        leftCards: [
          { title: 'Entry 0: Map#1', detail: 'p.x @ +8B, p.y @ +16B', tone: 'accent' },
          { title: 'Entry 1: Map#2', detail: 'p.x @ +16B, p.y @ +8B (swapped!)', tone: 'warn' },
          { title: 'TurboFan Speculation', detail: 'Must emit chained CompareMap branches', tone: 'warn' },
        ],
        rightTitle: 'OBJECT LAYOUT & HIDDEN CLASS (MAP)',
        rightMode: 'slots',
        rightSlots: [
          { title: 'Object B = { y: 2, x: 1 }', detail: '[0]: Map#2 | [+8]: y=2 | [+16]: x=1', tone: 'warn' },
          { title: 'Why Map#2 != Map#1?', detail: 'Map transition tree depends on key order', tone: 'accent' },
        ],
        rightFooter: 'Differing offsets (+8B vs +16B) prevent sharing.',
        summary:
          'Object B has Map#2 because y was added before x, swapping offsets. The IC widens to Polymorphic (linear check over 2..4 Maps) instead of mutating B.',
      },
      {
        cursorIdx: 4,
        activeBadge: 'IC state: MEGAMORPHIC (>4 Maps)',
        ruleBadge: '>4 distinct Maps -> shared Megamorphic hash stub',
        leftTitle: 'CALL-SITE INLINE CACHE (FEEDBACK VECTOR)',
        leftCards: [
          { title: 'Slot[0] & Slot[1]', detail: 'MEGAMORPHIC: Map list overflowed (>4)', tone: 'danger' },
          { title: 'Global Stub Cache', detail: 'Hashes (Map, Name) -> offset table', tone: 'warn' },
          { title: 'TurboFan Action', detail: 'Cannot inline direct offset load', tone: 'danger' },
        ],
        rightTitle: 'OBJECT LAYOUT & HIDDEN CLASS (MAP)',
        rightMode: 'slots',
        rightSlots: [
          { title: '5+ Distinct Shapes', detail: '{x,y}, {y,x}, {x,y,z}, {a,x,y}, {x,b,y}', tone: 'danger' },
          { title: 'Latency Penalty', detail: 'Indirect hash probe vs 1-cycle displacement', tone: 'warn' },
        ],
        rightFooter: 'Keep constructor property order identical.',
        summary:
          'Past 4 Maps, linear stub checks degrade, so V8 marks the site Megamorphic and falls back to a global hash cache, blocking direct-offset inlining.',
        bannerTone: 'ok',
      },
    ],
    verdict: 'IC transitions Monomorphic -> Polymorphic (2..4 Maps) -> Megamorphic (>4 Maps).',
  },
  'osr-deopt': {
    id: 'osr-deopt',
    shortLabel: '2. OSR & Deopt',
    title: 'Tiered JIT On-Stack Replacement (OSR) & Deoptimization Bailout',
    specLine: 'for (i=0; i<1e6; i++) acc += arr[i] · arr[900000] = 3.5 (HeapNumber)',
    ribbon: ['Ignition', 'Sparkplug', 'Maglev', 'TurboFan OSR', 'Deopt Bailout'],
    question:
      'Inside TurboFan OSR code, CheckSmi(arr[i]) fails at i = 900000 on float 3.5. How does the VM recover?',
    options: [
      {
        id: 'reconstruct-frame',
        label: 'BailoutMetadata reconstructs an Ignition frame at i=900000 with live acc',
      },
      {
        id: 'restart-loop',
        label: 'The VM discards loop progress and restarts from i = 0 in Ignition',
      },
      {
        id: 'coerce-int',
        label: 'TurboFan traps and truncates 3.5 to integer 3 inside the register file',
      },
    ],
    correctOptionId: 'reconstruct-frame',
    steps: [
      {
        cursorIdx: 0,
        activeBadge: 'Tier 0: Ignition Bytecode Loop',
        ruleBadge: 'Loop back-edge ticks -> predict bailout recovery',
        leftTitle: 'V8 TIERED COMPILATION PIPELINE',
        leftCards: [
          { title: 'Ignition (Interpreter)', detail: 'Currently executing loop @ bc_offset=18', tone: 'accent' },
          { title: 'Sparkplug -> Maglev', detail: 'Warm loop triggers mid-tier SSA compile', tone: 'default' },
          { title: 'BailoutMetadata', detail: 'Maps machine regs <-> bytecode slots', tone: 'purple' },
        ],
        rightTitle: 'ACTIVE EXECUTION STACK FRAME',
        rightMode: 'slots',
        rightSlots: [
          { title: 'Ignition Frame', detail: 'pc=bc_18 | reg[r0]=i (4000) | reg[r1]=acc', tone: 'accent' },
          { title: 'Observed Type Feedback', detail: 'arr[0..3999] all Small Integers (Smi)', tone: 'ok' },
        ],
        rightFooter: 'Hot loop enters native code via OSR mid-loop.',
        summary:
          'Predict first! Ignition has run 4,000 iterations of a 1M-iteration loop. Predict how TurboFan enters mid-loop and what happens if iteration 900,000 sees a float.',
      },
      {
        cursorIdx: 3,
        activeBadge: 'OSR Entry -> TurboFan Machine Code',
        ruleBadge: 'Back-edge jumps Ignition [i, acc] to OSR regs',
        leftTitle: 'V8 TIERED COMPILATION PIPELINE',
        leftCards: [
          { title: 'OSR Compile', detail: 'Compiles loop assuming Small Int (Smi)', tone: 'ok' },
          { title: 'OSR Loop Header', detail: 'Unpacks Ignition frame -> r12=i, r13=acc', tone: 'accent' },
          { title: 'Guard Injected', detail: 'CheckSmi(arr[i]) -> DeoptId #7 on fail', tone: 'purple' },
        ],
        rightTitle: 'ACTIVE EXECUTION STACK FRAME',
        rightMode: 'slots',
        rightSlots: [
          { title: 'TurboFan OSR Frame', detail: 'rip=0x7f..a4 | r12=i (4001) | r13=acc', tone: 'ok' },
          { title: 'Speculative Assumption', detail: 'No float boxing or generic Add stub needed', tone: 'ok' },
        ],
        rightFooter: 'OSR swaps stack frames at the loop back-edge.',
        summary:
          'On-Stack Replacement (OSR) builds a TurboFan frame from live Ignition locals and jumps straight into compiled native code for iterations 4,001..899,999.',
      },
      {
        cursorIdx: 4,
        activeBadge: 'CheckSmi FAIL at i = 900000!',
        ruleBadge: 'arr[900000] = HeapNumber(3.5) -> trap to DeoptId #7',
        leftTitle: 'V8 TIERED COMPILATION PIPELINE',
        leftCards: [
          { title: 'Guard Violation', detail: 'LSB tag bit != 0 (not a Smi!) -> Bailout', tone: 'danger' },
          { title: 'DeoptId #7 Lookup', detail: 'Reads FrameState: r12->r0, r13->r1, pc=18', tone: 'warn' },
          { title: 'Code Marked Invalid', detail: 'Type feedback widened: Smi -> Number(f64)', tone: 'purple' },
        ],
        rightTitle: 'ACTIVE EXECUTION STACK FRAME',
        rightMode: 'slots',
        rightSlots: [
          { title: 'Bailout Input Regs', detail: 'r12 = 900000 | r13 = 404,999,550,000', tone: 'danger' },
          { title: 'Deoptimizer Staging', detail: 'Translates registers into Ignition slots', tone: 'warn' },
        ],
        rightFooter: 'Side-effect free guard keeps exact loop state.',
        summary:
          'At i=900,000, arr[i] is 3.5 (a HeapNumber). CheckSmi fails before modifying acc, jumping to DeoptId #7 to decode the register-to-bytecode mapping.',
      },
      {
        cursorIdx: 4,
        activeBadge: 'Resumed Safely in Ignition @ i = 900000',
        ruleBadge: 'Frame rebuilt -> Ignition runs 3.5 cleanly',
        leftTitle: 'V8 TIERED COMPILATION PIPELINE',
        leftCards: [
          { title: 'Lazy / Eager Deopt', detail: 'TurboFan frame popped; Ignition pushed', tone: 'ok' },
          { title: 'Feedback Updated', detail: 'BinaryOp slot now records SignedSmall+Double', tone: 'accent' },
          { title: 'Future Re-Opt', detail: 'Next compile uses unboxed float64 xmm0', tone: 'ok' },
        ],
        rightTitle: 'ACTIVE EXECUTION STACK FRAME',
        rightMode: 'slots',
        rightSlots: [
          { title: 'Reconstructed Frame', detail: 'pc=bc_18 | reg[r0]=900000 | reg[r1]=acc', tone: 'ok' },
          { title: 'Zero Lost Work', detail: 'Continues cleanly from i = 900000 -> 1e6', tone: 'ok' },
        ],
        rightFooter: 'BailoutMetadata guarantees exact speculation rollback.',
        summary:
          'The Deoptimizer pushes an Ignition frame populated with i=900,000 and exact acc, updates feedback to float64, and resumes seamlessly without restarting the loop.',
        bannerTone: 'ok',
      },
    ],
    verdict: 'Deoptimization uses BailoutMetadata to reconstruct Ignition frame at i=900000.',
  },
  'satb-barrier': {
    id: 'satb-barrier',
    shortLabel: '3. Tri-Color SATB',
    title: 'Concurrent Marking: Tri-Color Invariant & SATB Pre-Write Barrier',
    specLine: 'Mutator executes: Root.extra = C; A.next = null; during concurrent GC mark',
    ribbon: ['Initial Graph', 'Black->White', 'Drop A->C', 'SATB Hook', 'C Preserved'],
    question:
      'GC marked Root Black and A Grey (A->C White). Mutator does A.next = null; Root.extra = C. How does SATB stop C from being lost?',
    options: [
      {
        id: 'card-rescan',
        label: 'Card table dirties Root so GC re-scans every Black object from scratch',
      },
      {
        id: 'satb-enqueue',
        label: 'Pre-write barrier logs overwritten target C onto the SATB buffer before A.next = null',
      },
      {
        id: 'freeze-mutator',
        label: 'Runtime pauses all mutator threads until every Grey object becomes Black',
      },
    ],
    correctOptionId: 'satb-enqueue',
    steps: [
      {
        cursorIdx: 0,
        activeBadge: 'Tri-Color State: Root[Black], A[Grey], C[White]',
        ruleBadge: 'Invariant: No Black->White edge without Grey path',
        leftTitle: 'MUTATOR & SATB MARKING BUFFER',
        leftCards: [
          { title: 'GC Mark Stack', detail: '[ A ] (Grey: reachable, fields unscanned)', tone: 'accent' },
          { title: 'SATB Thread Buffer', detail: 'Empty (concurrent marking active = 1)', tone: 'default' },
          { title: 'Pending Mutator Code', detail: '1) Root.extra = C;  2) A.next = null;', tone: 'warn' },
        ],
        rightTitle: 'TRI-COLOR HEAP GRAPH',
        rightMode: 'graph',
        nodes: [
          { id: 'root', label: 'Root', sub: 'BLACK', x: 197, y: 60, w: 96, tone: 'purple' },
          { id: 'a', label: 'Obj A', sub: 'GREY', x: 96, y: 146, w: 96, tone: 'warn' },
          { id: 'c', label: 'Obj C', sub: 'WHITE', x: 298, y: 146, w: 96, tone: 'default' },
        ],
        edges: [
          { from: 'root', to: 'a', label: 'scanned', labelX: 102, labelY: 96 },
          { from: 'a', to: 'c', label: 'A.next', labelX: 197, labelY: 126 },
        ],
        rightFooter: 'Predict Root.extra=C followed by A.next=null.',
        summary:
          'Predict first! Root is Black (already scanned), A is Grey (queued), and C is White (unvisited). Mutator moves C from A to Root.',
      },
      {
        cursorIdx: 1,
        activeBadge: 'Step 1: Root.extra = C (Black -> White edge!)',
        ruleBadge: 'Strong Tri-Color Invariant broken unless C saved',
        leftTitle: 'MUTATOR & SATB MARKING BUFFER',
        leftCards: [
          { title: 'GC Mark Stack', detail: '[ A ] (still waiting to scan A)', tone: 'accent' },
          { title: 'SATB Thread Buffer', detail: 'Empty (Root.extra was null before write)', tone: 'default' },
          { title: 'Hazard Created', detail: 'Black Root now points directly to White C!', tone: 'danger' },
        ],
        rightTitle: 'TRI-COLOR HEAP GRAPH',
        rightMode: 'graph',
        nodes: [
          { id: 'root', label: 'Root', sub: 'BLACK', x: 197, y: 60, w: 96, tone: 'purple' },
          { id: 'a', label: 'Obj A', sub: 'GREY', x: 96, y: 146, w: 96, tone: 'warn' },
          { id: 'c', label: 'Obj C', sub: 'WHITE!', x: 298, y: 146, w: 96, tone: 'danger' },
        ],
        edges: [
          { from: 'root', to: 'a', label: 'scanned', labelX: 102, labelY: 96 },
          { from: 'a', to: 'c', label: 'A.next', labelX: 197, labelY: 126 },
          { from: 'root', to: 'c', label: 'Root.extra', labelX: 294, labelY: 96, tone: 'danger' },
        ],
        rightFooter: 'Clearing A.next without a barrier loses obj C!',
        summary:
          'Mutator stores C into Black Root.extra. Root will not be re-scanned! Only the Grey->White edge A.next -> C still protects C.',
      },
      {
        cursorIdx: 3,
        activeBadge: 'Step 2: Pre-Write Barrier on A.next = null',
        ruleBadge: 'SATB hook logs old_val = A.next (C) pre-overwrite',
        leftTitle: 'MUTATOR & SATB MARKING BUFFER',
        leftCards: [
          { title: 'Pre-Write Barrier', detail: 'if (marking) satb_buf.push(A.next /* C */)', tone: 'ok' },
          { title: 'SATB Thread Buffer', detail: '[ C ] captured before edge deletion!', tone: 'ok' },
          { title: 'Heap Write', detail: 'A.next = null completes after logging C', tone: 'accent' },
        ],
        rightTitle: 'TRI-COLOR HEAP GRAPH',
        rightMode: 'graph',
        nodes: [
          { id: 'root', label: 'Root', sub: 'BLACK', x: 197, y: 60, w: 96, tone: 'purple' },
          { id: 'a', label: 'Obj A', sub: 'GREY', x: 96, y: 146, w: 96, tone: 'warn' },
          { id: 'c', label: 'Obj C', sub: 'SATB Q', x: 298, y: 146, w: 96, tone: 'ok' },
        ],
        edges: [
          { from: 'root', to: 'a', label: 'scanned', labelX: 102, labelY: 96 },
          { from: 'a', to: 'c', label: 'deleted', labelX: 197, labelY: 126, dashed: true, tone: 'danger' },
          { from: 'root', to: 'c', label: 'Root.extra', labelX: 294, labelY: 96, tone: 'ok' },
        ],
        rightFooter: 'Edge A->C severed, but C is saved in SATB queue.',
        summary:
          'Before overwriting A.next with null, the SATB pre-write barrier loads the old pointer C and pushes it onto the local SATB marking queue.',
      },
      {
        cursorIdx: 4,
        activeBadge: 'GC Drains SATB Buffer -> C Marked Black',
        ruleBadge: 'Snapshot-At-The-Beginning invariant holds (0 lost)',
        leftTitle: 'MUTATOR & SATB MARKING BUFFER',
        leftCards: [
          { title: 'GC Worker Drain', detail: 'Pops C from SATB buffer -> shades C Grey', tone: 'ok' },
          { title: 'Objects Visited', detail: 'Root (Black), A (Black), C (Black)', tone: 'ok' },
          { title: 'SATB Tradeoff', detail: 'No Black re-scan; dead old refs float 1 cycle', tone: 'accent' },
        ],
        rightTitle: 'TRI-COLOR HEAP GRAPH',
        rightMode: 'graph',
        nodes: [
          { id: 'root', label: 'Root', sub: 'BLACK', x: 197, y: 60, w: 96, tone: 'purple' },
          { id: 'a', label: 'Obj A', sub: 'BLACK', x: 96, y: 146, w: 96, tone: 'purple' },
          { id: 'c', label: 'Obj C', sub: 'BLACK', x: 298, y: 146, w: 96, tone: 'ok' },
        ],
        edges: [
          { from: 'root', to: 'a', label: 'live', labelX: 102, labelY: 96 },
          { from: 'root', to: 'c', label: 'live', labelX: 294, labelY: 96, tone: 'ok' },
        ],
        rightFooter: 'Live C survives mutation with zero STW re-scan!',
        summary:
          'GC drains the SATB buffer, marks C Grey then Black, and preserves C cleanly. Any object reachable at mark start is guaranteed to stay marked.',
        bannerTone: 'ok',
      },
    ],
    verdict: 'SATB pre-write barrier enqueues overwritten target C before A.next = null.',
  },
  'zgc-load-barrier': {
    id: 'zgc-load-barrier',
    shortLabel: '4. ZGC Load Barrier',
    title: 'ZGC Colored Pointers & Self-Healing Load Barriers (< 1 ms Pauses)',
    specLine: 'ZGC moved Node@0x1000 -> 0x8000 · Mutator executes: p = head.next;',
    ribbon: ['Relocate', 'Load Ptr', 'Color Test', 'Forwarding', 'Self-Heal'],
    question:
      'ZGC relocated 0x1000 to 0x8000 concurrently. Mutator reads stale [Marked0 | 0x1000] from head.next. What happens?',
    options: [
      {
        id: 'stall-gc',
        label: 'Mutator stalls until ZGC finishes relocating every page in the heap',
      },
      {
        id: 'self-heal',
        label: 'Load barrier slow-path reads Forwarding Table (0x8000) and CAS-patches head.next',
      },
      {
        id: 'tlb-remap',
        label: 'Hardware MMU automatically aliases 0x1000 to 0x8000 inside the L1 TLB (page cache)',
      },
    ],
    correctOptionId: 'self-heal',
    steps: [
      {
        cursorIdx: 0,
        activeBadge: 'Concurrent Relocation Active (Bad Mask = Marked0)',
        ruleBadge: 'ZGC flipped Good Color -> Remapped; old ptrs stale',
        leftTitle: '64-BIT COLORED POINTER & FORWARDING TABLE',
        leftCards: [
          { title: 'head.next Slot Value', detail: '[Color: Marked0 (BAD) | Addr: 0x1000]', tone: 'warn' },
          { title: 'Good Color Mask', detail: 'Remapped (bit 44 = 1) is the good color', tone: 'ok' },
          { title: 'Forwarding Table', detail: '0x1000 -> 0x8000 (already copied)', tone: 'accent' },
        ],
        rightTitle: 'HEAP & MUTATOR LOAD BARRIER',
        rightMode: 'slots',
        rightSlots: [
          { title: 'Old Page (Evacuating)', detail: '0x1000: old copy (scheduled for reclaim)', tone: 'warn' },
          { title: 'New Page (Target)', detail: '0x8000: live relocated Node object', tone: 'ok' },
        ],
        rightFooter: 'Predict how p=head.next fixes [Marked0 | 0x1000].',
        summary:
          'Predict first! ZGC already copied Node from 0x1000 to 0x8000 concurrently, while head.next still holds stale color Marked0.',
      },
      {
        cursorIdx: 2,
        activeBadge: 'Color Test Fails -> Branch to Slow Path',
        ruleBadge: 'mov rcx,[head+8]; test rcx,bad_mask; jnz slow',
        leftTitle: '64-BIT COLORED POINTER & FORWARDING TABLE',
        leftCards: [
          { title: 'Loaded Register rcx', detail: '[Marked0 | 0x1000]', tone: 'danger' },
          { title: 'Single test + jnz', detail: 'Marked0 & bad_mask != 0 -> slow path!', tone: 'danger' },
          { title: 'Hardware Trick', detail: 'Zero memory read to detect relocation!', tone: 'accent' },
        ],
        rightTitle: 'HEAP & MUTATOR LOAD BARRIER',
        rightMode: 'slots',
        rightSlots: [
          { title: 'Fast Path Bypassed', detail: 'Cannot dereference 0x1000 directly', tone: 'danger' },
          { title: 'Barrier Stub Entered', detail: 'Lookup 0x1000 in page Forwarding Table', tone: 'warn' },
        ],
        rightFooter: 'Only loads pay 1 test+jnz; writes have 0 barrier!',
        summary:
          'The mutator loads head.next into rcx and runs test rcx, bad_mask. Because Marked0 is a bad color in this phase, the CPU branches to the slow path.',
      },
      {
        cursorIdx: 3,
        activeBadge: 'Forwarding Table Lookup & CAS Self-Heal',
        ruleBadge: 'new=[Remapped|0x8000]; CAS(&head.next, old, new)',
        leftTitle: '64-BIT COLORED POINTER & FORWARDING TABLE',
        leftCards: [
          { title: 'Forwarding Lookup', detail: '0x1000 maps to new address 0x8000', tone: 'ok' },
          { title: 'Re-Color Pointer', detail: '[Color: Remapped (GOOD) | Addr: 0x8000]', tone: 'ok' },
          { title: 'Atomic CAS Self-Heal', detail: 'CAS(&head.next, old, [Remapped|0x8000])', tone: 'purple' },
        ],
        rightTitle: 'HEAP & MUTATOR LOAD BARRIER',
        rightMode: 'slots',
        rightSlots: [
          { title: 'head.next Updated!', detail: 'Heap slot now stores [Remapped | 0x8000]', tone: 'ok' },
          { title: 'Register p Returned', detail: 'Mutator uses valid Node@0x8000 safely', tone: 'ok' },
        ],
        rightFooter: 'Atomic CAS keeps concurrent updates race-free.',
        summary:
          'The slow path finds 0x8000 in the Forwarding Table (or copies it first if uncopied), stamps the Remapped color, and CAS-patches head.next in place.',
      },
      {
        cursorIdx: 4,
        activeBadge: 'Next Load: 1-Cycle Self-Healed Fast Path',
        ruleBadge: 'test rcx, bad_mask == 0 -> direct dereference',
        leftTitle: '64-BIT COLORED POINTER & FORWARDING TABLE',
        leftCards: [
          { title: 'head.next Slot Value', detail: '[Color: Remapped (GOOD) | Addr: 0x8000]', tone: 'ok' },
          { title: 'Subsequent Loads', detail: 'test + not-taken jnz -> 0 slow-path calls', tone: 'ok' },
          { title: 'Pause Time Result', detail: 'Compaction ran concurrently (< 1 ms pause)', tone: 'accent' },
        ],
        rightTitle: 'HEAP & MUTATOR LOAD BARRIER',
        rightMode: 'slots',
        rightSlots: [
          { title: 'Old Page Reclaimed', detail: '0x1000 freed once relocation set drains', tone: 'ok' },
          { title: 'Virtual Aliasing', detail: '3 virtual views share 1 physical RAM page', tone: 'accent' },
        ],
        rightFooter: 'Self-healing bounds slow-path to 1x per heap edge.',
        summary:
          'Every future thread reading head.next sees the Remapped good color and passes the branch-predicted fast path directly—achieving sub-millisecond GC pauses.',
        bannerTone: 'ok',
      },
    ],
    verdict: 'Load barrier reads Forwarding Table (0x8000) and CAS-patches head.next.',
  },
};

const STEP_LABELS = ['0. Predict', '1. Trigger', '2. Mechanism', '3. Invariant & Verdict'] as const;

export function TieredJitAndGcLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('ic-mono-poly');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];
  const current = preset.steps[step] ?? preset.steps[0];
  const isFinal = step === STEP_LABELS.length - 1;
  const predictionMatched = prediction !== null && prediction === preset.correctOptionId;

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.jit-gc-lab-anim',
        { opacity: 0.5, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const ribbonCount = preset.ribbon.length;
  const ribbonLeft = 24;
  const ribbonGap = 12;
  const ribbonWidth = 792;
  const segWidth = Math.floor((ribbonWidth - ribbonGap * (ribbonCount - 1)) / ribbonCount);

  const tonePalette = (tone?: Tone) => {
    if (tone === 'ok') return { fill: 'var(--ok-soft)', stroke: 'var(--ok)' };
    if (tone === 'warn') return { fill: 'var(--warn-soft)', stroke: 'var(--warn)' };
    if (tone === 'purple') return { fill: 'var(--purple-soft)', stroke: 'var(--purple)' };
    if (tone === 'danger') return { fill: 'var(--danger-soft)', stroke: 'var(--danger)' };
    if (tone === 'accent') return { fill: 'var(--accent-soft)', stroke: 'var(--accent)' };
    return { fill: 'var(--bg-elevated)', stroke: 'var(--border-strong)' };
  };

  return (
    <CustomLab
      title="Interactive Runtime Lab: V8 Inline Caches, OSR Deopt & Concurrent GC Barriers"
      badge="POE Simulator"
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
            }}
            title="Reset to Step 0"
            aria-label="Reset simulator to Step 0"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {/* Presets */}
        <div className="step-pills">
          {(Object.keys(PRESETS) as PresetId[]).map((id) => (
            <button
              key={id}
              type="button"
              className={`step-pill ${presetId === id ? 'active' : ''}`}
              onClick={() => selectPreset(id)}
            >
              {PRESETS[id].shortLabel}
            </button>
          ))}
        </div>

        {/* Step Pills */}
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

        {/* POE Prediction Prompt */}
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

        {/* Visualization SVG */}
        <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.35rem', fontSize: '0.76rem' }}>
            <strong className="mono">{preset.title}</strong>
            <span className="mono" style={{ color: 'var(--text-muted)' }}>
              {preset.specLine}
            </span>
          </div>

          <svg
            viewBox="0 0 840 340"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
            role="img"
            aria-label={`Interactive runtime simulator for ${preset.title}`}
          >
            <defs>
              <marker
                id="jit-gc-lab-arr"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
              </marker>
              <marker
                id="jit-gc-lab-red-arr"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
              <marker
                id="jit-gc-lab-ok-arr"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
            </defs>

            {/* Top Phase Ribbon */}
            {preset.ribbon.map((lbl, idx) => {
              const x = ribbonLeft + idx * (segWidth + ribbonGap);
              const isCursor = idx === current.cursorIdx;
              const isDone = idx < current.cursorIdx;
              return (
                <g key={`${lbl}-${idx}`}>
                  <rect
                    x={x}
                    y={12}
                    width={segWidth}
                    height={32}
                    rx={6}
                    fill={
                      isCursor
                        ? 'var(--accent-soft)'
                        : isDone
                        ? 'var(--ok-soft)'
                        : 'var(--bg-elevated)'
                    }
                    stroke={
                      isCursor
                        ? 'var(--accent)'
                        : isDone
                        ? 'var(--ok-border)'
                        : 'var(--border-strong)'
                    }
                    strokeWidth={isCursor ? 2 : 1.3}
                  />
                  <text
                    x={x + segWidth / 2}
                    y={32}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {lbl}
                  </text>
                </g>
              );
            })}

            {/* Active Status Pill strictly below ribbon & strictly above panels */}
            <g className="jit-gc-lab-anim">
              <rect
                x={190}
                y={52}
                width={460}
                height={22}
                rx={11}
                fill="var(--accent)"
              />
              <text
                x={420}
                y={67}
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill="#ffffff"
              >
                {current.activeBadge}
              </text>
            </g>

            {/* Left Panel */}
            <rect
              x={20}
              y={84}
              width={390}
              height={244}
              rx={10}
              fill="var(--bg-subtle)"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />
            <text
              x={36}
              y={106}
              fontSize="10.5"
              fontWeight="700"
              fill="var(--text-muted)"
            >
              {current.leftTitle}
            </text>

            {current.leftCards.map((card, i) => {
              const fy = 118 + i * 52;
              const palette = tonePalette(card.tone);
              return (
                <g key={`${card.title}-${i}`} className="jit-gc-lab-anim">
                  <rect
                    x={34}
                    y={fy}
                    width={362}
                    height={44}
                    rx={7}
                    fill={palette.fill}
                    stroke={palette.stroke}
                    strokeWidth="1.5"
                  />
                  <text
                    x={46}
                    y={fy + 18}
                    fontSize="10.8"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {card.title}
                  </text>
                  <text
                    x={46}
                    y={fy + 34}
                    fontSize="9.8"
                    fontFamily="var(--font-mono)"
                    fill="var(--text-secondary)"
                  >
                    {card.detail}
                  </text>
                </g>
              );
            })}

            {/* Rule / Action strip pinned cleanly in dedicated footer */}
            <rect
              x={34}
              y={282}
              width={362}
              height={34}
              rx={6}
              fill="var(--bg-elevated)"
              stroke="var(--accent-border)"
            />
            <text
              x={215}
              y={303}
              textAnchor="middle"
              fontSize="9.4"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill="var(--accent)"
            >
              {current.ruleBadge}
            </text>

            {/* Right Panel */}
            <g transform="translate(426, 84)">
              <rect
                x={0}
                y={0}
                width={394}
                height={244}
                rx={10}
                fill="var(--bg-elevated)"
                stroke="var(--border-strong)"
                strokeWidth="1.5"
              />
              <text
                x={16}
                y={22}
                fontSize="10.5"
                fontWeight="700"
                fill="var(--text-muted)"
              >
                {current.rightTitle}
              </text>

              {current.rightMode === 'slots' &&
                current.rightSlots?.map((slot, idx) => {
                  const sy = 42 + idx * 72;
                  const palette = tonePalette(slot.tone);
                  return (
                    <g key={`${slot.title}-${idx}`} className="jit-gc-lab-anim">
                      <rect
                        x={16}
                        y={sy}
                        width={362}
                        height={58}
                        rx={8}
                        fill={palette.fill}
                        stroke={palette.stroke}
                        strokeWidth="1.6"
                      />
                      <text
                        x={30}
                        y={sy + 23}
                        fontSize="11.2"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill="var(--text)"
                      >
                        {slot.title}
                      </text>
                      <text
                        x={30}
                        y={sy + 43}
                        fontSize="10"
                        fontFamily="var(--font-mono)"
                        fill="var(--text-secondary)"
                      >
                        {slot.detail}
                      </text>
                    </g>
                  );
                })}

              {current.rightMode === 'graph' && (
                <>
                  {current.edges?.map((edge, idx) => {
                    const src = current.nodes?.find((n) => n.id === edge.from);
                    const dst = current.nodes?.find((n) => n.id === edge.to);
                    if (!src || !dst) return null;
                    const stroke =
                      edge.tone === 'danger'
                        ? 'var(--danger)'
                        : edge.tone === 'ok'
                        ? 'var(--ok)'
                        : 'var(--text-muted)';
                    const marker =
                      edge.tone === 'danger'
                        ? 'url(#jit-gc-lab-red-arr)'
                        : edge.tone === 'ok'
                        ? 'url(#jit-gc-lab-ok-arr)'
                        : 'url(#jit-gc-lab-arr)';
                    const sameRow = Math.abs(src.y - dst.y) < 10;
                    const x1 = sameRow ? src.x + (src.w ?? 96) / 2 : src.x;
                    const y1 = sameRow ? src.y : src.y + 20;
                    const x2 = sameRow ? dst.x - (dst.w ?? 96) / 2 - 2 : dst.x;
                    const y2 = sameRow ? dst.y : dst.y - 22;
                    return (
                      <g key={`${edge.from}-${edge.to}-${idx}`} className="jit-gc-lab-anim">
                        <line
                          x1={x1}
                          y1={y1}
                          x2={x2}
                          y2={y2}
                          stroke={stroke}
                          strokeWidth="1.9"
                          strokeDasharray={edge.dashed ? '5 4' : undefined}
                          markerEnd={marker}
                        />
                        {edge.label && edge.labelX !== undefined && edge.labelY !== undefined && (
                          <g>
                            <rect
                              x={edge.labelX - 44}
                              y={edge.labelY - 10}
                              width={88}
                              height={18}
                              rx={9}
                              fill="var(--bg-elevated)"
                              stroke={stroke}
                              strokeWidth="1.1"
                            />
                            <text
                              x={edge.labelX}
                              y={edge.labelY + 2.5}
                              textAnchor="middle"
                              fontSize="9.2"
                              fontWeight="700"
                              fontFamily="var(--font-mono)"
                              fill={stroke}
                            >
                              {edge.label}
                            </text>
                          </g>
                        )}
                      </g>
                    );
                  })}

                  {current.nodes?.map((node) => {
                    const w = node.w ?? 96;
                    const palette = tonePalette(node.tone);
                    return (
                      <g key={node.id} className="jit-gc-lab-anim">
                        <rect
                          x={node.x - w / 2}
                          y={node.y - 20}
                          width={w}
                          height={40}
                          rx={8}
                          fill={palette.fill}
                          stroke={palette.stroke}
                          strokeWidth="1.7"
                        />
                        <text
                          x={node.x}
                          y={node.y - 2}
                          textAnchor="middle"
                          fontSize="11.5"
                          fontWeight="700"
                          fontFamily="var(--font-mono)"
                          fill="var(--text)"
                        >
                          {node.label}
                        </text>
                        <text
                          x={node.x}
                          y={node.y + 13}
                          textAnchor="middle"
                          fontSize="9.2"
                          fontWeight="700"
                          fontFamily="var(--font-mono)"
                          fill={palette.stroke}
                        >
                          {node.sub}
                        </text>
                      </g>
                    );
                  })}
                </>
              )}

              {current.rightFooter && (
                <>
                  <rect
                    x={16}
                    y={198}
                    width={362}
                    height={32}
                    rx={6}
                    fill="var(--bg-subtle)"
                    stroke="var(--border)"
                  />
                  <text
                    x={197}
                    y={218}
                    textAnchor="middle"
                    fontSize="9.3"
                    fontFamily="var(--font-mono)"
                    fill="var(--text-muted)"
                  >
                    {current.rightFooter}
                  </text>
                </>
              )}
            </g>
          </svg>

          {/* Compact color legend so solo learners decode SVG tones immediately */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '0.65rem',
              marginTop: '0.4rem',
              fontSize: '0.72rem',
              color: 'var(--text-muted)',
            }}
          >
            {[
              { label: 'Active / Focus', color: 'var(--accent)' },
              { label: 'Safe / Fast / Healed', color: 'var(--ok)' },
              { label: 'Diverged / Gray / Relocating', color: 'var(--warn)' },
              { label: 'Black / Metadata / Atomic CAS', color: 'var(--purple)' },
              { label: 'Guard Fail / Hazard / Bad Color', color: 'var(--danger)' },
            ].map((item) => (
              <span key={item.label} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                <span
                  aria-hidden="true"
                  style={{
                    width: 9,
                    height: 9,
                    borderRadius: '50%',
                    background: item.color,
                    display: 'inline-block',
                  }}
                />
                {item.label}
              </span>
            ))}
          </div>
        </div>

        {/* Step Observation & Verdict Banner */}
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
                      : 'Prediction differed — compare state trace above'}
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
