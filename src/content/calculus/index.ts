import type { Subject } from '@/types/content';
import { calcModule01LimitsContinuity } from './01-real-numbers-limits-continuity';
import { calcModule02DerivativesTaylor } from './02-single-variable-derivatives-taylor';
import { calcModule03IntegralsFtc } from './03-integrals-ftc-improper';
import { calcModule04SeriesFourier } from './04-sequences-power-fourier-series';
import { calcModule05MultivariableJacobians } from './05-multivariable-gradients-jacobians-implicit';
import { calcModule06VectorCalculus } from './06-multiple-integrals-vector-calculus';
import { calcModule07OdesStability } from './07-odes-dynamical-systems-stability';
import { calcModule08VariationalAdjointAd } from './08-variational-calculus-adjoint-autodiff';

export const calculusSubject: Subject = {
  id: 'calculus',
  title: 'Calculus',
  shortTitle: 'Calculus',
  description:
    'Complete 8-chapter Calculus course: Real Numbers, Completeness, ε–δ Limits, Continuity, IVT/EVT Bisection & IEEE 754 Step Cliffs; Single-Variable Derivatives, Mean Value Theorem, Taylor Remainders, 1D Newton–Raphson & Forward-Mode Dual Numbers; Riemann/Darboux Integrals, FTC I & II, Quadrature, Improper Tails, Gaussian Polar & Gamma/Stirling Bounds; Sequences, Cauchy Completeness, Power Series, Uniform Convergence, Fourier L² Orthogonality, Parseval & Gibbs Overshoot; Multivariable Gradients, Fréchet Differentiability, Jacobians, Hessians, Implicit/Inverse Function Theorems, Lagrange Multipliers & Neural Implicit SDFs; Multiple Integrals, Fubini/Tonelli, Change of Variables |det J|, Box–Muller, Normalizing Flows, Green, Stokes & Gauss Divergence Theorems; ODEs, Matrix Exponentials, Trace–Determinant Phase Planes, Hartman–Grobman, Lyapunov Stability, Stiff Solvers & Symplectic Verlet; and Calculus of Variations, Euler–Lagrange, KL & Wasserstein-2 Gradient Flows, Wengert Graphs, Forward (JVP) vs. Reverse (VJP) Automatic Differentiation & Continuous Adjoint Sensitivity.',
  status: 'active',
  modules: [
    { ...calcModule01LimitsContinuity, number: 1 },
    { ...calcModule02DerivativesTaylor, number: 2 },
    { ...calcModule03IntegralsFtc, number: 3 },
    { ...calcModule04SeriesFourier, number: 4 },
    { ...calcModule05MultivariableJacobians, number: 5 },
    { ...calcModule06VectorCalculus, number: 6 },
    { ...calcModule07OdesStability, number: 7 },
    { ...calcModule08VariationalAdjointAd, number: 8 },
  ],
};
