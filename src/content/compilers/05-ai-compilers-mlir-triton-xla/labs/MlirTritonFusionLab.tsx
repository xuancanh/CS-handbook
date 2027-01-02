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
  | 'mlir-lowering'
  | 'xla-sram-fusion'
  | 'triton-bank-swizzle'
  | 'wasm-guard-pages';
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
  pillW?: number;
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

interface AiCompilerPreset {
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

const PRESETS: Record<PresetId, AiCompilerPreset> = {
  'mlir-lowering': {
    id: 'mlir-lowering',
    shortLabel: '1. MLIR Lowering',
    title: 'MLIR Progressive Dialect Lowering (linalg -> affine -> scf -> nvgpu)',
    specLine: 'N frontends + M targets via shared dialects (Lattner et al. 2021)',
    ribbon: ['Torch/JAX', 'linalg', 'affine', 'scf', 'nvgpu/llvm'],
    question:
      'Why does MLIR lower linalg.matmul through affine and scf before nvgpu/llvm instead of emitting LLVM IR directly?',
    options: [
      {
        id: 'skip-to-llvm',
        label: 'Direct LLVM IR preserves tensor shape and tiling invariants equally well',
      },
      {
        id: 'progressive-invariants',
        label: 'Each dialect preserves high-level invariants for tiling before discarding them',
      },
      {
        id: 'runtime-interpret',
        label: 'MLIR interprets linalg ops dynamically at runtime without lowering',
      },
    ],
    correctOptionId: 'progressive-invariants',
    steps: [
      {
        cursorIdx: 0,
        activeBadge: 'Stage 0: High-Level Tensor Graph (N Frontends)',
        ruleBadge: 'Predict why dialects sit between tensor IR & LLVM',
        leftTitle: 'FRONTEND GRAPH & DIALECT CONVERSION',
        leftCards: [
          {
            title: 'Input Op: linalg.matmul + bias',
            detail: 'Structured tensor semantics + affine maps',
            tone: 'accent',
          },
          {
            title: 'Polymorphic Shape Metadata',
            detail: 'M, N, K dims explicit (not raw pointers)',
            tone: 'default',
          },
          {
            title: 'Target Backend Matrix',
            detail: 'Serves NVIDIA/AMD GPUs, TPUs, and CPUs',
            tone: 'purple',
          },
        ],
        rightTitle: 'PROGRESSIVE LOWERING PIPELINE',
        rightMode: 'graph',
        nodes: [
          { id: 'fe', label: 'PyTorch / JAX', sub: 'Frontend Graph', x: 76, y: 78, w: 116, tone: 'accent' },
          { id: 'lin', label: 'linalg', sub: 'Tensor + Map', x: 318, y: 78, w: 116, tone: 'purple' },
          { id: 'aff', label: 'affine / scf', sub: 'Tiled Loops', x: 76, y: 164, w: 116, tone: 'default' },
          { id: 'nv', label: 'nvgpu / llvm', sub: 'Warp + SSA', x: 318, y: 164, w: 116, tone: 'default' },
        ],
        edges: [
          { from: 'fe', to: 'lin', label: 'N -> 1 IR', labelX: 197, labelY: 78, pillW: 86, tone: 'accent' },
          { from: 'lin', to: 'aff', label: 'Tile', labelX: 197, labelY: 121, pillW: 54, dashed: true },
          { from: 'aff', to: 'nv', label: 'Vectorize', labelX: 197, labelY: 164, pillW: 84, dashed: true },
        ],
        rightFooter: 'Predict: why not jump straight from linalg to llvm?',
        summary:
          'Predict first! We start with structured linalg ops where matrix semantics and iteration spaces are still explicit.',
      },
      {
        cursorIdx: 2,
        activeBadge: 'Stage 1: affine Dialect (Polyhedral Loop Tiling)',
        ruleBadge: 'affine.for keeps linear bounds for L1/SRAM tiling',
        leftTitle: 'FRONTEND GRAPH & DIALECT CONVERSION',
        leftCards: [
          {
            title: 'Lowering: linalg -> affine.for',
            detail: 'Bufferizes tensors into memrefs + affine loops',
            tone: 'purple',
          },
          {
            title: 'Polyhedral Schedule Transform',
            detail: 'Tiles (64x64x32) + skews loops for SRAM reuse',
            tone: 'ok',
          },
          {
            title: 'Why not LLVM yet?',
            detail: 'Raw LLVM CFGs destroy affine dependence bounds',
            tone: 'warn',
          },
        ],
        rightTitle: 'PROGRESSIVE LOWERING PIPELINE',
        rightMode: 'graph',
        nodes: [
          { id: 'fe', label: 'PyTorch / JAX', sub: 'Frontend Graph', x: 76, y: 78, w: 116, tone: 'ok' },
          { id: 'lin', label: 'linalg', sub: 'Fused Generic', x: 318, y: 78, w: 116, tone: 'ok' },
          { id: 'aff', label: 'affine', sub: '64x64 Tiles', x: 76, y: 164, w: 116, tone: 'purple' },
          { id: 'nv', label: 'nvgpu / llvm', sub: 'Pending', x: 318, y: 164, w: 116, tone: 'default' },
        ],
        edges: [
          { from: 'fe', to: 'lin', label: 'Legalized', labelX: 197, labelY: 78, pillW: 86, tone: 'ok' },
          { from: 'lin', to: 'aff', label: 'Bufferize', labelX: 197, labelY: 121, pillW: 78, tone: 'ok' },
          { from: 'aff', to: 'nv', label: 'Next pass', labelX: 197, labelY: 164, pillW: 84, dashed: true },
        ],
        rightFooter: 'affine keeps map invariants so tiling stays exact.',
        summary:
          'Lowering linalg into affine exposes loop nests while keeping affine index bounds provably analyzable for tiling and fusion.',
      },
      {
        cursorIdx: 3,
        activeBadge: 'Stage 2: scf Dialect (Structured Control Flow & Block Args)',
        ruleBadge: 'scf.for / scf.if pass SSA values without phi nodes',
        leftTitle: 'FRONTEND GRAPH & DIALECT CONVERSION',
        leftCards: [
          {
            title: 'Lowering: affine -> scf.for',
            detail: 'Lowers affine bounds into structured loops',
            tone: 'accent',
          },
          {
            title: 'Regions & Block Arguments',
            detail: 'iter_args(%acc) replaces mutable accumulators',
            tone: 'ok',
          },
          {
            title: 'Vector Dialect Prep',
            detail: 'Inner micro-kernel packed as vector<16x16xf16>',
            tone: 'purple',
          },
        ],
        rightTitle: 'PROGRESSIVE LOWERING PIPELINE',
        rightMode: 'graph',
        nodes: [
          { id: 'fe', label: 'linalg', sub: 'Fused', x: 76, y: 78, w: 116, tone: 'ok' },
          { id: 'aff', label: 'affine', sub: 'Tiled 64x64', x: 318, y: 78, w: 116, tone: 'ok' },
          { id: 'scf', label: 'scf.for', sub: 'iter_args SSA', x: 76, y: 164, w: 116, tone: 'accent' },
          { id: 'nv', label: 'nvgpu / llvm', sub: '1 -> M Targets', x: 318, y: 164, w: 116, tone: 'default' },
        ],
        edges: [
          { from: 'fe', to: 'aff', label: 'Tiled', labelX: 197, labelY: 78, pillW: 66, tone: 'ok' },
          { from: 'aff', to: 'scf', label: 'Lower-Affine', labelX: 197, labelY: 121, pillW: 94, tone: 'ok' },
          { from: 'scf', to: 'nv', label: 'Map MMA', labelX: 197, labelY: 164, pillW: 76, tone: 'accent' },
        ],
        rightFooter: 'scf.for keeps loop SSA clean before CFG flattening.',
        summary:
          'scf lowers affine maps into structured loops with SSA iter_args, bridging high-level schedules to target-specific hardware dialects.',
      },
      {
        cursorIdx: 4,
        activeBadge: 'Stage 3: nvgpu + llvm Dialects (N + M Matrix Solved)',
        ruleBadge: 'nvgpu.mma.sync -> nvvm -> PTX (or x86 from shared scf)',
        leftTitle: 'FRONTEND GRAPH & DIALECT CONVERSION',
        leftCards: [
          {
            title: 'Hardware Op: nvgpu.mma.sync',
            detail: 'Maps vector<16x16xf16> directly to Tensor Cores',
            tone: 'ok',
          },
          {
            title: 'Final Lowering: llvm Dialect',
            detail: 'Flattens scf regions to CFG blocks + GEP ptrs',
            tone: 'ok',
          },
          {
            title: 'Complexity Reduction',
            detail: 'N*M siloed bridges collapse into N + M passes',
            tone: 'accent',
          },
        ],
        rightTitle: 'PROGRESSIVE LOWERING PIPELINE',
        rightMode: 'graph',
        nodes: [
          { id: 'fe', label: 'linalg', sub: 'Done', x: 76, y: 78, w: 116, tone: 'ok' },
          { id: 'aff', label: 'affine / scf', sub: 'Done', x: 318, y: 78, w: 116, tone: 'ok' },
          { id: 'nv', label: 'nvgpu', sub: 'Tensor Core', x: 76, y: 164, w: 116, tone: 'ok' },
          { id: 'll', label: 'llvm / PTX', sub: 'Machine Code', x: 318, y: 164, w: 116, tone: 'ok' },
        ],
        edges: [
          { from: 'fe', to: 'aff', label: 'Shared', labelX: 197, labelY: 78, pillW: 68, tone: 'ok' },
          { from: 'aff', to: 'nv', label: 'Legalize', labelX: 197, labelY: 121, pillW: 76, tone: 'ok' },
          { from: 'nv', to: 'll', label: 'Emit PTX', labelX: 197, labelY: 164, pillW: 78, tone: 'ok' },
        ],
        rightFooter: 'Target invariants verified per dialect -> no N*M bloat.',
        summary:
          'Only at the final step does MLIR flatten structured control flow into LLVM basic blocks and PTX Tensor Core instructions.',
        bannerTone: 'ok',
      },
    ],
    verdict: 'Progressive lowering preserves each level’s algebraic/loop invariants and reduces N*M bridges to N+M.',
  },

  'xla-sram-fusion': {
    id: 'xla-sram-fusion',
    shortLabel: '2. XLA/Inductor Fusion',
    title: 'TorchDynamo FX + TorchInductor / XLA SRAM Epilogue Fusion',
    specLine: 'Y = GELU(X @ W + b) · 4096x4096 FP16 · GPU HBM vs. On-Chip SRAM',
    ribbon: ['Eager (3 ops)', 'FX Capture', 'Fuse Plan', 'SRAM Epilogue', 'Roofline Win'],
    question:
      'Fusing MatMul -> Bias -> GELU into one GPU kernel instead of 3 unfused kernels changes HBM traffic by how much?',
    options: [
      {
        id: 'same-hbm',
        label: 'HBM bytes stay identical because the same number of FLOPs execute',
      },
      {
        id: 'eliminates-intermediates',
        label: 'Eliminates 2 intermediate HBM write+read round-trips via on-chip SRAM',
      },
      {
        id: 'doubles-hbm',
        label: 'Doubles HBM traffic because fused kernels duplicate input weights',
      },
    ],
    correctOptionId: 'eliminates-intermediates',
    steps: [
      {
        cursorIdx: 0,
        activeBadge: 'Unfused Eager Execution: 3 Separate HBM Round-Trips',
        ruleBadge: 'Unfused kernels write T1, T2 to HBM and re-read them',
        leftTitle: 'KERNEL SCHEDULE & MEMORY TRAFFIC',
        leftCards: [
          {
            title: 'Kernel 1: MatMul(X, W) -> T1',
            detail: 'Reads X,W; writes 32 MiB T1 to off-chip HBM',
            tone: 'warn',
          },
          {
            title: 'Kernel 2: BiasAdd(T1, b) -> T2',
            detail: 'Re-reads 32 MiB T1 from HBM; writes 32 MiB T2',
            tone: 'danger',
          },
          {
            title: 'Kernel 3: GELU(T2) -> Y',
            detail: 'Re-reads 32 MiB T2 from HBM; writes 32 MiB Y',
            tone: 'danger',
          },
        ],
        rightTitle: 'ROOFLINE & MEMORY HIERARCHY STATE',
        rightMode: 'slots',
        rightSlots: [
          {
            title: 'Intermediate HBM Round-Trips',
            detail: '2 writes + 2 reads = +128 MiB extra HBM traffic',
            tone: 'danger',
          },
          {
            title: 'GELU Arithmetic Intensity (I)',
            detail: 'I ~ 8 FLOP / 4 B = 2.0 FLOP/B (memory-bound!)',
            tone: 'warn',
          },
          {
            title: 'On-Chip SRAM / Registers',
            detail: 'Flushed to HBM at every kernel launch boundary',
            tone: 'default',
          },
        ],
        rightFooter: 'Predict: what changes when Inductor / XLA fuses all 3?',
        summary:
          'Predict first! In eager mode, BiasAdd and GELU sit far left of the GPU Roofline ridge point because each kernel streams full tensors to and from HBM.',
      },
      {
        cursorIdx: 1,
        activeBadge: 'Step 1: TorchDynamo (PEP 523) FX Graph Capture',
        ruleBadge: 'Hooks CPython frame eval -> emits guarded FX IR',
        leftTitle: 'KERNEL SCHEDULE & MEMORY TRAFFIC',
        leftCards: [
          {
            title: 'PEP 523 Frame Evaluation Hook',
            detail: 'Symbolic traces Python ops into torch.fx Graph',
            tone: 'accent',
          },
          {
            title: 'Runtime Guards Inserted',
            detail: 'Checks dtype=fp16, device=cuda, stride layout',
            tone: 'default',
          },
          {
            title: 'AOTAutograd Lowering',
            detail: 'Decomposes to ~250 ATen primitives (mm, add, erf)',
            tone: 'purple',
          },
        ],
        rightTitle: 'ROOFLINE & MEMORY HIERARCHY STATE',
        rightMode: 'slots',
        rightSlots: [
          {
            title: 'Captured FX Producer-Consumer DAG',
            detail: 'mm -> add(b) -> mul/erf (GELU) in one scope',
            tone: 'accent',
          },
          {
            title: 'Graph Break Avoidance',
            detail: 'No Python side-effects -> single unified graph',
            tone: 'ok',
          },
          {
            title: 'HBM Traffic Before Fusion',
            detail: 'Still 128 MiB intermediate traffic pre-fusion',
            tone: 'warn',
          },
        ],
        rightFooter: 'Full producer-consumer graph enables epilogue fusion.',
        summary:
          'TorchDynamo captures the Python execution into a static FX graph with shape/device guards, exposing the full MatMul -> Bias -> GELU chain.',
      },
      {
        cursorIdx: 3,
        activeBadge: 'Step 2: Epilogue Fusion into Registers / Shared SRAM',
        ruleBadge: 'Accumulators stay in regs -> add b + GELU pre-store',
        leftTitle: 'KERNEL SCHEDULE & MEMORY TRAFFIC',
        leftCards: [
          {
            title: 'Single Fused Kernel Launch',
            detail: '1 CUDA/Triton launch replaces 3 launches & syncs',
            tone: 'ok',
          },
          {
            title: 'Accumulator Epilogue in Registers',
            detail: 'acc = dot(X,W); acc += b; y = gelu(acc) in SRAM',
            tone: 'ok',
          },
          {
            title: 'Dead Intermediate Buffers',
            detail: 'T1 and T2 are never allocated or written to HBM!',
            tone: 'accent',
          },
        ],
        rightTitle: 'ROOFLINE & MEMORY HIERARCHY STATE',
        rightMode: 'slots',
        rightSlots: [
          {
            title: 'HBM Traffic Eliminated',
            detail: '0 bytes written/read for T1 & T2 (-128 MiB saved!)',
            tone: 'ok',
          },
          {
            title: 'Effective Epilogue Latency',
            detail: 'Bias + GELU hidden inside Tensor Core store pipe',
            tone: 'ok',
          },
          {
            title: 'Register Pressure Check',
            detail: 'Balances tile size vs. local-mem register spills',
            tone: 'accent',
          },
        ],
        rightFooter: 'Fusing consumers onto MatMul lifts Roofline intensity.',
        summary:
          'TorchInductor and XLA fuse BiasAdd and GELU directly into the MatMul epilogue while the tile accumulator is still resident in GPU registers/SRAM.',
      },
      {
        cursorIdx: 4,
        activeBadge: 'Step 3: Roofline Shift Achieved (Compute-Bound Peak)',
        ruleBadge: 'HBM bottleneck removed -> rides Tensor Core ceiling',
        leftTitle: 'KERNEL SCHEDULE & MEMORY TRAFFIC',
        leftCards: [
          {
            title: 'HBM Writes: 3 -> 1',
            detail: 'Only final tensor Y leaves on-chip SRAM to HBM',
            tone: 'ok',
          },
          {
            title: 'Combined Arithmetic Intensity',
            detail: 'I jumps past H100 ~295 FLOP/B ridge for large K',
            tone: 'ok',
          },
          {
            title: 'XLA Algebraic Cleanup',
            detail: 'Constant fold + layout propagation run pre-fusion',
            tone: 'accent',
          },
        ],
        rightTitle: 'ROOFLINE & MEMORY HIERARCHY STATE',
        rightMode: 'slots',
        rightSlots: [
          {
            title: 'Unfused Total Kernel Time',
            detail: 'MatMul + 2 HBM-bound passes (stalled on 3.35 TB/s)',
            tone: 'warn',
          },
          {
            title: 'Fused Total Kernel Time',
            detail: '~1.03x MatMul alone — epilogue overhead near zero',
            tone: 'ok',
          },
          {
            title: 'Invariant',
            detail: 'Keep intermediate tiles inside on-chip SRAM/regs!',
            tone: 'accent',
          },
        ],
        rightFooter: 'Intensity scales when intermediates stay inside SRAM.',
        summary:
          'Eliminating T1 and T2 HBM round-trips folds Bias and GELU into the MatMul epilogue for virtually zero extra memory-bus latency.',
        bannerTone: 'ok',
      },
    ],
    verdict: 'Operator fusion eliminates intermediate HBM round-trips by running Bias+GELU in SRAM/registers.',
  },

  'triton-bank-swizzle': {
    id: 'triton-bank-swizzle',
    shortLabel: '3. Triton Bank Swizzle',
    title: 'Triton Blocked Tile Layout & 32-Bank SRAM Conflict Swizzling',
    specLine: '32x32 FP16 Tile · 32 Shared-Memory (SRAM) Banks (4-byte stride)',
    ribbon: ['Tile SPMD', 'Naive Row-Major', '32-Way Conflict', 'XOR Swizzle', '1-Cycle Bank'],
    question:
      'When a Triton 32x32 FP16 tile is stored row-major in 32-bank GPU SRAM, what happens on a column-wise load?',
    options: [
      {
        id: 'zero-conflict',
        label: 'Zero conflicts because each warp thread reads a distinct row index',
      },
      {
        id: '32-way-conflict',
        label: 'All 32 threads hit Bank 0 simultaneously (32-way conflict) unless padded/swizzled',
      },
      {
        id: 'auto-hbm-bypass',
        label: 'Hardware silently redirects column loads directly to HBM without SRAM',
      },
    ],
    correctOptionId: '32-way-conflict',
    steps: [
      {
        cursorIdx: 0,
        activeBadge: 'Stage 0: Triton Tile-Level SPMD Abstraction',
        ruleBadge: 'Author writes tl.load/dot; compiler picks warp layout',
        leftTitle: 'TRITON COMPILER & SRAM BANK GEOMETRY',
        leftCards: [
          {
            title: 'Programmer View: Blocked Tile',
            detail: 'A = tl.load(a_ptr); tl.dot(A, B) (no threadIdx!)',
            tone: 'accent',
          },
          {
            title: 'GPU SRAM Hardware Rule',
            detail: '32 banks, 4B wide: bank(addr) = (addr / 4) % 32',
            tone: 'default',
          },
          {
            title: 'FP16 Row Stride (64 elems)',
            detail: '64 * 2B = 128B = 32 banks per row (full wrap!)',
            tone: 'purple',
          },
        ],
        rightTitle: 'SRAM BANK MAPPING (COLUMN 0 LOAD)',
        rightMode: 'slots',
        rightSlots: [
          {
            title: 'Warp Reads Column j=0 Across Rows 0..31',
            detail: 'Row r stride = 64B (or 128B for 64-elem tile)',
            tone: 'accent',
          },
          {
            title: 'Case: 64-Col FP16 Tile (128B Row)',
            detail: '128B / 4B = 32 banks -> every row hits Bank 0!',
            tone: 'warn',
          },
          {
            title: 'Triton Compiler Responsibility',
            detail: 'Synthesize SRAM layout with zero CUDA hints',
            tone: 'default',
          },
        ],
        rightFooter: 'Predict: what happens on a 32-thread column-0 load?',
        summary:
          'Predict first! In Triton, you program over entire 2D blocks while the compiler chooses the shared-memory (SRAM) layout and thread mapping.',
      },
      {
        cursorIdx: 2,
        activeBadge: 'Stage 1: Naive Row-Major Triggers 32-Way Bank Conflict!',
        ruleBadge: 'addr(r,0) = r*128B -> (r*32)%32 == 0 for 32 threads',
        leftTitle: 'TRITON COMPILER & SRAM BANK GEOMETRY',
        leftCards: [
          {
            title: 'Thread 0 -> tile[0][0]',
            detail: 'Byte offset 0 -> Bank (0 / 4) % 32 = Bank 0',
            tone: 'danger',
          },
          {
            title: 'Thread 1 -> tile[1][0]',
            detail: 'Byte offset 128 -> Bank (128 / 4) % 32 = Bank 0',
            tone: 'danger',
          },
          {
            title: 'Threads 0..31 Collide!',
            detail: 'All 32 requests serialize onto Bank 0 -> 32x slow!',
            tone: 'danger',
          },
        ],
        rightTitle: 'SRAM BANK MAPPING (COLUMN 0 LOAD)',
        rightMode: 'slots',
        rightSlots: [
          {
            title: 'Bank 0 Queue Depth: 32 Threads',
            detail: 'Banks 1..31 sit idle while Bank 0 replays 32x',
            tone: 'danger',
          },
          {
            title: 'Tensor Core Starvation',
            detail: 'ldmatrix stalls waiting on serialized SRAM banks',
            tone: 'warn',
          },
          {
            title: 'Why Manual Padding Hurts Alignment',
            detail: 'Simple +16B padding breaks 128B cp.async stores',
            tone: 'default',
          },
        ],
        rightFooter: 'Power-of-two strides alias every row onto Bank 0.',
        summary:
          'With a power-of-two row stride (128B), every row begins on Bank 0, causing a 32-way bank conflict when a warp reads column 0.',
        bannerTone: 'warn',
      },
      {
        cursorIdx: 3,
        activeBadge: 'Stage 2: Triton Synthesizes XOR Swizzled Shared Layout',
        ruleBadge: 'bank = c_word ^ (r & 31) spreads rows across banks',
        leftTitle: 'TRITON COMPILER & SRAM BANK GEOMETRY',
        leftCards: [
          {
            title: 'Compiler Pass: TritonGPUPipeline',
            detail: 'Sets swizzled #triton_gpu.shared layout attribute',
            tone: 'purple',
          },
          {
            title: 'XOR Bank Swizzle Formula',
            detail: 'bank(r, c_word) = c_word ^ (r & 31) (0 padding!)',
            tone: 'ok',
          },
          {
            title: '128-bit Vector Coalescing Kept',
            detail: '16B chunks stay aligned for cp.async HBM loads',
            tone: 'ok',
          },
        ],
        rightTitle: 'SRAM BANK MAPPING (COLUMN 0 LOAD)',
        rightMode: 'slots',
        rightSlots: [
          {
            title: 'Rows 0..31 Column 0 Mapping',
            detail: 'Bijection maps rows 0..31 -> Banks 0..31!',
            tone: 'ok',
          },
          {
            title: 'Zero Memory Footprint Overhead',
            detail: 'Unlike +pad cols, XOR swizzle wastes 0 B of SRAM',
            tone: 'accent',
          },
          {
            title: 'Address Arithmetic Cost',
            detail: 'Single bitwise XOR in ALU (free at index calc)',
            tone: 'ok',
          },
        ],
        rightFooter: 'Triton attaches swizzled layout attrs in MLIR IR.',
        summary:
          'Triton eliminates bank conflicts automatically by encoding an XOR swizzle (or padding when needed) into the MLIR shared-memory layout attribute.',
      },
      {
        cursorIdx: 4,
        activeBadge: 'Stage 3: Conflict-Free 1-Cycle SRAM & Tensor Core Feed',
        ruleBadge: '32 warp threads hit distinct banks -> 100% SRAM BW',
        leftTitle: 'TRITON COMPILER & SRAM BANK GEOMETRY',
        leftCards: [
          {
            title: 'SRAM Replay Cycles',
            detail: 'Dropped from 32 cycles -> 1 cycle per ldmatrix',
            tone: 'ok',
          },
          {
            title: 'Coalesced Global HBM Loads',
            detail: 'Contiguous threads pull cache lines via cp.async',
            tone: 'ok',
          },
          {
            title: 'Developer Ergonomics',
            detail: '25 lines of Python vs. 400 lines of CUDA C++',
            tone: 'accent',
          },
        ],
        rightTitle: 'SRAM BANK MAPPING (COLUMN 0 LOAD)',
        rightMode: 'slots',
        rightSlots: [
          {
            title: 'Active Banks: 32 / 32 Parallel',
            detail: 'Zero collisions on row writes and column reads',
            tone: 'ok',
          },
          {
            title: 'Invariant',
            detail: 'Tile ops let the compiler own layout + swizzling',
            tone: 'accent',
          },
        ],
        rightFooter: 'Tillet et al. (2019): Blocked tiles match cuBLAS.',
        summary:
          'XOR swizzling spreads column accesses evenly across banks while preserving 128-bit HBM->SRAM copy alignment—all synthesized automatically by Triton.',
        bannerTone: 'ok',
      },
    ],
    verdict: 'Row-major power-of-two tiles trigger 32-way SRAM bank conflicts; Triton’s XOR swizzle restores 1-cycle access.',
  },

  'wasm-guard-pages': {
    id: 'wasm-guard-pages',
    shortLabel: '4. Wasm Guard Pages',
    title: 'WebAssembly (Wasm) Structured CFG & Cranelift Guard-Page Bounds',
    specLine: 'i32.load offset=16 · 4 GiB Linear Memory + 2 GiB PROT_NONE Guard',
    ribbon: ['Validate CFG', '6 GiB VA Slot', 'Emit MOV', 'Valid Load', 'OOB Trap'],
    question:
      'How does Cranelift eliminate explicit per-load bounds-check branches for 32-bit WebAssembly (Wasm) linear memory?',
    options: [
      {
        id: 'static-analysis-only',
        label: 'Proves every pointer inbounds at compile time and traps nothing at runtime',
      },
      {
        id: 'guard-page-va',
        label: 'Reserves 4 GiB slot + 2 GiB PROT_NONE guard so OOB traps via SIGSEGV',
      },
      {
        id: 'page-table-per-load',
        label: 'Issues an mprotect syscall before every Wasm i32.load instruction',
      },
    ],
    correctOptionId: 'guard-page-va',
    steps: [
      {
        cursorIdx: 0,
        activeBadge: 'Stage 0: Single-Pass Structured CFG Validation',
        ruleBadge: 'Only block/loop/if -> O(n) validation & Cranelift',
        leftTitle: 'WASMTIME / CRANELIFT SANDBOX STATE',
        leftCards: [
          {
            title: 'Wasm Module Bytecode',
            detail: 'Structured block/loop/if (no arbitrary goto CFG)',
            tone: 'accent',
          },
          {
            title: 'Operand Address Formula',
            detail: 'eff_addr = zext64(dyn_u32) + static_u32_offset',
            tone: 'default',
          },
          {
            title: 'Max Dynamic + Static Reach',
            detail: 'dyn_u32 <= 4 GiB - 1; static offset=16 (< 2 GiB)',
            tone: 'purple',
          },
        ],
        rightTitle: '64-BIT VIRTUAL ADDRESS (VA) RESERVATION',
        rightMode: 'slots',
        rightSlots: [
          {
            title: '[0 GiB .. heap_len): RW Linear RAM',
            detail: 'Live Wasm heap backed by physical RAM pages',
            tone: 'ok',
          },
          {
            title: '[heap_len .. 6 GiB): PROT_NONE Guard',
            detail: 'Unmapped VA pages (0 RAM cost; OS traps access)',
            tone: 'purple',
          },
          {
            title: 'Base Register R15 (vmctx heap_base)',
            detail: 'Pinned base of the 6 GiB virtual reservation',
            tone: 'accent',
          },
        ],
        rightFooter: 'Predict Cranelift x86-64 code for i32.load offset=16.',
        summary:
          'Predict first! Wasmtime reserves a 6 GiB virtual address slot per 32-bit instance: up to 4 GiB linear memory plus a 2 GiB trailing PROT_NONE guard.',
      },
      {
        cursorIdx: 2,
        activeBadge: 'Stage 1: Cranelift Emits Branchless Load Instruction',
        ruleBadge: 'offset(16) + 4B <= 2 GiB guard -> 0 cmp/jb checks!',
        leftTitle: 'WASMTIME / CRANELIFT SANDBOX STATE',
        leftCards: [
          {
            title: 'Compiled x86-64 Instruction',
            detail: 'mov eax, dword ptr [r15 + rdi + 16] (single load!)',
            tone: 'ok',
          },
          {
            title: 'Zero-Extend Guard (32->64 bit)',
            detail: 'mov edi, edi ensures upper 32 bits of RDI are zero',
            tone: 'accent',
          },
          {
            title: 'Spectre v1 Margin Bonus',
            detail: 'Speculative loads into 2 GiB guard fault safely',
            tone: 'purple',
          },
        ],
        rightTitle: '64-BIT VIRTUAL ADDRESS (VA) RESERVATION',
        rightMode: 'slots',
        rightSlots: [
          {
            title: 'Why 2 GiB Guard (4 + 2 = 6 GiB)?',
            detail: 'x86-64 disp32 is signed [-2 GiB, +2 GiB - 1]!',
            tone: 'accent',
          },
          {
            title: 'Rare Huge Offsets (>= 2 GiB)',
            detail: 'Fallback: explicit software bounds check emitted',
            tone: 'warn',
          },
          {
            title: 'Branch Predictor Savings',
            detail: 'Eliminates millions of cmp+jae checks in loops',
            tone: 'ok',
          },
        ],
        rightFooter: 'OS MMU hardware enforces bounds at zero CPU cycles.',
        summary:
          'Because disp32 = 16 fits well inside the 2 GiB PROT_NONE guard, Cranelift elides the software bounds check and emits a single branchless MOV.',
      },
      {
        cursorIdx: 3,
        activeBadge: 'Stage 2: In-Bounds Execution (Fast Path)',
        ruleBadge: 'dyn=0x1000 -> [R15 + 0x1010] hits mapped RW page',
        leftTitle: 'WASMTIME / CRANELIFT SANDBOX STATE',
        leftCards: [
          {
            title: 'Register RDI (dyn_u32)',
            detail: '0x0000_0000_0000_1000 (inside 64 MiB active heap)',
            tone: 'ok',
          },
          {
            title: 'Effective Address',
            detail: 'R15 + 0x1010 -> mapped RW page in host L1D cache',
            tone: 'ok',
          },
          {
            title: 'Branch Overhead',
            detail: '0 comparison instructions, 0 branch mispredictions',
            tone: 'accent',
          },
        ],
        rightTitle: '64-BIT VIRTUAL ADDRESS (VA) RESERVATION',
        rightMode: 'slots',
        rightSlots: [
          {
            title: 'MMU Translation Result',
            detail: 'Valid PTE -> returns 32-bit value directly to EAX',
            tone: 'ok',
          },
          {
            title: 'Memory64 (wasm64) Caveat',
            detail: '64-bit indices > 6 GiB need explicit check/mask',
            tone: 'warn',
          },
        ],
        rightFooter: 'Valid Wasm loads match native C/Rust load latency.',
        summary:
          'On valid offsets, the CPU executes the single MOV directly through the hardware MMU and L1 cache with zero software check overhead.',
      },
      {
        cursorIdx: 4,
        activeBadge: 'Stage 3: Out-of-Bounds Hits PROT_NONE -> Clean Trap',
        ruleBadge: '0xFFFF_FFF8 + 16 = 0x1_0000_0008 (in PROT_NONE)',
        leftTitle: 'WASMTIME / CRANELIFT SANDBOX STATE',
        leftCards: [
          {
            title: 'Malicious / Buggy RDI',
            detail: '0xFFFF_FFF8 -> eff_offset = 4 GiB + 8 bytes (OOB!)',
            tone: 'danger',
          },
          {
            title: 'Hardware Page Fault (SIGSEGV)',
            detail: 'Lands inside [4 GiB .. 6 GiB) PROT_NONE guard',
            tone: 'danger',
          },
          {
            title: 'Wasmtime Signal Handler',
            detail: 'Matches PC in Cranelift trap table -> Wasm Trap',
            tone: 'ok',
          },
        ],
        rightTitle: '64-BIT VIRTUAL ADDRESS (VA) RESERVATION',
        rightMode: 'slots',
        rightSlots: [
          {
            title: 'Host Memory Isolated!',
            detail: 'Cannot wrap around or touch host/sandbox heaps',
            tone: 'ok',
          },
          {
            title: 'Invariant',
            detail: 'Guard pages turn bounds checks into MMU faults',
            tone: 'accent',
          },
        ],
        rightFooter: 'MMU enforces sandbox isolation with 0 branch cost.',
        summary:
          'Out-of-bounds accesses cannot wrap around past 4 GiB and instead hit PROT_NONE, triggering a hardware SIGSEGV that Wasmtime converts into a deterministic Wasm trap.',
        bannerTone: 'ok',
      },
    ],
    verdict: '4 GiB slot + 2 GiB PROT_NONE guard lets Cranelift elide bounds checks and trap OOB via SIGSEGV.',
  },
};

const STEP_LABELS = ['0. Predict', '1. Trigger', '2. Mechanism', '3. Invariant & Verdict'] as const;

export function MlirTritonFusionLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('mlir-lowering');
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
        '.ai-comp-lab-anim',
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
      title="Interactive AI & Sandbox Compiler Lab: MLIR, SRAM Fusion, Triton Banking & Wasm Guards"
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
            aria-label={`Interactive compiler pipeline simulator for ${preset.title}`}
          >
            <defs>
              <marker
                id="comp5-lab-arr"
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
                id="comp5-lab-red-arr"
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
                id="comp5-lab-ok-arr"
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
            <g className="ai-comp-lab-anim">
              <rect
                x={140}
                y={52}
                width={560}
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
                <g key={`${card.title}-${i}`} className="ai-comp-lab-anim">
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
                    fontSize="10.6"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {card.title}
                  </text>
                  <text
                    x={46}
                    y={fy + 34}
                    fontSize="9.5"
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
              fontSize="9.1"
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
                  const sy = 34 + idx * 54;
                  const palette = tonePalette(slot.tone);
                  return (
                    <g key={`${slot.title}-${idx}`} className="ai-comp-lab-anim">
                      <rect
                        x={16}
                        y={sy}
                        width={362}
                        height={46}
                        rx={8}
                        fill={palette.fill}
                        stroke={palette.stroke}
                        strokeWidth="1.6"
                      />
                      <text
                        x={28}
                        y={sy + 19}
                        fontSize="10.6"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill="var(--text)"
                      >
                        {slot.title}
                      </text>
                      <text
                        x={28}
                        y={sy + 36}
                        fontSize="9.5"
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
                        : edge.tone === 'accent'
                        ? 'var(--accent)'
                        : 'var(--text-muted)';
                    const marker =
                      edge.tone === 'danger'
                        ? 'url(#comp5-lab-red-arr)'
                        : edge.tone === 'ok'
                        ? 'url(#comp5-lab-ok-arr)'
                        : 'url(#comp5-lab-arr)';
                    const sameRow = Math.abs(src.y - dst.y) < 10;
                    const isDiag = Math.abs(src.x - dst.x) > 10 && Math.abs(src.y - dst.y) >= 10;
                    let x1 = src.x;
                    let y1 = src.y + 19;
                    let x2 = dst.x;
                    let y2 = dst.y - 21;
                    if (sameRow) {
                      x1 = src.x + (src.w ?? 116) / 2;
                      y1 = src.y;
                      x2 = dst.x - (dst.w ?? 116) / 2 - 2;
                      y2 = dst.y;
                    } else if (isDiag) {
                      x1 = src.x - 18;
                      y1 = src.y + 19;
                      x2 = dst.x + 18;
                      y2 = dst.y - 21;
                    }
                    const pillW = edge.pillW ?? 76;
                    return (
                      <g key={`${edge.from}-${edge.to}-${idx}`} className="ai-comp-lab-anim">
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
                              x={edge.labelX - pillW / 2}
                              y={edge.labelY - 9}
                              width={pillW}
                              height={17}
                              rx={8.5}
                              fill="var(--bg-elevated)"
                              stroke={stroke}
                              strokeWidth="1.1"
                            />
                            <text
                              x={edge.labelX}
                              y={edge.labelY + 2.5}
                              textAnchor="middle"
                              fontSize="9"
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
                    const w = node.w ?? 116;
                    const palette = tonePalette(node.tone);
                    return (
                      <g key={node.id} className="ai-comp-lab-anim">
                        <rect
                          x={node.x - w / 2}
                          y={node.y - 19}
                          width={w}
                          height={38}
                          rx={8}
                          fill={palette.fill}
                          stroke={palette.stroke}
                          strokeWidth="1.7"
                        />
                        <text
                          x={node.x}
                          y={node.y - 2}
                          textAnchor="middle"
                          fontSize="11.2"
                          fontWeight="700"
                          fontFamily="var(--font-mono)"
                          fill="var(--text)"
                        >
                          {node.label}
                        </text>
                        <text
                          x={node.x}
                          y={node.y + 12}
                          textAnchor="middle"
                          fontSize="9"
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
                    y={202}
                    width={362}
                    height={30}
                    rx={6}
                    fill="var(--bg-subtle)"
                    stroke="var(--border)"
                  />
                  <text
                    x={197}
                    y={220}
                    textAnchor="middle"
                    fontSize="9.1"
                    fontFamily="var(--font-mono)"
                    fill="var(--text-muted)"
                  >
                    {current.rightFooter}
                  </text>
                </>
              )}
            </g>
          </svg>
        </div>

        {/* Compact Legend & Inline Glossary */}
        <div
          className="panel-box"
          style={{
            padding: '0.45rem 0.75rem',
            background: 'var(--bg-subtle)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.45rem 0.9rem',
            fontSize: '0.72rem',
            color: 'var(--text-secondary)',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.6rem' }}>
            <span style={{ fontWeight: 700, color: 'var(--text)' }}>Color Legend:</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.28rem' }}>
              <span style={{ width: 9, height: 9, borderRadius: 2, background: 'var(--accent)', display: 'inline-block' }} />
              Active / Focus
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.28rem' }}>
              <span style={{ width: 9, height: 9, borderRadius: 2, background: 'var(--ok)', display: 'inline-block' }} />
              Done / Safe / Fast
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.28rem' }}>
              <span style={{ width: 9, height: 9, borderRadius: 2, background: 'var(--purple)', display: 'inline-block' }} />
              Intermediate / Guard
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.28rem' }}>
              <span style={{ width: 9, height: 9, borderRadius: 2, background: 'var(--warn)', display: 'inline-block' }} />
              Bottleneck
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.28rem' }}>
              <span style={{ width: 9, height: 9, borderRadius: 2, background: 'var(--danger)', display: 'inline-block' }} />
              Conflict / Fault
            </span>
          </div>
          <span className="mono" style={{ fontSize: '0.69rem', color: 'var(--text-muted)' }}>
            HBM=off-chip RAM · SRAM=on-chip scratchpad · VA=virtual addr · MMU=page-table hw · PROT_NONE=no-access page · SIGSEGV=page fault
          </span>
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
