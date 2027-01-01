import type { Module } from '@/types/content';
import { iclSensitivityInductionHeadsTopic } from './iclSensitivityInductionHeads';
import { cotSelfConsistencyTopic } from './cotSelfConsistency';
import { crossLingualCodeSwitchingTopic } from './crossLingualCodeSwitching';
import { hallucinationsCalibrationAbstentionTopic } from './hallucinationsCalibrationAbstention';

export const nlpModule09IclReasoning: Module = {
  id: '09-icl-reasoning-multilingual-hallucinations',
  number: 9,
  title: 'In-Context Learning, Reasoning, Multilinguality & Hallucinations',
  subtitle:
    'Few-shot prompting sensitivity & contextual calibration, induction heads & ICL as implicit Bayesian/gradient meta-optimization, Chain-of-Thought & Self-Consistency (CoT-SC), cross-lingual transfer & code-switching failures, and intrinsic vs. extrinsic hallucination calibration & abstention.',
  prerequisites:
    'Chapters 2, 5, 7, and 8 (Subword Fertility, Autoregressive Decoding, and NLI Factuality).',
  status: 'ready',
  topics: [
    iclSensitivityInductionHeadsTopic,
    cotSelfConsistencyTopic,
    crossLingualCodeSwitchingTopic,
    hallucinationsCalibrationAbstentionTopic,
  ],
};
