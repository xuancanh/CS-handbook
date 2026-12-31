import type { Module } from '@/types/content';
import { compilationSynthesisAndRoutingTopic } from './compilationSynthesisAndRouting';
import { zxCalculusTableausAndFtqcCompilersTopic } from './zxCalculusTableausAndFtqcCompilers';

export const quantumModule10CompilationZx: Module = {
  id: 'quantum-10-compilation-zx',
  number: 6,
  title: 'Quantum Compilation, ZX-Calculus & Quantum Software Stacks',
  subtitle:
    'Topology & native gate lowering, Solovay–Kitaev vs. Ross–Selinger optimal T-count synthesis, Cartan/KAK SU(4) 3-CNOT bounds, NP-hard SWAP routing & bidirectional SABRE, gate commutation & peephole optimization, ZX-Calculus (spiders, fusion, π-copy, bialgebra, phase gadgets & #P-hard gflow extraction), O(n²) Clifford tableaus (CHP/Stim), Lattice-Surgery PBC T-factory compilation, crosstalk scheduling, and 2024–2026 Qiskit/TKET/PyZX/Stim stacks.',
  prerequisites:
    'Chapters 2 & 5 (quantum-01-qubits, quantum-07-ftqc-qsvt): Clifford + T universality, Gottesman–Knill theorem, and QSVT/FTQC T-gate budgets.',
  status: 'ready',
  topics: [compilationSynthesisAndRoutingTopic, zxCalculusTableausAndFtqcCompilersTopic],
};
