import type { Module } from '@/types/content';
import { indexConstructionAndSegmentsTopic } from './indexConstructionAndSegments';
import { distributedShardingAndOpsTopic } from './distributedShardingAndOps';

export const irModule07IndexConstruction: Module = {
  id: 'ir-07-index-construction',
  number: 5,
  title: 'Index Construction (SPIMI/BSBI), Dynamic Segment Merging & Distributed Search',
  subtitle:
    'Scale inverted indexes past node RAM with Single-Pass In-Memory Indexing (SPIMI) vs. BSBI and MapReduce builds, sustain sub-second updates via LSM-style immutable segments, TieredMergePolicy, .liv tombstones, and Near-Real-Time (NRT) refresh vs. translog fsync; partition clusters with Document-Partitioned Scatter–Gather (QUERY_THEN_FETCH) & columnar doc_values, eliminate local IDF skew and tail-latency cliffs, explore 2024–2026 serverless object-storage search (Quickwit, OpenSearch remote segments, Turbopuffer), and size <=31 GB Compressed OOPs JVM Heap vs. OS mmap Page Cache.',
  prerequisites:
    'ir-04-boolean-tfidf, ir-01-indexes, ir-02-bm25-wand, and ir-08-corpus-stats-ql (Boolean Postings, Text Analysis, FOR/PFOR-DELTA Compression, FST Dictionaries, Okapi BM25 & Block-Max WAND, and Zipf/Heaps Corpus Stats & Language Models).',
  status: 'ready',
  topics: [indexConstructionAndSegmentsTopic, distributedShardingAndOpsTopic],
};
