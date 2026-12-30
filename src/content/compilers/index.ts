import type { Subject } from '@/types/content';
import { compModule06GrammarsAutomata } from './06-formal-grammars-automata-basics';
import { compModule01Frontend } from './01-lexing-parsing-ast-lowering';
import { compModule07SemanticTypesAbi } from './07-semantic-analysis-types-abis';
import { compModule02SsaOpt } from './02-ssa-ir-dataflow-optimizations';
import { compModule08LoopPolyhedral } from './08-loop-transformations-polyhedral';
import { compModule09IpaPointsTo } from './09-ipa-points-to-devirtualization';
import { compModule03Backend } from './03-instruction-selection-regalloc-codegen';
import { compModule10LinkingCoro } from './10-object-linking-exceptions-coroutines';
import { compModule11EgraphsVerification } from './11-egraphs-superopt-formal-verification';
import { compModule04JitGc } from './04-tiered-jits-runtime-gc';
import { compModule05AiCompilers } from './05-ai-compilers-mlir-triton-xla';

export const compilersSubject: Subject = {
  id: 'compilers',
  title: 'Compilers',
  shortTitle: 'Compilers',
  description:
    'Complete 11-chapter Graduate & Staff Compilers course: Formal Grammars, Thompson NFA→DFA & LL(1) Parsing Basics, SIMD Zero-Copy Lexing & Pratt/LR/Rowan CSTs, Semantic Analysis, Type Inference & System V AMD64/AAPCS64 ABIs, SSA Dominance Frontiers & GVN/SCCP/SROA, Loop Transformations, Dependence Analysis & Polyhedral Compilation (SCEV, GCD/Banerjee, Unimodular/ISL, MLIR transform & VPlan), Interprocedural Analysis, Points-To Aliasing (Andersen/Steensgaard), Abstract Interpretation, Devirtualization & MLGO/FatLTO, Instruction Selection, Graph-Coloring RegAlloc & ThinLTO/BOLT, Object Linking (PIC/GOT/PLT, lld/mold), Zero-Cost .eh_frame/SFrame Unwinding & Coroutine HALO Lowering, Equality Saturation (E-Graphs/egg/Cranelift aegraphs), Alive2 SMT Validation & Salsa Query Compilers, Tiered JITs/Inline Caches/ZGC, and MLIR/Triton/XLA/Wasm Cranelift.',
  status: 'active',
  modules: [
    { ...compModule06GrammarsAutomata, number: 1 },
    { ...compModule01Frontend, number: 2 },
    { ...compModule07SemanticTypesAbi, number: 3 },
    { ...compModule02SsaOpt, number: 4 },
    { ...compModule08LoopPolyhedral, number: 5 },
    { ...compModule09IpaPointsTo, number: 6 },
    { ...compModule03Backend, number: 7 },
    { ...compModule10LinkingCoro, number: 8 },
    { ...compModule11EgraphsVerification, number: 9 },
    { ...compModule04JitGc, number: 10 },
    { ...compModule05AiCompilers, number: 11 },
  ],
};
