import type { Module } from '@/types/content';
import { crawlingFrontierAndSimHashTopic } from './crawlingFrontierAndSimHash';
import { linkAnalysisPageRankAndSotaTopic } from './linkAnalysisPageRankAndSota';

export const irModule05CrawlingPageRank: Module = {
  id: 'ir-05-crawling-pagerank',
  number: 4,
  title: 'Web-Scale Crawling, SimHash Deduplication & Link Graph Authority',
  subtitle:
    'Architect billion-page crawlers with Mercator Front/Back Queues, Min-Heap politeness, async DNS, and RFC 9309 trap containment; detect near-duplicates with MinHash and 64-bit Charikar SimHash Pigeonhole tables; prove PageRank Markov convergence under alpha = 0.85, compare Personalized PageRank and Kleinberg HITS, defeat link farms with TrustRank, and curate 100T-token LLM pre-training datasets.',
  prerequisites:
    'ir-04-boolean-tfidf and ir-01-indexes (Boolean Retrieval, Vector Space TF-IDF, Inverted Indexes & Posting-List Compression).',
  status: 'ready',
  topics: [crawlingFrontierAndSimHashTopic, linkAnalysisPageRankAndSotaTopic],
};
