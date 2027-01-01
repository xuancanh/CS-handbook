import type { Module } from '@/types/content';
import { cfgAndCkyParsingTopic } from './cfgAndCkyParsing';
import { dependencyParsingTopic } from './dependencyParsing';
import { sequenceLabelingViterbiCrfTopic } from './sequenceLabelingViterbiCrf';
import { coreferenceAndSrlTopic } from './coreferenceAndSrl';

export const nlpModule04ParsingCrf: Module = {
  id: '04-syntactic-parsing-structured-prediction',
  number: 4,
  title: 'Syntactic Parsing & Structured Prediction',
  subtitle:
    'Context-Free Grammars, Chomsky Normal Form and CKY chart parsing, Dependency Parsing via Arc-Standard shift–reduce and Dozat–Manning Biaffine scorers, Sequence Labeling (POS/NER BIO schemes), Viterbi DP and Linear-Chain CRFs solving Label Bias, plus Coreference Resolution and Semantic Role Labeling.',
  prerequisites:
    'Chapters 1–3 (language probabilities, tokenization, contextual hidden states, and dynamic programming basics).',
  status: 'ready',
  topics: [
    cfgAndCkyParsingTopic,
    dependencyParsingTopic,
    sequenceLabelingViterbiCrfTopic,
    coreferenceAndSrlTopic,
  ],
};
