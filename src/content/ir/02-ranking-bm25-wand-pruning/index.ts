import type { Module } from '@/types/content';
import { probabilisticRankingBm25Topic } from './probabilisticRankingBm25';
import { queryExecutionAndWandPruningTopic } from './queryExecutionAndWandPruning';

export const irModule02Bm25Wand: Module = {
  id: 'ir-02-bm25-wand',
  number: 3,
  title: 'Lexical Ranking & Dynamic Pruning: Okapi BM25, TAAT/DAAT & Block-Max WAND',
  subtitle:
    'Fix TF-IDF keyword-stuffing and document-length biases with Okapi BM25 (k₁ saturation, b normalization, IDF floor, BM25F), contrast TAAT accumulator memory cliffs with DAAT heap traversal, and skip 80%+ of posting-list decoding via WAND and Block-Max WAND (BMW) without losing exact top-K ranks.',
  prerequisites:
    'ir-01-indexes (Tokenization, Inverted Index Posting Lists, FOR/PFOR-DELTA Compression, FST Dictionaries & Roaring Bitmaps).',
  status: 'ready',
  topics: [probabilisticRankingBm25Topic, queryExecutionAndWandPruningTopic],
};
