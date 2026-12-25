import type { Subject } from '@/types/content';
import { compModule01Frontend } from './01-lexing-parsing-ast-lowering';
import { compModule02SsaOpt } from './02-ssa-ir-dataflow-optimizations';
import { compModule03Backend } from './03-instruction-selection-regalloc-codegen';
import { compModule04JitGc } from './04-tiered-jits-runtime-gc';
import { compModule05AiCompilers } from './05-ai-compilers-mlir-triton-xla';

export const compilersSubject: Subject = {
  id: 'compilers',
  title: 'Compilers',
  shortTitle: 'Compilers',
  description:
    'Zero-copy lexing & Pratt/LR parsing, SSA dominance frontiers & dataflow passes (GVN/SCCP/SROA), SelectionDAG & Chaitin–Briggs graph-coloring codegen, tiered JITs & ZGC load barriers, and MLIR/XLA/Triton & WebAssembly compilation.',
  status: 'active',
  modules: [
    compModule01Frontend,
    compModule02SsaOpt,
    compModule03Backend,
    compModule04JitGc,
    compModule05AiCompilers,
  ],
};
