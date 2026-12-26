import type { Module } from '@/types/content';
import { complexAmplitudesAndUnitariesTopic } from './complexAmplitudesAndUnitaries';
import { tensorProductsAndStateSpaceTopic } from './tensorProductsAndStateSpace';

export const quantumModule05ComplexTensors: Module = {
  id: 'quantum-05-complex-tensors',
  number: 1,
  title: 'Mathematical Warmup: Complex Linear Algebra & Tensor Products',
  subtitle:
    'Complex amplitudes z = a + bi = r·e^(iθ), Born probability |z|², Dirac inner products ⟨ψ|φ⟩, Unitary conservation (U†U = I), Hermitian observables, Kronecker tensor products (⊗), Landauer reversibility, and the 2ⁿ state-vector memory wall vs. Matrix Product States (MPS).',
  prerequisites:
    'None (mathematical warmup chapter); high-school algebra, basic 2D vectors, and matrix multiplication.',
  status: 'ready',
  topics: [complexAmplitudesAndUnitariesTopic, tensorProductsAndStateSpaceTopic],
};
