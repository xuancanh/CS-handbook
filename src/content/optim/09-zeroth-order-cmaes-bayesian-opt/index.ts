import type { Module } from '@/types/content';
import { zerothOrderAndEvolutionaryCmaesTopic } from './zerothOrderAndEvolutionaryCmaes';
import { bayesianOptMultiFidelityAndSotaTopic } from './bayesianOptMultiFidelityAndSota';

export const optimModule09ZerothOrderBayesian: Module = {
  id: 'optim-09-zeroth-order-bo',
  number: 9,
  title: 'Zeroth-Order, Evolutionary (CMA-ES) & Bayesian Optimization',
  subtitle:
    'Black-box tuning without gradients, 2-point Zeroth-Order SGD O(d/ε²) dimension penalty & smoothing-radius cliffs, Nelder–Mead degeneracy vs. CMA-ES Rank-μ covariance & evolution paths (p_c, p_σ), Gaussian Process (RBF/Matérn 5/2) posterior uncertainty, EI/LogEI, Thompson Sampling & GP-UCB regret bounds, ASHA/Hyperband/BOHB multi-fidelity tuning, O(N³) & d > 20 GP walls, 2024–2026 TuRBO/BoTorch/Optuna & MeZO forward-only LLM fine-tuning, plus BayesianCmaesOptLab.',
  prerequisites:
    'Chapters 1, 4 & 8 (optim-04-gradients-linesearch [Multivariable Gradients], optim-03-kkt-sgd [First-Order Convergence], and optim-05-svrg-nonconvex [Stochastic & Non-Convex Optimization]).',
  status: 'ready',
  topics: [
    zerothOrderAndEvolutionaryCmaesTopic,
    bayesianOptMultiFidelityAndSotaTopic,
  ],
};
