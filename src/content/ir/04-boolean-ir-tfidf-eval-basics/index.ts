import type { Module } from '@/types/content';
import { booleanPostingsAndVsmTopic } from './booleanPostingsAndVsm';
import { cranfieldEvalAndStaffOpsTopic } from './cranfieldEvalAndStaffOps';

export const irModule04BooleanTfidf: Module = {
  id: 'ir-04-boolean-tfidf',
  number: 1,
  title: 'Information Retrieval Foundations: Boolean Postings, TF-IDF VSM & Cranfield Evaluation',
  subtitle:
    'From unstructured text scans and sparse incidence matrices to O(x+y) Boolean postings merges, ascending document frequency (df) optimization with sqrt(L) skip pointers, Bag-of-Words Vector Space Model (VSM) with sublinear TF-IDF and L2 Cosine normalization, SPLADE sparse neural expansion, Cranfield metrics (Precision/Recall/F1, MAP, MRR, NDCG@K), bpref, Team-Draft Interleaving, and Lucene explain=true debugging.',
  prerequisites:
    'None — entry-level Information Retrieval foundations (basic sorted arrays, logarithms, and vector dot products).',
  status: 'ready',
  topics: [booleanPostingsAndVsmTopic, cranfieldEvalAndStaffOpsTopic],
};
