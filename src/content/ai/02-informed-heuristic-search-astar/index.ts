import type { Module } from '@/types/content';
import { greedyAndAstarFoundationsTopic } from './greedyAndAstarFoundations';
import { memoryBoundedAndHeuristicsTopic } from './memoryBoundedAndHeuristics';
import { anytimeAndProductionRoutingTopic } from './anytimeAndProductionRouting';

export const aiModule02InformedAstar: Module = {
  id: '02-informed-heuristic-search-astar',
  number: 2,
  title: 'Informed Heuristic Search & A*',
  subtitle:
    'Greedy Best-First vs. A* (f = g + h), exact proofs of admissibility and consistency, IDA* and SMA* memory bounds, Pattern Databases and ALT Landmarks, and Anytime Weighted A* routing SLAs.',
  prerequisites:
    'Chapter 1 (State Spaces, Frontier Queues, Uniform-Cost Search, and Iterative Deepening).',
  status: 'ready',
  topics: [
    greedyAndAstarFoundationsTopic,
    memoryBoundedAndHeuristicsTopic,
    anytimeAndProductionRoutingTopic,
  ],
};
