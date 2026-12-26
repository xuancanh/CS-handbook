import type { Module } from '@/types/content';
import { blackBoxPartitioningAndBvaTopic } from './blackBoxPartitioningAndBva';
import { unitTestAnatomyAndTestabilityTopic } from './unitTestAnatomyAndTestability';

export const testingModule04FoundationsBva: Module = {
  id: 'testing-04-foundations-bva',
  number: 1,
  title: 'Testing Foundations: Equivalence Partitioning, BVA & Clean Unit Anatomy',
  subtitle:
    'Verification vs. Validation, Reachability–Infection–Propagation (RIP), Equivalence Partitioning (EP), Pairwise Combinatorial Testing, Boundary Value Analysis (BVA), Decision Tables, Finite State Machines (FSMs), Arrange–Act–Assert (AAA) public contracts, Functional Core architecture, and BvaEquivalenceUnitLab.',
  prerequisites:
    'Basic programming (functions, conditionals, loops, integers/strings). Zero prior Software Testing theory assumed.',
  status: 'ready',
  topics: [blackBoxPartitioningAndBvaTopic, unitTestAnatomyAndTestabilityTopic],
};
