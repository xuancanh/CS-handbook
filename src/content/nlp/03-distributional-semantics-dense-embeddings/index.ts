import type { Module } from '@/types/content';
import { distributionalAndSparsePpmiTopic } from './distributionalAndSparsePpmi';
import { staticDenseEmbeddingsTopic } from './staticDenseEmbeddings';
import { contextualAndModernEmbeddingsTopic } from './contextualAndModernEmbeddings';

export const nlpModule03EmbeddingsSemantics: Module = {
  id: '03-distributional-semantics-dense-embeddings',
  number: 3,
  title: 'Distributional Semantics & Dense Embeddings',
  subtitle:
    'The distributional hypothesis, sparse PPMI and truncated SVD matrices, Word2Vec Skip-Gram Negative Sampling (SGNS) and GloVe objectives, cosine anisotropy and bias geometry, ELMo to BERT contextual vectors, and modern bi-encoders (E5, BGE) with Matryoshka Representation Learning (MRL).',
  prerequisites:
    'Chapters 1–2 (tokenization, corpus probabilities, PMI intuition, dot products, and softmax/cross-entropy).',
  status: 'ready',
  topics: [
    distributionalAndSparsePpmiTopic,
    staticDenseEmbeddingsTopic,
    contextualAndModernEmbeddingsTopic,
  ],
};
