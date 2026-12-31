import type { Module } from '@/types/content';
import { variationalAlgorithmsAndBarrenPlateausTopic } from './variationalAlgorithmsAndBarrenPlateaus';
import { hardwareModalitiesAndCryocontrolTopic } from './hardwareModalitiesAndCryocontrol';

export const quantumModule06NisqHardware: Module = {
  id: 'quantum-06-nisq-hardware',
  number: 9,
  title: 'NISQ Variational Algorithms & Physical Hardware Modalities',
  subtitle:
    'Hybrid Quantum–Classical Loops (VQE for molecular chemistry & QAOA for Max-Cut routing), exponential Barren Plateaus, O(1/ε²) shot-noise overhead, Quantum Error Mitigation (Zero-Noise Extrapolation & Probabilistic Error Cancellation), physical trade-offs across Superconducting Transmons, Trapped-Ion QCCD, Neutral-Atom Rydberg Arrays & Photonic/Silicon Spin qubits, plus <1 μs FPGA cryocontrol decoding.',
  prerequisites:
    'Chapters 3, 5, 6 & 7 (quantum-02-entanglement, quantum-07-ftqc-qsvt, quantum-10-compilation-zx, quantum-04-qec): Bell entanglement, Grover interference, fault-tolerant Hamiltonian simulation / QSVT, SABRE/ZX compilation, physical T₁/T₂ decoherence, and Surface Code / qLDPC error correction.',
  status: 'ready',
  topics: [variationalAlgorithmsAndBarrenPlateausTopic, hardwareModalitiesAndCryocontrolTopic],
};
