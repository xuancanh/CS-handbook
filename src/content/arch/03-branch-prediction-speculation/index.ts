import type { Module } from '@/types/content';
import { branchPenaltyAndBranchlessTopic } from './branchPenaltyAndBranchless';
import { dynamicPredictorsTageTopic } from './dynamicPredictorsTage';
import { speculativeSecurityTopic } from './speculativeSecurity';

export const archModule03BranchPrediction: Module = {
  id: '03-branch-prediction-speculation',
  number: 4,
  title: 'Branch Prediction and Speculative Execution',
  subtitle:
    '15–20 cycle pipeline flushes & branchless CMOV trade-offs, interactive 1-bit / 2-bit / Gshare simulator, BTB/RAS & TAGE/Perceptron predictors, and Spectre / Meltdown / Retbleed mitigations.',
  prerequisites: 'Chapters 1–3 (ISA Fundamentals, Arithmetic Hardware, 5-Stage Pipelining, Control Hazards & CPI).',
  status: 'ready',
  topics: [
    branchPenaltyAndBranchlessTopic,
    dynamicPredictorsTageTopic,
    speculativeSecurityTopic,
  ],
};
