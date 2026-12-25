import type { Subject } from '@/types/content';
import { irModule01Indexes } from './01-text-analysis-inverted-indexes';
import { irModule02Bm25Wand } from './02-ranking-bm25-wand-pruning';
import { irModule03HybridEval } from './03-hybrid-vector-retrieval-eval';

export const informationRetrievalSubject: Subject = {
  id: 'information-retrieval',
  title: 'Information Retrieval',
  shortTitle: 'Info Retrieval',
  description:
    'Unicode text analysis, PFOR-DELTA inverted indexes, Lucene FSTs & Roaring skip lists; Okapi BM25 & Block-Max WAND dynamic pruning; and Hybrid BM25 + HNSW Reciprocal Rank Fusion, ColBERT MaxSim & NDCG@K evaluation.',
  status: 'active',
  modules: [
    irModule01Indexes,
    irModule02Bm25Wand,
    irModule03HybridEval,
  ],
};
