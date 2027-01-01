import type { Module } from '@/types/content';
import { neuralLmsTeacherForcingTopic } from './neuralLmsTeacherForcing';
import { seq2seqBahdanauLuongAttentionTopic } from './seq2seqBahdanauLuongAttention';
import { architecturesAndNmtMetricsTopic } from './architecturesAndNmtMetrics';

export const nlpModule05Seq2SeqNmt: Module = {
  id: '05-neural-lms-seq2seq-attention-nmt',
  number: 5,
  title: 'Neural Language Models, Seq2Seq, Attention & NMT',
  subtitle:
    'Fixed-window vs. RNN/LSTM neural language models, Teacher Forcing & Exposure Bias, Seq2Seq fixed-vector bottleneck, Bahdanau additive vs. Luong multiplicative attention alignments, Encoder vs. Decoder-only vs. T5 tradeoffs, and BLEU vs. chrF vs. COMET evaluation.',
  prerequisites:
    'Chapters 1–4 (N-gram Language Models, Subword Tokenization, Distributional Semantics & Embeddings, and Structured Sequence Models).',
  status: 'ready',
  topics: [
    neuralLmsTeacherForcingTopic,
    seq2seqBahdanauLuongAttentionTopic,
    architecturesAndNmtMetricsTopic,
  ],
};
