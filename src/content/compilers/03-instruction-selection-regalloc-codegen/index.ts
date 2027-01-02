import type { Module } from '@/types/content';
import { instructionSelectionAndSchedulingTopic } from './instructionSelectionAndScheduling';
import { registerAllocationAndCodegenTopic } from './registerAllocationAndCodegen';

export const compModule03Backend: Module = {
  id: 'comp-03-backend',
  number: 7,
  title: 'Instruction Selection, Register Allocation & Codegen',
  subtitle:
    'Maximal Munch vs. BURS DP tree covering, LLVM SelectionDAG vs. GlobalISel, critical-path list scheduling, Chaitin–Briggs graph coloring (Simplify → Spill → Select, conservative coalescing & rematerialization) vs. Linear Scan and SSA chordal graphs, System V AMD64 / AAPCS64 ABIs, ThinLTO, PGO/BOLT binary layout, and DWARF/CFI preservation.',
  prerequisites:
    'comp-02-ssa-opt (Chapter 4: SSA IR, Dominance Frontiers & Dataflow Optimizations), comp-08-loop-polyhedral (Chapter 5: Loop Transformations, Dependence Analysis & Polyhedral Compilation), and comp-09-ipa-points-to (Chapter 6: Interprocedural Analysis, Points-To Aliasing & Whole-Program Optimization). Self-contained hardware primer included inline: virtual vs. physical registers, addressing modes, pipeline latency, calling conventions, and stack frames.',
  status: 'ready',
  topics: [instructionSelectionAndSchedulingTopic, registerAllocationAndCodegenTopic],
};
