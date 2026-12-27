import type { Module } from '@/types/content';
import { quantumInfoEntropyAndNonlocalityTopic } from './quantumInfoEntropyAndNonlocality';
import { qkdProtocolsRepeatersAndSecurityTopic } from './qkdProtocolsRepeatersAndSecurity';

export const quantumModule08QuantumInfoQkd: Module = {
  id: 'quantum-08-qinfo-qkd',
  number: 7,
  title: 'Quantum Information Theory, Nonlocality & Quantum Key Distribution',
  subtitle:
    'Projective vs. POVM measurements, classical mixtures vs. bipartite entangled states, Schmidt Decomposition and Purification, Von Neumann Entropy, CHSH Bell Inequality & Tsirelson Bound 2√2, Holevo’s Information Bound, BB84 & E91 QKD, fiber attenuation & quantum repeaters, PNS/detector-blinding side-channels, 2024–2026 DI-QKD, and QBER finite-key sizing.',
  prerequisites:
    'Chapters 2, 3 & 6 (quantum-01-qubits, quantum-02-entanglement, quantum-04-qec): Bloch sphere, Bell entanglement, Density Matrices ρ, and open-system quantum noise.',
  status: 'ready',
  topics: [quantumInfoEntropyAndNonlocalityTopic, qkdProtocolsRepeatersAndSecurityTopic],
};
