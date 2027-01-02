import type { Module } from '@/types/content';
import { fairnessMetricsImpossibilityTopic } from './fairnessMetricsImpossibility';
import { mitigationsCausalFeedbackLlmGovTopic } from './mitigationsCausalFeedbackLlmGov';

export const ethicsModule07FairnessImpossibility: Module = {
  id: '07-algorithmic-fairness-impossibility-causal',
  number: 7,
  title: 'Algorithmic Fairness, Impossibility Theorems & Causal Audits',
  subtitle:
    'Disparate impact vs. treatment and proxy attributes, Demographic Parity, Equalized Odds, and Calibration, Chouldechova and Kleinberg–Mullainathan–Raghavan Impossibility Theorems with worked 2x2 confusion matrix proof, pre/in/post-processing and Pearl counterfactual fairness, feedback loops and subgroup gerrymandering, and 2024–2026 LLM bias with Fairlearn governance gates.',
  prerequisites:
    'Chapter 1 (Socio-Technical Risk) plus basic conditional probability and confusion matrices.',
  status: 'ready',
  topics: [fairnessMetricsImpossibilityTopic, mitigationsCausalFeedbackLlmGovTopic],
};
