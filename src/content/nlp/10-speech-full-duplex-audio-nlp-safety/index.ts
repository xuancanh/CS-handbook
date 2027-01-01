import type { Module } from '@/types/content';
import { acousticFeaturesAsrCtcRnntWhisperTopic } from './acousticFeaturesAsrCtcRnntWhisper';
import { neuralTtsRvqFullDuplexMoshiTopic } from './neuralTtsRvqFullDuplexMoshi';
import { nlpSafetyGuardrailsRegressionCiTopic } from './nlpSafetyGuardrailsRegressionCi';

export const nlpModule10SpeechSafety: Module = {
  id: '10-speech-full-duplex-audio-nlp-safety',
  number: 10,
  title: 'Speech, Full-Duplex Audio, Guardrails & Production NLP CI',
  subtitle:
    'Speech acoustic features (Mel-spectrograms → MFCC intuition), end-to-end ASR (CTC blank alignment, RNN-T streaming, Whisper), neural TTS & discrete Residual Vector Quantization (RVQ) codecs, full-duplex turn-taking (Moshi), PII/toxicity guardrails, and production NLP regression testing (chat-template drift & faithfulness CI).',
  prerequisites:
    'Chapters 2, 4, 5, and 8 (Subword Special Tokens, NER, Seq2Seq Attention, and NLI Faithfulness).',
  status: 'ready',
  topics: [
    acousticFeaturesAsrCtcRnntWhisperTopic,
    neuralTtsRvqFullDuplexMoshiTopic,
    nlpSafetyGuardrailsRegressionCiTopic,
  ],
};
