import type { Module } from '@/types/content';
import { oecAndMetricDesignTopic } from './problemFramingOec';
import { missingnessMechanismsTopic } from './missingnessMechanisms';
import { selectionAndDenominatorBiasTopic } from './selectionSurvivorshipDenominatorBias';

export const dsModule01ProblemOecQuality: Module = {
  id: '01-problem-framing-oec-data-quality',
  number: 1,
  title: 'Problem Framing, OEC & Data Quality',
  subtitle:
    'Translating executive ambiguity into an Overall Evaluation Criterion (OEC), guardrail vs. proxy metrics, Goodhart pathologies, MCAR/MAR/MNAR missingness, and survivorship/denominator bias.',
  prerequisites:
    'None — self-contained starting chapter; basic comfort with averages, percentages, and SQL joins is helpful.',
  status: 'ready',
  topics: [
    oecAndMetricDesignTopic,
    missingnessMechanismsTopic,
    selectionAndDenominatorBiasTopic,
  ],
};
