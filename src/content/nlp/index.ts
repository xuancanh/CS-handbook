import type { Subject } from '@/types/content';
import { nlpModule01NgramsSmoothing } from './01-linguistic-structure-ngrams-smoothing';
import { nlpModule02TokenizationBpe } from './02-subword-tokenization-bpe-multilingual';
import { nlpModule03EmbeddingsSemantics } from './03-distributional-semantics-dense-embeddings';
import { nlpModule04ParsingCrf } from './04-syntactic-parsing-structured-prediction';
import { nlpModule05Seq2SeqNmt } from './05-neural-lms-seq2seq-attention-nmt';
import { nlpModule06LongContextRot } from './06-positional-encoding-long-context-rot';
import { nlpModule07DecodingConstrained } from './07-decoding-sampling-constrained-gen';
import { nlpModule08IeQaDialogue } from './08-ie-qa-summarization-dialogue';
import { nlpModule09IclReasoning } from './09-icl-reasoning-multilingual-hallucinations';
import { nlpModule10SpeechSafety } from './10-speech-full-duplex-audio-nlp-safety';

export const naturalLanguageProcessingSubject: Subject = {
  id: 'natural-language-processing',
  title: 'Natural Language Processing',
  shortTitle: 'NLP',
  description:
    'Complete 10-chapter Natural Language Processing course: Linguistic Structure, Zipf/Heaps Laws, UTF-8/Unicode Normalization, N-gram Perplexity & Kneser–Ney Smoothing; Subword Tokenization (BPE, WordPiece, Unigram LM), Cross-Script Fertility, Glitch Tokens, Chat-Template Defense & Byte Latent Transformers; Distributional Semantics (PPMI/SVD, Word2Vec SGNS, GloVe), Cosine Anisotropy, Contextual Embeddings & Matryoshka Bi-Encoders (E5, BGE); Syntactic Parsing & Structured Prediction (CFG/CKY, Shift–Reduce & Biaffine Dependency Parsing, BIO Sequence Labeling, Viterbi & Linear-Chain CRFs, Coreference & SRL); Neural Language Models, Teacher Forcing & Exposure Bias, Bahdanau/Luong Seq2Seq Attention & NMT Evaluation (BLEU, chrF, COMET); Positional Geometry & Long-Context Rot (Sinusoidal, T5 Relative Bias, ALiBi, RoPE, Position Interpolation, NTK/YaRN, Attention Sinks, NIAH vs. RULER/BABILong & Lost-in-the-Middle); Decoding, Sampling, Kirchenbauer Watermarking & Outlines/xgrammar CFG/FSM Constrained Generation; Information Extraction, Extractive/Abstractive QA, Knowledge-Graph Grounding, Summarization Factuality (ROUGE, BERTScore, SummaC, FActScore) & Dialogue State Tracking; In-Context Learning, Induction Heads, Chain-of-Thought & Self-Consistency, Cross-Lingual Code-Switching & Hallucination Calibration/Abstention; and Speech & Production NLP (Mel-Spectrograms, CTC/RNN-T/Whisper ASR, Neural TTS & RVQ Codecs, Full-Duplex Moshi Turn-Taking, PII/Toxicity Guardrails & Chat-Template/Faithfulness Regression CI).',
  status: 'active',
  modules: [
    nlpModule01NgramsSmoothing,
    nlpModule02TokenizationBpe,
    nlpModule03EmbeddingsSemantics,
    nlpModule04ParsingCrf,
    nlpModule05Seq2SeqNmt,
    nlpModule06LongContextRot,
    nlpModule07DecodingConstrained,
    nlpModule08IeQaDialogue,
    nlpModule09IclReasoning,
    nlpModule10SpeechSafety,
  ],
};
