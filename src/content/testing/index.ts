import type { Subject } from '@/types/content';
import { testingModule01PyramidsMutation } from './01-test-pyramids-mutation-testing';
import { testingModule02PropertyFuzzing } from './02-property-testing-coverage-fuzzing';
import { testingModule03DstChaos } from './03-deterministic-simulation-chaos';

export const softwareTestingSubject: Subject = {
  id: 'software-testing',
  title: 'Software Testing',
  shortTitle: 'Testing',
  description:
    'Hermetic Test Pyramids/Diamonds, Mocking Traps & Mutation Testing, Property-Based Testing (QuickCheck/Hypothesis Shrinking) & Coverage-Guided Fuzzing (AFL++/libFuzzer/Sanitizers), and Deterministic Simulation Testing (FoundationDB Flow/TigerBeetle VOPR), Snapshot Hygiene & Chaos Engineering.',
  status: 'active',
  modules: [
    testingModule01PyramidsMutation,
    testingModule02PropertyFuzzing,
    testingModule03DstChaos,
  ],
};
