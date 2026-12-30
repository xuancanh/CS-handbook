import type { Module } from '@/types/content';
import { egraphsCongruenceAndSuperoptTopic } from './egraphsCongruenceAndSuperopt';
import { formalVerificationSalsaAndLabTopic } from './formalVerificationSalsaAndLab';

export const compModule11EgraphsVerification: Module = {
  id: 'comp-11-egraphs-verification',
  number: 9,
  title: 'Equality Saturation (E-Graphs), Superoptimization & Formal Verification',
  subtitle:
    'The phase-ordering paradox & silent miscompilation; Congruence closure & E-graph invariants; Equality Saturation (`egg` deferred rebuild) & extraction NP-hardness; enumerative/stochastic superoptimization (`Souper` & `STOKE`); `Alive2` `undef`/`poison`/UB refinement (`nsw`/`nuw` traps); `Salsa` Red–Green incremental query compilers; 2024–2026 Cranelift `aegraphs`, `egglog` & MLIR `eqsat`; and catching LLVM miscompiles via `llvm-reduce` + `alive-tv`.',
  prerequisites:
    'comp-02-ssa-opt (Chapter 4: SSA IR, GVN & Dataflow Optimizations) and comp-09-ipa-points-to (Chapter 6: Abstract Interpretation & Whole-Program Analysis).',
  status: 'ready',
  topics: [egraphsCongruenceAndSuperoptTopic, formalVerificationSalsaAndLabTopic],
};
