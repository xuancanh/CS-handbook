import type { Module } from '@/types/content';
import { conicGeometryAndSdpRelaxationsTopic } from './conicGeometryAndSdpRelaxations';
import { conicSolversDcpAndScalingTopic } from './conicSolversDcpAndScaling';

export const optimModule06ConicQpSocpSdpDcp: Module = {
  id: 'optim-06-conic-sdp-dcp',
  number: 5,
  title: 'Conic Optimization: QP, SOCP, Semidefinite Programming (SDP) & DCP',
  subtitle:
    'Conic normal form (Ax = b, x ∈ K) unifying LP, QP, SOCP & SDP, self-dual cones & Conic Slater duality, robust LP & Markowitz portfolio SOCPs, spectrahedra vs. polytopes, Goemans–Williamson 0.878 MAX-CUT & nuclear-norm matrix completion, HSD infeasibility certificates, Nesterov–Todd IPM paths, DCP compilation (CVXPY), O(n⁶) dense SDP cliffs vs. chordal decomposition (Clarabel/COSMO), Lyapunov LMIs & LipSDP, plus ConicDcpSdpLab.',
  prerequisites:
    'Chapters 2–4 (optim-01-convexity [Convex Cones, Subgradients & Projection], optim-02-lp-ilp [LP & Interior-Point Barriers], and optim-03-kkt-sgd [Lagrangian Duality & KKT Conditions]).',
  status: 'ready',
  topics: [conicGeometryAndSdpRelaxationsTopic, conicSolversDcpAndScalingTopic],
};
