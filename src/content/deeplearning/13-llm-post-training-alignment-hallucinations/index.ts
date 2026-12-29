import type { Module } from '@/types/content';
import { sftRlhfDpoAlignmentTopic } from './sftRlhfDpoAlignment';
import { grpoRlvrHallucinationsTopic } from './grpoRlvrHallucinations';

export const dlModule13PostTrainingAlignment: Module = {
  id: 'dl-13-llm-post-training-alignment',
  number: 13,
  title: 'LLM Post-Training & Alignment Theory: SFT, RLHF/PPO, DPO, GRPO & Hallucinations',
  subtitle:
    'Instruction tuning & the Superficial Alignment Hypothesis (LIMA), Bradley–Terry pairwise preferences, exact closed-form KL-regularized RLHF (PPO) & Goodhart over-optimization scaling laws, exact analytical DPO derivation (plus IPO/SimPO/KTO & Constitutional AI/RLAIF), critic-free GRPO/RLVR & DeepSeek-R1/Dr. GRPO/DAPO length-bias fixes, Kalai–Vempala arbitrary-fact hallucination bounds, sycophancy & abstention calibration, and DpoGrpoAlignmentLab.',
  prerequisites: 'Chapters 11–12 (Pre-trained Base Models, Scaling & Reasoning Traces).',
  status: 'ready',
  topics: [sftRlhfDpoAlignmentTopic, grpoRlvrHallucinationsTopic],
};
