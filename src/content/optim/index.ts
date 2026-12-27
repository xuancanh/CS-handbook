import type { Subject } from '@/types/content';
import { optimModule04GradientsLineSearch } from './04-multivariable-gradients-line-search';
import { optimModule01ConvexityProjection } from './01-convexity-subgradients-projection';
import { optimModule02LinearIntegerProg } from './02-linear-integer-programming';
import { optimModule03DualityKktFirstOrder } from './03-duality-kkt-first-order-methods';
import { optimModule06ConicQpSocpSdpDcp } from './06-conic-qp-socp-sdp-dcp';
import { optimModule07OperatorSplittingAdmmFistaFw } from './07-operator-splitting-admm-fista-fw';
import { optimModule05SvrgMirrorNonconvex } from './05-stochastic-svrg-mirror-nonconvex';

export const optimizationSubject: Subject = {
  id: 'optimization',
  title: 'Optimization',
  shortTitle: 'Optimization',
  description:
    'Complete 7-chapter Optimization course: Multivariable Gradients, Hessians, Saddles, Armijo Line Search & L-BFGS Basics, Convex Sets/Functions, Subgradients & Proximal Projection, LP (Simplex/IPM) & Mixed-Integer Cluster Scheduling, Lagrangian Duality, KKT Optimality & First-Order Convergence, Conic Optimization (QP, SOCP, SDP, DCP, HSD/NT IPMs, Chordal Sparsity, Clarabel/COSMO & Control/LipSDP), Operator Splitting (Monotone Resolvents, ISTA/FISTA Restarts, Frank–Wolfe, ADMM, PDHG/Ruíz, PDLP/cuOpt & OSQP MPC), and Stochastic SVRG, Mirror Descent, Strict-Saddle Escape & Foundation-Model Optimizers (AdamW/Lion/Muon).',
  status: 'active',
  modules: [
    { ...optimModule04GradientsLineSearch, number: 1 },
    { ...optimModule01ConvexityProjection, number: 2 },
    { ...optimModule02LinearIntegerProg, number: 3 },
    { ...optimModule03DualityKktFirstOrder, number: 4 },
    { ...optimModule06ConicQpSocpSdpDcp, number: 5 },
    { ...optimModule07OperatorSplittingAdmmFistaFw, number: 6 },
    { ...optimModule05SvrgMirrorNonconvex, number: 7 },
  ],
};
