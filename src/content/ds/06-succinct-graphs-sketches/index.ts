import type { Module } from '@/types/content';
import { succinctBitvectorsAndGraphsTopic } from './succinctBitvectorsAndGraphs';
import { streamingSketchesAndLabTopic } from './streamingSketchesAndLab';

export const dsModule06SuccinctGraphs: Module = {
  id: 'ds-06-succinct-graphs',
  number: 10,
  title: 'Succinct Data Structures, Graphs & Streaming Sketches',
  subtitle:
    'Information-theoretic Z + o(Z) succinctness, Jacobson two-level Rank/Select with hardware POPCNT, Wavelet Trees & FM-Index, Compressed Sparse Row (CSR) vs. dynamic Aspen C-trees, Count-Min Sketch (ε, δ) frequency bounds, HyperLogLog++ harmonic-mean cardinality, and KLL / DDSketch tail quantiles.',
  prerequisites:
    'Ch 2 (ds-01-memory-layout: 64 B cache lines, Roaring Bitmaps, POPCNT/TZCNT), Ch 4 (ds-02-hashing-filters: universal hashing & probabilistic filters), & Ch 6 (ds-03-trees-art: cache-conscious in-RAM trees).',
  status: 'ready',
  topics: [succinctBitvectorsAndGraphsTopic, streamingSketchesAndLabTopic],
};
