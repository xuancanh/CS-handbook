import type { Subject } from '@/types/content';
import { irModule04BooleanTfidf } from './04-boolean-ir-tfidf-eval-basics';
import { irModule01Indexes } from './01-text-analysis-inverted-indexes';
import { irModule02Bm25Wand } from './02-ranking-bm25-wand-pruning';
import { irModule07IndexConstruction } from './07-index-construction-merging-distributed';
import { irModule05CrawlingPageRank } from './05-web-crawling-pagerank-simhash';
import { irModule06QueryLtr } from './06-query-understanding-ltr-lambdamart';
import { irModule03HybridEval } from './03-hybrid-vector-retrieval-eval';

export const informationRetrievalSubject: Subject = {
  id: 'information-retrieval',
  title: 'Information Retrieval',
  shortTitle: 'Info Retrieval',
  description:
    'Complete 7-chapter Search & Retrieval Engineering course: Boolean Retrieval, TF-IDF & Cranfield MAP/MRR/NDCG Evaluation, Text Analysis, Inverted Indexes, FSTs & Roaring Bitmaps, BM25 & MaxScore/Block-Max WAND Pruning, Index Construction (SPIMI/BSBI), Dynamic LSM Segment Merging & Distributed Scatter–Gather Sharding, Web Crawling Frontiers, SimHash Deduplication & PageRank, Query Intent, SymSpell/Trie Autocomplete & LambdaMART Learning-to-Rank, and Hybrid Dense Vector + RRF/Cross-Encoder Reranking.',
  status: 'active',
  modules: [
    { ...irModule04BooleanTfidf, number: 1 },
    { ...irModule01Indexes, number: 2 },
    { ...irModule02Bm25Wand, number: 3 },
    { ...irModule07IndexConstruction, number: 4 },
    { ...irModule05CrawlingPageRank, number: 5 },
    { ...irModule06QueryLtr, number: 6 },
    { ...irModule03HybridEval, number: 7 },
  ],
};
