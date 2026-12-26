import type { Module } from '@/types/content';
import { qubitsAndBlochSphereTopic } from './qubitsAndBlochSphere';
import { unitaryGatesAndCliffordTTopic } from './unitaryGatesAndCliffordT';

export const quantumModule01QubitsBloch: Module = {
  id: 'quantum-01-qubits',
  number: 2,
  title: 'Qubits, Dirac Notation, the Bloch Sphere & Clifford + T Universality',
  subtitle:
    'Complex Dirac ket/bra state vectors (|ψ⟩ = α|0⟩ + β|1⟩, |α|² + |β|² = 1), Born rule measurement collapse, global vs. relative phase on the Bloch Sphere, unitary evolution (Pauli X/Y/Z, Hadamard H, Phase S, T), and Clifford + T universality vs. Gottesman–Knill classical simulability.',
  prerequisites:
    'Chapter 1 (quantum-05-complex-tensors): Complex amplitudes z = r·e^(iθ), Born |z|², Dirac inner products ⟨ψ|φ⟩, Unitary conservation (U†U = I), Hermitian observables, and Kronecker tensor products.',
  status: 'ready',
  topics: [qubitsAndBlochSphereTopic, unitaryGatesAndCliffordTTopic],
};
