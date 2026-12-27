import type { Subject } from '@/types/content';
import { compModule06GrammarsAutomata } from './06-formal-grammars-automata-basics';
import { compModule01Frontend } from './01-lexing-parsing-ast-lowering';
import { compModule07SemanticTypesAbi } from './07-semantic-analysis-types-abis';
import { compModule02SsaOpt } from './02-ssa-ir-dataflow-optimizations';
import { compModule08LoopPolyhedral } from './08-loop-transformations-polyhedral';
import { compModule03Backend } from './03-instruction-selection-regalloc-codegen';
import { compModule04JitGc } from './04-tiered-jits-runtime-gc';
import { compModule05AiCompilers } from './05-ai-compilers-mlir-triton-xla';

export const compilersSubject: Subject = {
  id: 'compilers',
  title: 'Compilers',
  shortTitle: 'Compilers',
  description:
    'Complete 8-chapter Graduate & Staff Compilers course: Formal Grammars, Thompson NFA→DFA & LL(1) Parsing Basics, SIMD Zero-Copy Lexing & Pratt/LR/Rowan CSTs, Semantic Analysis, Type Inference & System V AMD64/AAPCS64 ABIs, SSA Dominance Frontiers & GVN/SCCP/SROA, Loop Transformations, Dependence Analysis & Polyhedral Compilation (SCEV, GCD/Banerjee, Unimodular/ISL, MLIR transform & VPlan), Instruction Selection, Graph-Coloring RegAlloc & ThinLTO/BOLT, Tiered JITs/Inline Caches/ZGC, and MLIR/Triton/XLA/Wasm Cranelift.',
  status: 'active',
  modules: [
    { ...compModule06GrammarsAutomata, number: 1 },
    { ...compModule01Frontend, number: 2 },
    { ...compModule07SemanticTypesAbi, number: 3 },
    { ...compModule02SsaOpt, number: 4 },
    { ...compModule08LoopPolyhedral, number: 5 },
    { ...compModule03Backend, number: 6 },
    { ...compModule04JitGc, number: 7 },
    { ...compModule05AiCompilers, number: 8 },
  ],
};
