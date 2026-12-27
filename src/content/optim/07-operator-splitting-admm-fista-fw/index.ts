import type { Module } from '@/types/content';
import { proximalGradientFistaAndFrankWolfeTopic } from './proximalGradientFistaAndFrankWolfe';
import { admmDpdhgAndProductionSolversTopic } from './admmDpdhgAndProductionSolvers';

export const optimModule07OperatorSplittingAdmmFistaFw: Module = {
  id: 'optim-07-operator-splitting',
  number: 6,
  title: 'Operator Splitting, ADMM, Proximal Gradient (FISTA) & Frank–Wolfe',
  subtitle:
    'Splitting nonsmooth composite f(x)+g(x) beyond full KKT factorizations, maximal monotone operators & resolvents J_{λA}, ISTA vs. Beck–Teboulle FISTA O(1/k²) & adaptive-restart oscillations, Frank–Wolfe (LMO + Away-Step linear convergence + rank-1 matrix completion SVDs), Dual Ascent & ALM, ADMM & Douglas–Rachford splitting, primal/dual residuals (r_k, s_k) & adaptive ρ, 10⁻³ vs. 10⁻⁹ tail cliffs, Chambolle–Pock PDHG + Ruíz preconditioning, 2024–2026 GPU LPs (NVIDIA cuOpt / PDLP) & OSQP (QDLDL caching), distributed consensus & 1 kHz MPC, plus AdmmFistaFrankWolfeLab.',
  prerequisites:
    'Chapters 2, 4 & 5 (optim-01-convexity [Subgradients & Proximal Operators], optim-03-kkt-sgd [Lagrangian Duality, KKT & Momentum], and optim-06-conic-sdp-dcp [Conic Duality & SDP]).',
  status: 'ready',
  topics: [
    proximalGradientFistaAndFrankWolfeTopic,
    admmDpdhgAndProductionSolversTopic,
  ],
};
