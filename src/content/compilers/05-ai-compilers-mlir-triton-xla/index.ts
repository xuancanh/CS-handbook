import type { Module } from '@/types/content';
import { mlirAndOperatorFusionTopic } from './mlirAndOperatorFusion';
import { tritonWasmAndGuardPagesTopic } from './tritonWasmAndGuardPages';

export const compModule05AiCompilers: Module = {
  id: 'comp-05-ai-compilers',
  number: 7,
  title: 'AI Compilers, MLIR, XLA, Triton & WebAssembly',
  subtitle:
    'Multi-Level Intermediate Representation (MLIR) extensible dialects (linalg → affine → scf → nvgpu/llvm) solving the N×M lowering matrix; XLA & torch.compile (TorchDynamo FX capture + TorchInductor) Roofline operator fusion in on-chip SRAM; Triton blocked tile programming with 32-bank XOR swizzling; and WebAssembly structured-CFG validation + Cranelift virtual-memory guard-page bounds elimination.',
  prerequisites:
    'comp-02-ssa-opt (Chapter 4: SSA IR, Dominance Frontiers & Dataflow Optimizations), comp-03-backend (Chapter 5: Instruction Selection, Register Allocation & Codegen), and GPU memory hierarchy basics (HBM vs. SRAM).',
  status: 'ready',
  topics: [mlirAndOperatorFusionTopic, tritonWasmAndGuardPagesTopic],
};
