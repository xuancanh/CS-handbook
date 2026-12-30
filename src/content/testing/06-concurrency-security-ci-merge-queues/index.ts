import type { Module } from '@/types/content';
import { concurrencySanitizersAndSecurityRegressionTopic } from './concurrencySanitizersAndSecurityRegression';
import { ciMergeQueuesAndProgressiveRolloutsTopic } from './ciMergeQueuesAndProgressiveRollouts';

export const testingModule06ConcSecCiQueues: Module = {
  id: 'testing-06-conc-sec-ci',
  number: 7,
  title: 'Concurrency Testing, Security Regression & High-Velocity CI Merge Queues',
  subtitle:
    'Catch hidden data races via ThreadSanitizer (TSan) vector clocks, ASan/UBSan/MSan, and Loom/Shuttle Dynamic Partial Order Reduction (DPOR); enforce CVE/IDOR/SSRF security regression matrices with SAST/DAST/SBOM gates; and scale main-branch greenness using Speculative Merge Queues, Bazel Test Impact Analysis (TIA), Progressive Rollouts, and CiMergeQueueAndSanitizerLab.',
  prerequisites:
    'testing-02-pbt-fuzzing (Property-Based Testing, Coverage-Guided Fuzzing & Sanitizers), testing-07-symbolic-model-llm (Symbolic/Concolic Execution, Model-Based Testing & Flake Quarantine), and testing-03-dst-chaos (Deterministic Simulation Testing, Golden Snapshots & Chaos Engineering).',
  status: 'ready',
  topics: [
    concurrencySanitizersAndSecurityRegressionTopic,
    ciMergeQueuesAndProgressiveRolloutsTopic,
  ],
};
