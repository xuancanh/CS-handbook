import type { Module } from '@/types/content';
import { dataflowAndSsaConstructionTopic } from './dataflowAndSsaConstruction';
import { ssaMiddleEndOptimizationsTopic } from './ssaMiddleEndOptimizations';

export const compModule02SsaOpt: Module = {
  id: 'comp-02-ssa-opt',
  number: 4,
  title: 'SSA IR, Dominance Frontiers & Dataflow Optimizations',
  subtitle:
    'Monotone dataflow semilattices (GEN/KILL, Reaching Definitions, Liveness, Available Expressions) and Reverse Postorder (RPO) worklists; Static Single Assignment (SSA) vs. Sea of Nodes; Cooper–Harvey–Kennedy Dominator Trees, Dominance Frontiers, minimal φ-placement & MLIR/Cranelift block arguments; and Middle-End passes (SROA, SCCP, GVN, LICM, TBAA, MemorySSA, Loop & SLP vectorization).',
  prerequisites:
    'comp-01-frontend (Chapter 2: Lexing, Parsing, Typed IR & Basic-Block CFGs), comp-07-semantic-types-abi (Chapter 3: Semantic Analysis, Type Systems & ABI Data Layout), and basic directed-graph / set intuition (reviewed inline).',
  status: 'ready',
  topics: [dataflowAndSsaConstructionTopic, ssaMiddleEndOptimizationsTopic],
};
