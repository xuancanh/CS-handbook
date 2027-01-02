import type { Module } from '@/types/content';
import { rootFindingMethodsTopic } from './rootFindingMethods';
import { interpolationSplinesRemezTopic } from './interpolationSplinesRemez';

export const numModule04RootsSplines: Module = {
  id: '04-root-finding-interpolation-splines',
  number: 4,
  title: 'Root Finding, Chebyshev Interpolation, Splines & Remez libm',
  subtitle:
    'Bisection & Regula Falsi, Newton–Raphson quadratic convergence & multiple-root breakdown, Secant & Brent’s hybrid (brentq), multivariate Newton–Krylov, Chebyshev nodes defeating Runge’s phenomenon, cubic splines & B-splines, and minimax Remez polynomials.',
  prerequisites:
    'Chapters 1–2 (single-variable Taylor expansion, unit roundoff, and catastrophic cancellation).',
  status: 'ready',
  topics: [rootFindingMethodsTopic, interpolationSplinesRemezTopic],
};
