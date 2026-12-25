import type { Module } from '@/types/content';
import { textAnalysisAndPostingsTopic } from './textAnalysisAndPostings';
import { compressionFstAndBitmapsTopic } from './compressionFstAndBitmaps';

export const irModule01Indexes: Module = {
  id: 'ir-01-indexes',
  number: 1,
  title: 'Text Analysis, Compressed Inverted Indexes & Term Dictionaries',
  subtitle:
    'From raw UTF-8 text to sub-millisecond search: Unicode ICU normalization, UAX #29 tokenization, Snowball stemming vs. lemmatization, stopword hazards, sorted docID gap-delta posting lists, FOR / PFOR-DELTA / SIMD-BP128 bit-packing, Apache Lucene Finite-State Transducer (FST) term dictionaries, Roaring Bitmap filter intersections, and immutable segment architecture.',
  prerequisites:
    'None (root chapter of Information Retrieval). Basic data structures (sorted arrays, hash maps, binary search) and binary encoding intuition.',
  status: 'ready',
  topics: [textAnalysisAndPostingsTopic, compressionFstAndBitmapsTopic],
};
