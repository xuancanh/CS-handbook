import type { Module } from '@/types/content';
import { qftAndPhaseEstimationTopic } from './qftAndPhaseEstimation';
import { shorsAlgorithmAndCryptanalysisTopic } from './shorsAlgorithmAndCryptanalysis';

export const quantumModule03QftShorPeriod: Module = {
  id: 'quantum-03-qft-shor',
  number: 4,
  title: 'Quantum Fourier Transform, Phase Estimation & Shor’s Algorithm',
  subtitle:
    'Synthesize the Quantum Fourier Transform (QFT) in O(n²) Hadamard and controlled-R_k gates, read unitary eigenvalues with Quantum Phase Estimation (QPE) via inverse QFT, and break RSA and Elliptic Curve Discrete Logarithms (ECDLP) using Shor’s modular order finding a^r ≡ 1 (mod N) and Continued Fractions.',
  prerequisites:
    'Chapter 2 (quantum-01-qubits) and Chapter 3 (quantum-02-entanglement): single-qubit Dirac state vectors, tensor products, phase kickback, and reversible unitary oracles.',
  status: 'ready',
  topics: [qftAndPhaseEstimationTopic, shorsAlgorithmAndCryptanalysisTopic],
};
