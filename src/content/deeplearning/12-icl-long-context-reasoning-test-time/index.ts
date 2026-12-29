import type { Module } from '@/types/content';
import { iclInductionLongContextTopic } from './iclInductionLongContext';
import { reasoningTestTimeComputeTopic } from './reasoningTestTimeCompute';

export const dlModule12IclLongContextReasoning: Module = {
  id: 'dl-12-icl-long-context-reasoning',
  number: 12,
  title: 'In-Context Learning, Long-Context Extrapolation (YaRN), Reasoning & Test-Time Compute',
  subtitle:
    'Induction-head circuits, in-context learning as Bayesian posterior inference and meta-gradient descent, RoPE wavelength physics (PI, NTK-aware, YaRN temperature), StreamingLLM attention sinks, Lost-in-the-Middle & context rot (RULER, BABILong, NoLiMa), breaking TC⁰ via serial Chain-of-Thought scratchpads, ORM vs. PRM, Best-of-N/MCTS & 2024–2026 Test-Time Compute Scaling Laws (o1, DeepSeek-R1, s1), and LongContextTestTimeLab.',
  prerequisites: 'Chapters 6 & 11 (RoPE Positional Geometry & Pre-Trained LLM Scaling).',
  status: 'ready',
  topics: [iclInductionLongContextTopic, reasoningTestTimeComputeTopic],
};
