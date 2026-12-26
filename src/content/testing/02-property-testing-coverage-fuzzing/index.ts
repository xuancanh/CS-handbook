import type { Module } from '@/types/content';
import { propertyTestingAndShrinkingTopic } from './propertyTestingAndShrinking';
import { coverageGuidedFuzzingAndSanitizersTopic } from './coverageGuidedFuzzingAndSanitizers';

export const testingModule02PropertyFuzzing: Module = {
  id: 'testing-02-pbt-fuzzing',
  number: 4,
  title: 'Property-Based Testing, Coverage-Guided Fuzzing & Sanitizers',
  subtitle:
    'Replace hand-picked examples with algebraic invariants (round-trip, idempotence, model-oracle, metamorphic), shrink failures via QuickCheck and Hypothesis choice sequences, instrument edges with AFL++ / libFuzzer bitmaps (__sanitizer_cov_trace_pc_guard), pair CmpLog and structure-aware mutators with ASan/UBSan + OSS-Fuzz, and explore FuzzerCoverageShrinkLab.',
  prerequisites:
    'testing-04-foundations-bva (EP, BVA & AAA Unit Anatomy) and testing-01-pyramids (Hermetic Testing, Test Pyramid vs. Testing Trophy, Test Doubles, Structural Coverage & Mutation Testing) — plus basic C/Python functions and branch intuition.',
  status: 'ready',
  topics: [propertyTestingAndShrinkingTopic, coverageGuidedFuzzingAndSanitizersTopic],
};
