import type { Module } from '@/types/content';
import { optimizationAndCostModelsTopic } from './optimizationAndCostModels';
import { productionExplainAndSecurityTopic } from './productionExplainAndSecurity';

export const dbModule08OptimizationProduction: Module = {
  id: '08-query-optimization-production',
  number: 9,
  title: 'Query Optimization, Cost Models & Production Tuning',
  subtitle:
    'How declarative SQL becomes fast physical plans and stays fast at scale: join-ordering combinatorics, heuristic rewrites & subquery decorrelation, Equi-Depth histograms, MCVs, HyperLogLog NDV, the Three Deadly Optimizer Assumptions, interactive Cardinality Misestimate Lab, System R DP vs. Cascades vs. GEQO, PostgreSQL EXPLAIN (ANALYZE, BUFFERS), Adaptive Query Execution, PgBouncer pooling, and defense-in-depth DB security.',
  prerequisites:
    'Chapters 1–8 (SQL windows/CTEs, storage pages, buffer pool, B+Trees, LSM/columnar storage, MVCC/VACUUM, WAL/ARIES, relational algebra, and physical join/sort operators).',
  status: 'ready',
  topics: [optimizationAndCostModelsTopic, productionExplainAndSecurityTopic],
};
