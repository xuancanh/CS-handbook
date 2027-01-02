import type { Module } from '@/types/content';
import { mixedInitiativeTrustTopic } from './mixedInitiativeTrust';
import { streamingGenUiHitlTopic } from './streamingGenUiHitl';

export const hciModule08HumanAiTrust: Module = {
  id: '08-human-ai-interaction-trust-streaming-hitl',
  number: 8,
  title: 'Human–AI Interaction, Trust Calibration, Streaming & HITL',
  subtitle:
    'Horvitz mixed-initiative principles & expected-utility thresholds, Automation Bias vs. Algorithm Aversion, ECE calibration & verbatim citations, TTFT/streaming UX invariants, schema-validated Generative UI, and risk-tiered HITL approvals for autonomous agents.',
  prerequisites:
    'Self-contained. Connects directly with perceptual latency (Chapter 5), controlled experiments (Chapter 6), and design tokens (Chapter 7).',
  status: 'ready',
  topics: [mixedInitiativeTrustTopic, streamingGenUiHitlTopic],
};
