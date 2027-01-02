import type { Module } from '@/types/content';
import { derivativesAndMvtTopic } from './derivativesAndMvt';
import { taylorNewtonDualNumbersTopic } from './taylorNewtonDualNumbers';

export const calcModule02DerivativesTaylor: Module = {
  id: 'calc-02-derivatives-taylor',
  number: 2,
  title: 'Single-Variable Derivatives, Taylor & Dual Numbers',
  subtitle:
    'Secant-to-tangent intuition, product/quotient/chain/inverse/implicit rules, Rolle’s & Mean Value Theorem, concavity, Taylor polynomials with Lagrange & Peano remainders, L’Hôpital traps, 1D Newton–Raphson quadratic convergence, forward-mode dual numbers (a + bε), and TaylorRemainderDualLab.',
  prerequisites:
    'Chapter 1 (calc-01-limits-continuity): Limits, ε–δ intuition, continuity, IVT/EVT, and IEEE 754 floating-point precision.',
  status: 'ready',
  topics: [derivativesAndMvtTopic, taylorNewtonDualNumbersTopic],
};
