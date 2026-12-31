import type { Module } from '@/types/content';
import { varianceReductionAndMirrorDescentTopic } from './varianceReductionAndMirrorDescent';
import { nonConvexSaddlesAndLlmOptimizersTopic } from './nonConvexSaddlesAndLlmOptimizers';

export const optimModule05SvrgMirrorNonconvex: Module = {
  id: 'optim-05-svrg-nonconvex',
  number: 8,
  title: 'Stochastic Variance Reduction, Mirror Descent & Non-Convex LLM Frontier',
  subtitle:
    'Mini-batch SGD variance floor vs. Stochastic Variance Reduced Gradient (SVRG) & SAGA linear convergence, Bregman divergences & Kullback–Leibler (KL) Mirror Descent (Hedge & RLHF), ε-FOSP vs. (ε, γ)-SOSP & Perturbed SGD strict-saddle escape, 2024–2026 LLM optimizers (WSD, gradient clipping, AdamW vs. Lion vs. Muon) & ZeRO-1 memory sizing, plus SvrgMirrorAndNonConvexLab.',
  prerequisites:
    'Chapters 1, 4, 6 & 7 (optim-04-gradients-linesearch [Multivariable Gradients, Hessians & Line Search], optim-03-kkt-sgd [Lagrangian Duality, KKT Optimality & First-Order Methods], optim-07-operator-splitting [Operator Splitting, Proximal Gradient & Frank–Wolfe], and optim-08-trust-region-sqp [Trust-Region Newton & SQP]).',
  status: 'ready',
  topics: [
    varianceReductionAndMirrorDescentTopic,
    nonConvexSaddlesAndLlmOptimizersTopic,
  ],
};
