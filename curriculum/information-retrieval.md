# Curriculum: Information Retrieval

> **Area:** 06 · Data Management · **Track:** Boolean IR/TF-IDF & Cranfield Eval, Text Analysis & Compressed Inverted Indexes, Okapi BM25 & Block-Max WAND, Web Crawling/SimHash/PageRank, Query Understanding & Learning-to-Rank, and Hybrid Vector Retrieval  
> **Audience:** Graduate students & Staff/Principal Engineers  
> **Format:** 6 Chapters · 6 Bespoke Interactive Labs · Slide Mode & Reference Mode

---

## Chapters & Bespoke Step-0 POE Labs

1. **`04-boolean-ir-tfidf-eval-basics` (`irModule04BooleanTfidf`) [Ch 1]** — Postings intersection, skip pointers, Vector Space Model, `TF-IDF`, Cosine Similarity, Cranfield metrics (`Precision`/`Recall`/`F1`/`MAP`/`MRR`/`NDCG@k`), Interleaving A/B testing & Lucene `explain=true`. Lab: `BooleanTfidfEvalLab`.
2. **`01-text-analysis-inverted-indexes` (`irModule01Indexes`) [Ch 2]** — ICU tokenization, stemming vs. lemmatization, inverted index posting compression (`FOR`, `PFOR-DELTA`, `SIMD-BP128`), Apache Lucene `FST` term dictionaries, and **Roaring Bitmap** skip lists. Lab: `InvertedIndexFstLab`.
3. **`02-ranking-bm25-wand-pruning` (`irModule02Bm25Wand`) [Ch 3]** — **Okapi BM25** ($k_1$ saturation, $b$ length normalization), `TAAT` vs. `DAAT` traversal, and **WAND / Block-Max WAND (`BMW`)** top-$K$ upper-bound skipping. Lab: `Bm25WandPruningLab`.
4. **`05-web-crawling-pagerank-simhash` (`irModule05CrawlingPageRank`) [Ch 4]** — Mercator crawler architecture (Front/Back politeness queues), spider traps, **MinHash & 64-bit `SimHash`** near-duplicate detection (LLM `FineWeb`/`CommonCrawl` dedup), **PageRank** teleportation & `HITS`. Lab: `CrawlerPageRankSimHashLab`.
5. **`06-query-understanding-ltr-lambdamart` (`irModule06QueryLtr`) [Ch 5]** — Spelling correction (`BK-Trees` vs. `SymSpell`), weighted Prefix Trie autocomplete, NER/Query expansion, and Multi-Stage **Learning-to-Rank (`LambdaMART` $|\Delta\text{NDCG}|$ + Cross-Encoder waterfalls)** & IPS click debiasing. Lab: `QueryIntentAndLtrLab`.
6. **`03-hybrid-vector-retrieval-eval` (`irModule03HybridEval`) [Ch 6]** — Hybrid Lexical (`BM25`) + Dense (`HNSW`) **Reciprocal Rank Fusion (`RRF`)**, **Late Interaction (`ColBERT`)** MaxSim multi-vector scoring, Cross-Encoder cascades, and online evals. Lab: `HybridRrfNdcgLab`.
