import type { Module } from '@/types/content';
import { mlirAndOperatorFusionTopic } from './mlirAndOperatorFusion';
import { tritonWasmAndGuardPagesTopic } from './tritonWasmAndGuardPages';

export const compModule05AiCompilers: Module = {
  id: 'comp-05-ai-compilers',
  number: 11,
  title: 'AI Compilers, MLIR, XLA, Triton & WebAssembly',
  subtitle:
    'Multi-Level Intermediate Representation (MLIR) extensible dialects (linalg → affine → scf → nvgpu/llvm) solving the N×M lowering matrix; XLA & torch.compile (TorchDynamo FX capture + TorchInductor) Roofline operator fusion in on-chip SRAM; Triton blocked tile programming with 32-bank XOR swizzling; and WebAssembly structured-CFG validation + Cranelift virtual-memory guard-page bounds elimination.',
  prerequisites:
    'comp-02-ssa-opt (Chapter 4: SSA IR, Dominance Frontiers & Dataflow Optimizations), comp-08-loop-polyhedral (Chapter 5: Loop Transformations & Polyhedral Compilation), comp-03-backend (Chapter 7: Instruction Selection, Register Allocation & Codegen), and comp-11-egraphs-verification (Chapter 9: Cranelift aegraphs & MLIR eqsat). GPU memory hierarchy (HBM vs. SRAM), warps, 32-bank shared memory, and virtual-memory guard pages are introduced inline in this chapter.',
  status: 'ready',
  topics: [mlirAndOperatorFusionTopic, tritonWasmAndGuardPagesTopic],
};
