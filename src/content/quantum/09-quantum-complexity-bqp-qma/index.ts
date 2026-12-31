import type { Module } from '@/types/content';
import { oracleSeparationsAndComplexityClassesTopic } from './oracleSeparationsAndComplexityClasses';
import { lowerBoundsBqpVsPhAndAdvantageTopic } from './lowerBoundsBqpVsPhAndAdvantage';

export const quantumModule09QuantumComplexity: Module = {
  id: 'quantum-09-complexity',
  number: 10,
  title: 'Quantum Complexity Theory & Query Lower Bounds',
  subtitle:
    'Oracle separations (Deutsch–Jozsa, Bernstein–Vazirani, and Simon’s exponential birthday gap), formal BQP, Adleman–DeMarrais–Huang path-integral bound (BQP ⊆ PP), QMA & Kitaev’s k-Local Hamiltonian completeness, QIP = PSPACE, Beals et al. Polynomial Method Ω(√N) lower bound & Ambainis Adversary Method, NP vs. BQP and Raz–Tal (2019) Forrelation (BQP ⊄ PH), 2024–2026 RCS/XEB spoofing cliffs & Peaked Quantum Circuits, plus Staff speedup triage.',
  prerequisites:
    'Chapters 3–5 & 9 (quantum-02-entanglement, quantum-03-qft-shor, quantum-07-ftqc-qsvt, quantum-06-nisq-hardware): Grover amplitude amplification, QFT/Shor period finding, QSVT, and NISQ/FTQC circuit models.',
  status: 'ready',
  topics: [oracleSeparationsAndComplexityClassesTopic, lowerBoundsBqpVsPhAndAdvantageTopic],
};
