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
    'Self-contained with inline reminders for halfspaces, convex sets, matrix rank, determinants, Cramer’s rule, and bipartite graphs. Builds conceptually on Chapter 2 (convex sets & separating hyperplanes) and Chapter 1 (gradients & line search).',
  status: 'ready',
  topics: [linearProgrammingAndSolversTopic, integerProgrammingAndSchedulingTopic],
};
