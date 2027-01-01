import type { Module } from '@/types/content';
import { agentsAndEnvironmentsTopic } from './agentsAndEnvironments';
import { stateSpacesAndTreesTopic } from './stateSpacesAndTrees';
import { uninformedSearchAlgorithmsTopic } from './uninformedSearchAlgorithms';

export const aiModule01AgentsSearch: Module = {
  id: '01-rational-agents-uninformed-search',
  number: 1,
  title: 'Rational Agents & Uninformed Search',
  subtitle:
    'Rationality vs. omniscience, PEAS task environments, state spaces vs. search trees, cycle-detection graph search traps, and BFS/UCS/DFS/DLS/IDS/Bidirectional completeness & optimality.',
  prerequisites:
    'None — Chapter 1 is completely self-contained (basic discrete graphs, queues/stacks/heaps, and big-O notation).',
  status: 'ready',
  topics: [
    agentsAndEnvironmentsTopic,
    stateSpacesAndTreesTopic,
    uninformedSearchAlgorithmsTopic,
  ],
};
