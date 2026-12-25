import type { Module } from '@/types/content';
import { entanglementAndTeleportationTopic } from './entanglementAndTeleportation';
import { phaseKickbackAndGroverSearchTopic } from './phaseKickbackAndGroverSearch';

export const quantumModule02EntanglementGrover: Module = {
  id: 'quantum-02-entanglement',
  number: 2,
  title: 'Multi-Qubit Entanglement, Teleportation & Grover Search',
  subtitle:
    'Scale from single qubits to 2ⁿ-dimensional tensor product spaces and Bell States (|Φ⁺⟩), prove the No-Cloning Theorem, execute Quantum Teleportation and Superdense Coding without Faster-Than-Light signaling, harness Phase Kickback in Deutsch–Jozsa, and derive Grover’s O(√N) Amplitude Amplification.',
  prerequisites:
    'Chapter 1 (quantum-01-qubits): Single-qubit Dirac ket/bra state vectors, Born rule measurement, Bloch sphere phase, and unitary Pauli/Hadamard/Phase gates.',
  status: 'ready',
  topics: [entanglementAndTeleportationTopic, phaseKickbackAndGroverSearchTopic],
};
