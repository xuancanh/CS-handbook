import type { Module } from '@/types/content';
import { ipaPointsToAndAbstractInterpTopic } from './ipaPointsToAndAbstractInterp';
import { wholeProgramOptThinLtoAndLabTopic } from './wholeProgramOptThinLtoAndLab';

export const compModule09IpaPointsTo: Module = {
  id: 'comp-09-ipa-points-to',
  number: 6,
  title: 'Interprocedural Analysis, Points-To Aliasing & Whole-Program Optimization',
  subtitle:
    'Why intraprocedural SSA stalls across calls & heaps; Call-graph construction (CHA, RTA, VTA); Andersen O(N^3) inclusion vs. Steensgaard O(N alpha(N)) unification points-to lattices; Abstract Interpretation (Galois connections, widening/narrowing); k-CFA vs. object sensitivity; IPCP, inlining cost models, Whole-Program Devirtualization & Escape Analysis; L1i bloat & ThinLTO summary limits; 2024–2026 MLGO & FatLTO; and auditing -Rpass=inline.',
  prerequisites:
    'comp-02-ssa-opt (Chapter 4: SSA IR, Dominance Frontiers & Dataflow Optimizations) and comp-08-loop-polyhedral (Chapter 5: Loop Transformations, Dependence Analysis & Polyhedral Compilation).',
  status: 'ready',
  topics: [ipaPointsToAndAbstractInterpTopic, wholeProgramOptThinLtoAndLabTopic],
};
