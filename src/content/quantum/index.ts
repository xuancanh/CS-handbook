import type { Subject } from '@/types/content';
import { quantumModule01QubitsBloch } from './01-qubits-bloch-clifford-gates';
import { quantumModule02EntanglementGrover } from './02-entanglement-teleportation-grover';
import { quantumModule03QftShorPeriod } from './03-qft-phase-estimation-shor';
import { quantumModule04NoiseSurfaceQldpc } from './04-noise-surface-codes-qldpc';

export const quantumComputingSubject: Subject = {
  id: 'quantum-computing',
  title: 'Quantum Computing',
  shortTitle: 'Quantum',
  description:
    'Dirac Ket Algebra, Bloch Sphere & Clifford+T Universal Gate Decomposition, Bell Entanglement, Teleportation & Grover Quadratic Amplitude Amplification, Quantum Fourier Transform (QFT), Phase Estimation & Shor Period-Finding, and T1/T2 Decoherence, Gottesman–Knill, Surface Codes & qLDPC Error Correction.',
  status: 'active',
  modules: [
    quantumModule01QubitsBloch,
    quantumModule02EntanglementGrover,
    quantumModule03QftShorPeriod,
    quantumModule04NoiseSurfaceQldpc,
  ],
};
