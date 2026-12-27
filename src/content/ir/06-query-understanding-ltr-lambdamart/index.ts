import type { Module } from '@/types/content';
import { queryUnderstandingAndAutocompleteTopic } from './queryUnderstandingAndAutocomplete';
import { multiStageFunnelAndLambdaMartTopic } from './multiStageFunnelAndLambdaMart';

export const irModule06QueryLtr: Module = {
  id: 'ir-06-query-ltr',
  number: 6,
  title: 'Query Understanding, Autocomplete, Multi-Stage Funnels & LambdaMART',
  subtitle:
    'Bridge messy user keystrokes to high-precision intent with unit/acronym canonicalization, Named Entity Recognition (NER), PRF/RM3 & LLM HyDE expansion, Norvig Noisy Channel & SymSpell vs. BK-Tree spelling correction, and sub-50 ms p99 Weighted Prefix Trie / FST autocomplete; then architect L0->L1->L2 retrieval cascades, derive LambdaMART |ΔNDCG| pseudo-gradients, distill 2024–2026 listwise LLM rerankers, and defeat position bias, feature skew, and GPU tail-latency spikes.',
  prerequisites:
    'ir-02-bm25-wand, ir-07-index-construction, and ir-05-crawling-pagerank (Okapi BM25 & Block-Max WAND, Distributed Scatter–Gather Sharding, and Link Graph Authority / PageRank).',
  status: 'ready',
  topics: [queryUnderstandingAndAutocompleteTopic, multiStageFunnelAndLambdaMartTopic],
};
