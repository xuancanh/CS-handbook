import type { Module } from '@/types/content';
import { cspFormulationAndBacktrackingTopic } from './cspFormulationAndBacktracking';
import { inferenceAndArcConsistencyTopic } from './inferenceAndArcConsistency';
import { structureBackjumpingAndLocalCspTopic } from './structureBackjumpingAndLocalCsp';

export const aiModule04CspAc3: Module = {
  id: '04-constraint-satisfaction-ac3',
  number: 4,
  title: 'Constraint Satisfaction & AC-3 Propagation',
  subtitle:
    'Constraint graphs and global AllDifferent constraints, Backtracking with MRV/Degree/LCV heuristics, Forward Checking and AC-3 O(ed³) propagation, Conflict-Directed Backjumping, Cutset/Treewidth bounds, and O(1) Min-Conflicts.',
  prerequisites:
    'Chapters 1 & 3 (DFS Backtracking, Local Search, and Graph Connectivity).',
  status: 'ready',
  topics: [
    cspFormulationAndBacktrackingTopic,
    inferenceAndArcConsistencyTopic,
    structureBackjumpingAndLocalCspTopic,
  ],
};
