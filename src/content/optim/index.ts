import type { Subject } from '@/types/content';
import { optimModule01ConvexityProjection } from './01-convexity-subgradients-projection';
import { optimModule02LinearIntegerProg } from './02-linear-integer-programming';
import { optimModule03DualityKktFirstOrder } from './03-duality-kkt-first-order-methods';

export const optimizationSubject: Subject = {
  id: 'optimization',
  title: 'Optimization',
  shortTitle: 'Optimization',
  description:
    'Convex Sets, Functions, Subgradients & Euclidean Projection, Linear Programming (Simplex & Interior Point) & Mixed-Integer Branch-and-Bound for Cluster Scheduling, and Lagrangian Duality, KKT Optimality & First-Order Convergence (GD/Nesterov/AdamW/Muon).',
  status: 'active',
  modules: [
    optimModule01ConvexityProjection,
    optimModule02LinearIntegerProg,
    optimModule03DualityKktFirstOrder,
  ],
};
