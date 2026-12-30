import type { Subject } from '@/types/content';
import { testingModule04FoundationsBva } from './04-testing-basics-bva-unit-anatomy';
import { testingModule01PyramidsMutation } from './01-test-pyramids-mutation-testing';
import { testingModule05IntegrationContractsE2e } from './05-integration-contracts-e2e-playwright';
import { testingModule02PropertyFuzzing } from './02-property-testing-coverage-fuzzing';
import { testingModule07SymbolicModelLlm } from './07-symbolic-concolic-model-llm-testing';
import { testingModule03DstChaos } from './03-deterministic-simulation-chaos';
import { testingModule06ConcSecCiQueues } from './06-concurrency-security-ci-merge-queues';

export const softwareTestingSubject: Subject = {
  id: 'software-testing',
  title: 'Software Testing',
  shortTitle: 'Testing',
  description:
    'Complete 7-chapter Quality & Verification Engineering course: Equivalence Partitioning, Boundary Value Analysis & AAA Unit Testability, Test Pyramids/Diamonds & Mutation Testing, Ephemeral Testcontainers, Consumer-Driven Pact Contracts & Resilient Playwright E2E, Property-Based Shrinking & Coverage Fuzzing, Symbolic/Concolic Execution (KLEE/SymCC/Kani), Model-Based/Snapshot/LLM Testing & Flaky Quarantine, Deterministic Simulation Testing & Chaos, and Concurrency TSan/Loom, Security Regression & Speculative CI Merge Queues.',
  status: 'active',
  modules: [
    { ...testingModule04FoundationsBva, number: 1 },
    { ...testingModule01PyramidsMutation, number: 2 },
    { ...testingModule05IntegrationContractsE2e, number: 3 },
    { ...testingModule02PropertyFuzzing, number: 4 },
    { ...testingModule07SymbolicModelLlm, number: 5 },
    { ...testingModule03DstChaos, number: 6 },
    { ...testingModule06ConcSecCiQueues, number: 7 },
  ],
};
