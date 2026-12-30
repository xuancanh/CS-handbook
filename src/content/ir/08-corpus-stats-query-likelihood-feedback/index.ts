import type { Module } from '@/types/content';
import { empiricalLawsAndQueryLikelihoodTopic } from './empiricalLawsAndQueryLikelihood';
import { relevanceFeedbackDriftAndOpsTopic } from './relevanceFeedbackDriftAndOps';

export const irModule08CorpusStatsQlFeedback: Module = {
  id: 'ir-08-corpus-stats-ql',
  number: 4,
  title: 'Corpus Statistics, Statistical Language Models & Relevance Feedback',
  subtitle:
    'Explain posting skew and vocabulary growth via Zipf’s Law and Heaps’ Law, overcome the zero-frequency collapse of unsmoothed MLE Query Likelihood via Bayes inversion and KL-Divergence retrieval, unify Jelinek–Mercer (λ) and Bayesian Dirichlet (μ) smoothing with Okapi BM25, derive Rocchio and RM1/RM3 feedback proofs, diagnose short- vs. verbose-query cliffs and blind PRF drift, and size FST/cache budgets plus Lucene LMDirichletSimilarity in production.',
  prerequisites:
    'ir-04-boolean-tfidf, ir-01-indexes, and ir-02-bm25-wand (Boolean/TF-IDF VSM, Compressed Inverted Indexes & FSTs, and Okapi BM25 & Block-Max WAND).',
  status: 'ready',
  topics: [empiricalLawsAndQueryLikelihoodTopic, relevanceFeedbackDriftAndOpsTopic],
};
