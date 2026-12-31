import type { Subject } from '@/types/content';
import { optimModule04GradientsLineSearch } from './04-multivariable-gradients-line-search';
import { optimModule01ConvexityProjection } from './01-convexity-subgradients-projection';
import { optimModule02LinearIntegerProg } from './02-linear-integer-programming';
import { optimModule03DualityKktFirstOrder } from './03-duality-kkt-first-order-methods';
import { optimModule06ConicQpSocpSdpDcp } from './06-conic-qp-socp-sdp-dcp';
import { optimModule07OperatorSplittingAdmmFistaFw } from './07-operator-splitting-admm-fista-fw';
import { optimModule08TrustRegionSqp } from './08-trust-region-self-concordant-sqp';
import { optimModule05SvrgMirrorNonconvex } from './05-stochastic-svrg-mirror-nonconvex';
import { optimModule09ZerothOrderBayesian } from './09-zeroth-order-cmaes-bayesian-opt';

export const optimizationSubject: Subject = {
  id: 'optimization',
  title: 'Optimization',
  shortTitle: 'Optimization',
  description:
    'Complete 9-chapter Optimization course: Multivariable Gradients, Hessians, Saddles, Armijo Line Search & L-BFGS Basics, Convex Sets/Functions, Subgradients & Proximal Projection, LP (Simplex/IPM) & Mixed-Integer Cluster Scheduling, Lagrangian Duality, KKT Optimality & First-Order Convergence, Conic Optimization (QP, SOCP, SDP, DCP, HSD/NT IPMs, Chordal Sparsity, Clarabel/COSMO & Control/LipSDP), Operator Splitting (Monotone Resolvents, ISTA/FISTA Restarts, Frank–Wolfe, ADMM, PDHG/Ruíz, PDLP/cuOpt & OSQP MPC), Trust-Region Methods, Self-Concordant Newton, Nonlinear Least Squares (GN/LM), L-BFGS & SQP (Theseus/Ceres/acados), Stochastic SVRG, Mirror Descent, Strict-Saddle Escape & Foundation-Model Optimizers (AdamW/Lion/Muon), and Zeroth-Order, CMA-ES & Bayesian Optimization (GP-UCB/EI, ASHA/BOHB, TuRBO & MeZO).',
  status: 'active',
  modules: [
    { ...optimModule04GradientsLineSearch, number: 1 },
    { ...optimModule01ConvexityProjection, number: 2 },
    { ...optimModule02LinearIntegerProg, number: 3 },
    { ...optimModule03DualityKktFirstOrder, number: 4 },
    { ...optimModule06ConicQpSocpSdpDcp, number: 5 },
    { ...optimModule07OperatorSplittingAdmmFistaFw, number: 6 },
    { ...optimModule08TrustRegionSqp, number: 7 },
    { ...optimModule05SvrgMirrorNonconvex, number: 8 },
    { ...optimModule09ZerothOrderBayesian, number: 9 },
  ],
};
