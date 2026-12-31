import type { Module } from '@/types/content';
import { decoherenceAndEarlyQecTopic } from './decoherenceAndEarlyQec';
import { surfaceCodesQldpcAndFtqcTopic } from './surfaceCodesQldpcAndFtqc';

export const quantumModule04NoiseSurfaceQldpc: Module = {
  id: 'quantum-04-qec',
  number: 7,
  title: 'Quantum Noise, Surface Codes, qLDPC & Fault-Tolerant Quantum Computing',
  subtitle:
    'T₁ energy relaxation and T₂ dephasing decoherence, Density Matrices (Tr(ρ²) < 1) and Kraus channels, Knill–Laflamme exact QEC conditions and discrete error syndrome collapse in 3-qubit and Shor 9-qubit codes, 2D planar Surface Codes with Minimum-Weight Perfect Matching (MWPM) and the Threshold Theorem, plus constant-rate qLDPC codes and Magic-State Distillation.',
  prerequisites:
    'Chapters 2–6 (quantum-01-qubits, quantum-02-entanglement, quantum-03-qft-shor, quantum-07-ftqc-qsvt, quantum-10-compilation-zx): Bloch sphere state vectors, Clifford + T gates, phase kickback / QPE circuits, QSVT T-gate counts, and Clifford tableaus / lattice-surgery compilation.',
  status: 'ready',
  topics: [decoherenceAndEarlyQecTopic, surfaceCodesQldpcAndFtqcTopic],
};
