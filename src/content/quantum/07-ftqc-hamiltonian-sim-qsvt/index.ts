import type { Module } from '@/types/content';
import { hamiltonianSimulationAndLcuTopic } from './hamiltonianSimulationAndLcu';
import { qsvtQaeHhlAndResourceBudgetTopic } from './qsvtQaeHhlAndResourceBudget';

export const quantumModule07FtqcHamiltonianQsvt: Module = {
  id: 'quantum-07-ftqc-qsvt',
  number: 5,
  title: 'Fault-Tolerant Quantum Algorithms: Hamiltonian Simulation, Amplitude Estimation & QSVT',
  subtitle:
    'Feynman’s quantum simulation vision and quantum walks, Lie–Trotter–Suzuki commutator error bounds, Linear Combination of Unitaries (LCU) and optimal Qubitization query complexity, Block-Encoding, Quantum Signal Processing (QSP) & QSVT grand unification, Quantum Amplitude Estimation (QAE) & HHL/QRAM/Tang caveats, 2024–2026 FeMoco & Li-ion electrolyte resource estimates, and Staff FTQC T-gate budgeting.',
  prerequisites:
    'Chapters 2–4 (quantum-01-qubits, quantum-02-entanglement, quantum-03-qft-shor): Clifford + T gates, Grover amplitude amplification, Quantum Fourier Transform (QFT), and Quantum Phase Estimation (QPE).',
  status: 'ready',
  topics: [hamiltonianSimulationAndLcuTopic, qsvtQaeHhlAndResourceBudgetTopic],
};
