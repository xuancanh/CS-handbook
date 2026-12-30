import type { Module } from '@/types/content';
import { flakyCiAndDeterministicSimulationTopic } from './flakyCiAndDeterministicSimulation';
import { snapshotsChaosAndGameDaysTopic } from './snapshotsChaosAndGameDays';

export const testingModule03DstChaos: Module = {
  id: 'testing-03-dst-chaos',
  number: 6,
  title: 'Deterministic Simulation Testing, Golden Snapshots & Chaos Engineering',
  subtitle:
    'Eliminate wall-clock CI flakiness, virtualize time/PRNG/network/disk via Deterministic Simulation Testing (FoundationDB Flow & TigerBeetle VOPR) for 100% seed-replayable distributed bugs, canonicalize Golden Snapshots, run steady-state Chaos Engineering Game Days, and explore DeterministicSimTestLab.',
  prerequisites:
    'testing-01-pyramids (Hermetic Testing, Test Pyramid, Doubles & Mutation Testing), testing-02-pbt-fuzzing (Property-Based Testing, Coverage-Guided Fuzzing & Sanitizers), and testing-07-symbolic-model-llm (Symbolic/Concolic Execution, Model-Based Testing & Flaky Quarantine).',
  status: 'ready',
  topics: [flakyCiAndDeterministicSimulationTopic, snapshotsChaosAndGameDaysTopic],
};
