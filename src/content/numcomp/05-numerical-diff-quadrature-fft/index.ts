import type { Module } from '@/types/content';
import { diffAndComplexStepTopic } from './diffAndComplexStep';
import { quadratureAndQmcTopic } from './quadratureAndQmc';
import { fftFloatingPointErrorTopic } from './fftFloatingPointError';

export const numModule05QuadFft: Module = {
  id: '05-numerical-diff-quadrature-fft',
  number: 5,
  title: 'Numerical Differentiation, Quadrature & FFT Stability',
  subtitle:
    'Defeating the O(ε^(1/2)) finite-difference step cliff with complex-step differentiation, Newton–Cotes vs. Gauss–Legendre, Clenshaw–Curtis, Tanh–Sinh & Sobol/Halton QMC, and Cooley–Tukey FFT O(ε log N) floating-point error.',
  prerequisites:
    'Chapter 1 (IEEE 754 rounding & cancellation), Chapter 2 (Conditioning & error bounds), and Chapter 4 (Chebyshev nodes & Runge phenomenon).',
  status: 'ready',
  topics: [
    diffAndComplexStepTopic,
    quadratureAndQmcTopic,
    fftFloatingPointErrorTopic,
  ],
};
