import type { Subject } from '@/types/content';
import { irModule04BooleanTfidf } from './04-boolean-ir-tfidf-eval-basics';
import { irModule01Indexes } from './01-text-analysis-inverted-indexes';
import { irModule02Bm25Wand } from './02-ranking-bm25-wand-pruning';
import { irModule08CorpusStatsQlFeedback } from './08-corpus-stats-query-likelihood-feedback';
import { irModule07IndexConstruction } from './07-index-construction-merging-distributed';
import { irModule05CrawlingPageRank } from './05-web-crawling-pagerank-simhash';
import { irModule06QueryLtr } from './06-query-understanding-ltr-lambdamart';
import { irModule03HybridEval } from './03-hybrid-vector-retrieval-eval';
import { irModule09RagAgentic } from './09-rag-chunking-colpali-agentic-search';

export const informationRetrievalSubject: Subject = {
  id: 'information-retrieval',
  title: 'Information Retrieval',
  shortTitle: 'Info Retrieval',
  description:
    'Complete 9-chapter Search & Retrieval Engineering course: Boolean Retrieval, TF-IDF & Cranfield MAP/MRR/NDCG Evaluation, Text Analysis, Inverted Indexes, FSTs & Roaring Bitmaps, BM25 & MaxScore/Block-Max WAND Pruning, Corpus Statistics (Zipf/Heaps), Statistical Language Models (Query Likelihood, KL-Divergence, Jelinek–Mercer & Dirichlet Smoothing) & Relevance Feedback (Rocchio, RM1/RM3), Index Construction (SPIMI/BSBI), Dynamic LSM Segment Merging & Distributed Scatter–Gather Sharding, Web Crawling Frontiers, SimHash Deduplication & PageRank, Query Intent, SymSpell/Trie Autocomplete & LambdaMART Learning-to-Rank, Hybrid Dense Vector + RRF/ColBERT/Cross-Encoder Reranking, and 2024–2026 RAG Architectures (Late & Contextual Chunking, SPLADE++, BGE-M3, PLAID/MUVERA, MRL Binary Rescoring, ColPali, IRCoT/FLARE Agentic Search, Security & RAGAS).',
  status: 'active',
  modules: [
    { ...irModule04BooleanTfidf, number: 1 },
    { ...irModule01Indexes, number: 2 },
    { ...irModule02Bm25Wand, number: 3 },
    { ...irModule08CorpusStatsQlFeedback, number: 4 },
    { ...irModule07IndexConstruction, number: 5 },
    { ...irModule05CrawlingPageRank, number: 6 },
    { ...irModule06QueryLtr, number: 7 },
    { ...irModule03HybridEval, number: 8 },
    { ...irModule09RagAgentic, number: 9 },
  ],
};
