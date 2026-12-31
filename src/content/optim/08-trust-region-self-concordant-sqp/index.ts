import type { Module } from '@/types/content';
import { trustRegionAndSelfConcordantNewtonTopic } from './trustRegionAndSelfConcordantNewton';
import { nonlinearLeastSquaresSqpAndSotaTopic } from './nonlinearLeastSquaresSqpAndSota';

export const optimModule08TrustRegionSqp: Module = {
  id: 'optim-08-trust-region-sqp',
  number: 7,
  title: 'Trust-Region Methods, Self-Concordant Newton, Nonlinear Least Squares & SQP',
  subtitle:
    'Indefinite Hessian line-search failure vs. trust-region balls ‖p‖ ≤ Δ_k, Nesterov–Nemirovski Self-Concordant Newton affine invariance, exact TRS optimality & hard-case eigenvalues, Cauchy Point, Powell Dogleg & Steihaug–CG negative-curvature escape, Gauss–Newton vs. Levenberg–Marquardt (JᵀJ + λI), L-BFGS two-loop memory budgets & Powell damping, Sequential Quadratic Programming (SQP) merit/filter convergence, 2024–2026 GPU solvers (Theseus, Ceres, acados), plus TrustRegionSqpLab.',
  prerequisites:
    'Chapters 1, 4 & 6 (optim-04-gradients-linesearch [Multivariable Gradients, Hessians & Line Search], optim-03-kkt-sgd [Lagrangian Duality, KKT Conditions & L-BFGS], and optim-07-operator-splitting [Operator Splitting & ADMM]).',
  status: 'ready',
  topics: [
    trustRegionAndSelfConcordantNewtonTopic,
    nonlinearLeastSquaresSqpAndSotaTopic,
  ],
};
