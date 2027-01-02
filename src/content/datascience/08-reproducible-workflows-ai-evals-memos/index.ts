import type { Module } from '@/types/content';
import { reproducibleWorkflowsAndAiEvalsTopic } from './reproducibleWorkflowsAndAiEvals';
import { uncertaintyCommsMemosAndLabTopic } from './uncertaintyCommsMemosAndLab';

export const dsModule08ReproducibleAiEvalsMemos: Module = {
  id: '08-reproducible-workflows-ai-evals-memos',
  number: 8,
  title: 'Reproducible Workflows, AI Evals & Decision Memos',
  subtitle:
    'Reproducible Analytical Pipelines (parameterized Quarto, immutable snapshots, lockfiles, data contracts, seeded splits), statistical analysis of LLM/AI eval harnesses (Cohen’s κ, Krippendorff’s α, Rogan–Gladen judge calibration, unbiased pass@k bounds, clustered prompt SEs), communicating uncertainty honestly (Quantile Dotplots, CI vs. Prediction vs. Credible intervals), Staff/Principal Decision Memos & Blameless Analytics Postmortems, and AiEvalKappaCiLab.',
  prerequisites:
    'Chapters 2, 4 & 6 (Data Contracts, Hypothesis Testing, Bootstrap, Experimentation & Guardrail Design).',
  status: 'ready',
  topics: [reproducibleWorkflowsAndAiEvalsTopic, uncertaintyCommsMemosAndLabTopic],
};
