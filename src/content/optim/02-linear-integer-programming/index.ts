import type { Module } from '@/types/content';
import { linearProgrammingAndSolversTopic } from './linearProgrammingAndSolvers';
import { integerProgrammingAndSchedulingTopic } from './integerProgrammingAndScheduling';

export const optimModule02LinearIntegerProg: Module = {
  id: 'optim-02-lp-ilp',
  number: 3,
  title: 'Linear & Integer Programming',
  subtitle:
    'Standard-form Linear Programming (LP), polytope extreme points & Basic Feasible Solutions (BFS), Revised Simplex pivoting vs. polynomial Interior-Point Methods (IPM), Totally Unimodular Matrices (TUM) for exact network flow integrality, Branch-and-Bound with Dual Simplex warm-starts, Chvátal–Gomory cutting planes in cluster scheduling, and LpSimplexBranchLab.',
  prerequisites:
    'Chapter 2 (optim-01-convexity): Affine & convex sets, halfspaces, separating hyperplanes, and Euclidean projection (building on Chapter 1 [optim-04-gradients-linesearch]). Assumes linear algebra (matrix rank, determinants, Cramer’s rule, and basis inverses).',
  status: 'ready',
  topics: [linearProgrammingAndSolversTopic, integerProgrammingAndSchedulingTopic],
};
