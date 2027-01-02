import type { Module } from '@/types/content';
import { loopNormalFormAndDependenceAnalysisTopic } from './loopNormalFormAndDependenceAnalysis';
import { loopTransformsPolyhedralAndLabTopic } from './loopTransformsPolyhedralAndLab';

export const compModule08LoopPolyhedral: Module = {
  id: 'comp-08-loop-polyhedral',
  number: 5,
  title: 'Loop Transformations, Dependence Analysis & Polyhedral Compilation',
  subtitle:
    'Canonical loop normal form (preheader, header, latch, dedicated exits & LCSSA), basic/derived induction variables & stride-N L1 cache thrashing; iteration spaces Z^d, RAW/WAR/WAW loop-carried dependences, Distance/Direction vectors, GCD Test, Banerjee Inequality & unimodular validity; Scalar Evolution (SCEV), OSR, Unroll-and-Jam, Skewing, Tiling, Fusion/Fission & Swing Modulo Scheduling; Polyhedral Farkas Lemma + ISL vs. O(K^2) alias guards; 2024–2026 MLIR affine/transform, Halide/TVM & LLVM VPlan; and Clang -Rpass-missed + GEMM cache blocking.',
  prerequisites:
    'comp-02-ssa-opt (Chapter 4: SSA IR, Dominance Frontiers & Dataflow Optimizations). Essential hardware concepts—64-byte L1/L2 cache lines, row-major layout, and SIMD vector lanes—are introduced inline.',
  status: 'ready',
  topics: [loopNormalFormAndDependenceAnalysisTopic, loopTransformsPolyhedralAndLabTopic],
};
