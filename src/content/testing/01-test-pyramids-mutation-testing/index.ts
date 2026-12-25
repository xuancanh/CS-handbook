import type { Module } from '@/types/content';
import { testArchitectureAndDoublesTopic } from './testArchitectureAndDoubles';
import { coverageAndMutationTestingTopic } from './coverageAndMutationTesting';

export const testingModule01PyramidsMutation: Module = {
  id: 'testing-01-pyramids',
  number: 1,
  title: 'Test Architecture, Hermetic Isolation, Test Doubles & Mutation Testing',
  subtitle:
    'Hermetic test isolation, Cohn’s Test Pyramid vs. Dodds’ Testing Trophy, Meszaros’s Test Doubles taxonomy (Fake, Stub, Mock, Spy) & Mock-vs-Reality contract drift, Line/Branch/MC-DC structural coverage, Mutant Schemata & Trivial Compiler Equivalence, and MutationCoverageLab.',
  prerequisites:
    'Basic programming (functions, boolean expressions, conditionals) and elementary unit testing intuition. No prior Software Testing chapters assumed.',
  status: 'ready',
  topics: [testArchitectureAndDoublesTopic, coverageAndMutationTestingTopic],
};
