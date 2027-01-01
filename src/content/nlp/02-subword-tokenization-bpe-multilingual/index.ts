import type { Module } from '@/types/content';
import { subwordAlgorithmsTopic } from './subwordAlgorithms';
import { multilingualAndPathologiesTopic } from './multilingualAndPathologies';
import { tokenizerFreeAndBltTopic } from './tokenizerFreeAndBlt';

export const nlpModule02TokenizationBpe: Module = {
  id: '02-subword-tokenization-bpe-multilingual',
  number: 2,
  title: 'Subword Tokenization, BPE & Multilingual Dynamics',
  subtitle:
    'Word vs. character tradeoffs, Byte-Pair Encoding worked merge traces and rank-ordered inference, WordPiece vs. Unigram LM, UTF-8 byte-level fallback, cross-script fertility and token-tax skew, arithmetic and glitch-token pathologies, chat-template injection defense, and Byte Latent Transformers.',
  prerequisites:
    'Chapter 1 (Zipf and Heaps laws, UTF-8/Unicode normalization, and basic probability).',
  status: 'ready',
  topics: [
    subwordAlgorithmsTopic,
    multilingualAndPathologiesTopic,
    tokenizerFreeAndBltTopic,
  ],
};
