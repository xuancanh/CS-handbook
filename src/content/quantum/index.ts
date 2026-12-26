import type { Subject } from '@/types/content';
import { quantumModule05ComplexTensors } from './05-complex-linalg-tensor-basics';
import { quantumModule01QubitsBloch } from './01-qubits-bloch-clifford-gates';
import { quantumModule02EntanglementGrover } from './02-entanglement-teleportation-grover';
import { quantumModule03QftShorPeriod } from './03-qft-phase-estimation-shor';
import { quantumModule04NoiseSurfaceQldpc } from './04-noise-surface-codes-qldpc';
import { quantumModule06NisqHardware } from './06-nisq-vqe-qaoa-hardware-modalities';

export const quantumComputingSubject: Subject = {
  id: 'quantum-computing',
  title: 'Quantum Computing',
  shortTitle: 'Quantum',
  description:
    'Complete 6-chapter Quantum Computing course: Complex Amplitudes, Unitary Operators & Kronecker Tensor Algebra, Dirac Ket Algebra, Bloch Sphere & Clifford+T Gates, Bell Entanglement, Teleportation & Grover Search, QFT, Phase Estimation & Shor Period-Finding, T1/T2 Decoherence, Surface Codes & qLDPC Error Correction, and NISQ VQE/QAOA, Barren Plateaus & Physical Qubit Hardware Modalities.',
  status: 'active',
  modules: [
    { ...quantumModule05ComplexTensors, number: 1 },
    { ...quantumModule01QubitsBloch, number: 2 },
    { ...quantumModule02EntanglementGrover, number: 3 },
    { ...quantumModule03QftShorPeriod, number: 4 },
    { ...quantumModule04NoiseSurfaceQldpc, number: 5 },
    { ...quantumModule06NisqHardware, number: 6 },
  ],
};
