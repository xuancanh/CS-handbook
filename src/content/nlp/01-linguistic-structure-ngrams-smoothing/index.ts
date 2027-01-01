import type { Module } from '@/types/content';
import { linguisticStructureAndLawsTopic } from './linguisticStructureAndLaws';
import { ngramModelsAndPerplexityTopic } from './ngramModelsAndPerplexity';
import { smoothingAndLinearBaselinesTopic } from './smoothingAndLinearBaselines';

export const nlpModule01NgramsSmoothing: Module = {
  id: '01-linguistic-structure-ngrams-smoothing',
  number: 1,
  title: 'Linguistic Structure, N-grams & Smoothing',
  subtitle:
    'Morphology and ambiguity layers, Zipf and Heaps power laws, UTF-8/Unicode normalization, N-gram Markov language models, Perplexity derivation, Laplace vs. Good–Turing vs. Interpolated Kneser–Ney smoothing, and Naive Bayes / Logistic Regression baselines.',
  prerequisites:
    'None — Chapter 1 is completely self-contained (basic probability, logarithms, and Python dictionaries).',
  status: 'ready',
  topics: [
    linguisticStructureAndLawsTopic,
    ngramModelsAndPerplexityTopic,
    smoothingAndLinearBaselinesTopic,
  ],
};
