import type { Module } from '@/types/content';
import { codeReviewErgonomicsAndAiTopic } from './codeReviewErgonomicsAndAi';
import { trunkBasedDevAndAbstractionTopic } from './trunkBasedDevAndAbstraction';
import { featureFlagsAndLifecycleTopic } from './featureFlagsAndLifecycle';

export const sweModule05ReviewTrunkFlags: Module = {
  id: '05-code-review-trunk-feature-flags',
  number: 5,
  title: 'Code Review, Static Governance, Trunk-Based Dev & Feature Flags',
  subtitle:
    'Empirical 200-LOC review thresholds, Stacked PRs, Staff review priority hierarchies, reviewing AI-generated code traps, automated AST/linter gates, Trunk-Based Development & Merge Queues, Branch-by-Abstraction, and deterministic feature flags with TTL debt retirement.',
  prerequisites:
    'Chapters 1–4 (Specs & Invariants, Modularity, Evolvable APIs, and Flow/WIP Limits).',
  status: 'ready',
  topics: [
    codeReviewErgonomicsAndAiTopic,
    trunkBasedDevAndAbstractionTopic,
    featureFlagsAndLifecycleTopic,
  ],
};
