import type { Module } from '@/types/content';
import { decoherenceAndEarlyQecTopic } from './decoherenceAndEarlyQec';
import { surfaceCodesQldpcAndFtqcTopic } from './surfaceCodesQldpcAndFtqc';

export const quantumModule04NoiseSurfaceQldpc: Module = {
  id: 'quantum-04-qec',
  number: 6,
  title: 'Quantum Noise, Surface Codes, qLDPC & Fault-Tolerant Quantum Computing',
  subtitle:
    'T₁ energy relaxation and T₂ dephasing decoherence, Density Matrices (Tr(ρ²) < 1) and Kraus channels, Knill–Laflamme exact QEC conditions and discrete error syndrome collapse in 3-qubit and Shor 9-qubit codes, 2D planar Surface Codes with Minimum-Weight Perfect Matching (MWPM) and the Threshold Theorem, plus constant-rate qLDPC codes and Magic-State Distillation.',
  prerequisites:
    'Chapters 2–5 (quantum-01-qubits, quantum-02-entanglement, quantum-03-qft-shor, quantum-07-ftqc-qsvt): Bloch sphere state vectors, Clifford + T gates, phase kickback / QPE circuits, and fault-tolerant QSVT T-gate counts.',
  status: 'ready',
  topics: [decoherenceAndEarlyQecTopic, surfaceCodesQldpcAndFtqcTopic],
};
