import type { Module } from '@/types/content';
import { samplingDesignsTopic } from './samplingDesignsAndReservoir';
import { edaParadoxesHeavyTailsTopic } from './edaParadoxesAndHeavyTails';
import { bootstrapPermutationTopic } from './bootstrapAndPermutationInference';

export const dsModule02SamplingEdaBootstrap: Module = {
  id: '02-sampling-eda-nonparametric-inference',
  number: 2,
  title: 'Sampling, EDA Traps & Nonparametric Inference',
  subtitle:
    'Simple, stratified (Neyman), cluster (DEFF), and streaming reservoir sampling (Algorithm R), heavy-tail Winsorization, Simpson’s/Berkson’s/Ecological paradoxes, and empirical bootstrap & permutation tests.',
  prerequisites:
    'Chapter 1 (OEC, Data Quality, Missingness & Selection Bias).',
  status: 'ready',
  topics: [
    samplingDesignsTopic,
    edaParadoxesHeavyTailsTopic,
    bootstrapPermutationTopic,
  ],
};
