import type { Subject } from '@/types/content';
import { quantumModule05ComplexTensors } from './05-complex-linalg-tensor-basics';
import { quantumModule01QubitsBloch } from './01-qubits-bloch-clifford-gates';
import { quantumModule02EntanglementGrover } from './02-entanglement-teleportation-grover';
import { quantumModule03QftShorPeriod } from './03-qft-phase-estimation-shor';
import { quantumModule07FtqcHamiltonianQsvt } from './07-ftqc-hamiltonian-sim-qsvt';
import { quantumModule10CompilationZx } from './10-quantum-compilation-zx-calculus';
import { quantumModule04NoiseSurfaceQldpc } from './04-noise-surface-codes-qldpc';
import { quantumModule08QuantumInfoQkd } from './08-quantum-info-nonlocality-qkd';
import { quantumModule06NisqHardware } from './06-nisq-vqe-qaoa-hardware-modalities';
import { quantumModule09QuantumComplexity } from './09-quantum-complexity-bqp-qma';

export const quantumComputingSubject: Subject = {
  id: 'quantum-computing',
  title: 'Quantum Computing',
  shortTitle: 'Quantum',
  description:
    'Complete 10-chapter Quantum Computing course: Complex Amplitudes, Unitary Operators & Kronecker Tensor Algebra, Dirac Ket Algebra, Bloch Sphere & Clifford+T Gates, Bell Entanglement, Teleportation & Grover Search, QFT, Phase Estimation & Shor Period-Finding, Fault-Tolerant Hamiltonian Simulation, LCU/Qubitization, QAE & QSVT Grand Unification, Quantum Compilation, SABRE Routing, ZX-Calculus, Stim Tableaus & Lattice-Surgery Software Stacks, T1/T2 Decoherence, Knill–Laflamme, Surface Codes & qLDPC Error Correction, Quantum Information Theory, CHSH Nonlocality & QKD/DI-QKD, NISQ VQE/QAOA, Barren Plateaus & Physical Qubit Hardware Modalities, and Quantum Complexity Theory (BQP, QMA, QIP=PSPACE, Polynomial Method & Forrelation).',
  status: 'active',
  modules: [
    { ...quantumModule05ComplexTensors, number: 1 },
    { ...quantumModule01QubitsBloch, number: 2 },
    { ...quantumModule02EntanglementGrover, number: 3 },
    { ...quantumModule03QftShorPeriod, number: 4 },
    { ...quantumModule07FtqcHamiltonianQsvt, number: 5 },
    { ...quantumModule10CompilationZx, number: 6 },
    { ...quantumModule04NoiseSurfaceQldpc, number: 7 },
    { ...quantumModule08QuantumInfoQkd, number: 8 },
    { ...quantumModule06NisqHardware, number: 9 },
    { ...quantumModule09QuantumComplexity, number: 10 },
  ],
};
