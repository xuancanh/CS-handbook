import type { Module } from '@/types/content';
import { semanticRetrievalAndHybridFusionTopic } from './semanticRetrievalAndHybridFusion';
import { lateInteractionAndRankingEvalTopic } from './lateInteractionAndRankingEval';

export const irModule03HybridEval: Module = {
  id: 'ir-03-hybrid-eval',
  number: 8,
  title: 'Hybrid Vector Retrieval, Late Interaction & Ranking Evaluation',
  subtitle:
    'Bridge lexical vocabulary mismatch with dense Bi-Encoders and Hierarchical Navigable Small World (HNSW) Approximate Nearest Neighbor (ANN) search, compose O(1) recall with O(N) Cross-Encoder GPU reranking funnels, fuse Okapi BM25 + dense vectors via Reciprocal Rank Fusion (RRF, Cormack et al. 2009), preserve token precision with ColBERT MaxSim + ColBERTv2 compression, and measure quality via Precision@K, MRR, NDCG@K, and Team-Draft Interleaving.',
  prerequisites:
    'ir-01-indexes, ir-02-bm25-wand, ir-08-corpus-stats-ql, ir-07-index-construction, ir-05-crawling-pagerank, and ir-06-query-ltr (Inverted Indexes, Okapi BM25 & Block-Max WAND, Corpus Stats & Query Likelihood/RM3, SPIMI & Distributed Sharding, Web-Scale Crawling & Link Authority, and Query Understanding & LambdaMART Funnels).',
  status: 'ready',
  topics: [semanticRetrievalAndHybridFusionTopic, lateInteractionAndRankingEvalTopic],
};
