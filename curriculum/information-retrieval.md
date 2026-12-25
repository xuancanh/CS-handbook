# Curriculum: Information Retrieval

> **Area:** 06 · Data Management · **Track:** Text Analysis & Compressed Inverted Indexes, Okapi BM25 & Block-Max WAND Dynamic Pruning, and Hybrid Vector Retrieval, Late Interaction & NDCG Evaluation  
> **Audience:** Graduate students & Staff/Principal Engineers  
> **Format:** 3 Chapters · 3 Bespoke Interactive Labs · Slide Mode & Reference Mode

---

## Chapters & Bespoke Step-0 POE Labs

1. **`01-text-analysis-inverted-indexes` (`irModule01Indexes`)** — Tokenization, Unicode ICU normalization, stemming vs. lemmatization, inverted index posting lists (`docID` deltas + term frequencies/positions), integer compression (**Frame-of-Reference (FOR)**, `PFOR-DELTA`, `SIMD-BP128`), Apache **Lucene FST** term dictionaries, and **Roaring Bitmap** skip lists. Lab: `InvertedIndexFstLab`.
2. **`02-ranking-bm25-wand-pruning` (`irModule02Bm25Wand`)** — Vector Space TF-IDF limitations (unbounded term-frequency growth & document-length bias), **Okapi BM25** ($k_1$ saturation, $b$ length normalization), Term-at-a-Time (`TAAT`) vs. Document-at-a-Time (`DAAT`) traversal, and **WAND / Block-Max WAND (`BMW`)** top-$K$ upper-bound skipping. Lab: `Bm25WandPruningLab`.
3. **`03-hybrid-vector-retrieval-eval` (`irModule03HybridEval`)** — Lexical mismatch vs. semantic bi-encoders, Hybrid Lexical (`BM25`) + Dense (`HNSW`) **Reciprocal Rank Fusion (`RRF`, Cormack et al. 2009)**, **Late Interaction (`ColBERT`)** MaxSim multi-vector scoring, Cross-Encoder reranking waterfalls, and Evaluation (`Precision@K`, `MRR`, **`NDCG@K`**, online A/B interleaving). Lab: `HybridRrfNdcgLab`.
