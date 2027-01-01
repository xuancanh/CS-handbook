import type { Module } from '@/types/content';
import { positionalGeometrySinusoidalAlibiTopic } from './positionalGeometrySinusoidalAlibi';
import { ropeNtkYarnExtrapolationTopic } from './ropeNtkYarnExtrapolation';
import { attentionSinksContextRotEvalsTopic } from './attentionSinksContextRotEvals';

export const nlpModule06LongContextRot: Module = {
  id: '06-positional-encoding-long-context-rot',
  number: 6,
  title: 'Positional Encoding, RoPE & Long-Context Rot',
  subtitle:
    'Permutation-equivariance proof without positions, Absolute Sinusoidal, T5 relative bias, ALiBi linear slope penalties, RoPE complex rotation geometry, Position Interpolation, NTK-aware & YaRN extrapolation, Attention Sinks (StreamingLLM), NIAH vs. RULER/BABILong, and Lost-in-the-Middle degradation.',
  prerequisites:
    'Chapter 5 (Neural Language Models, Seq2Seq, Attention Alignment & Encoder–Decoder Architectures).',
  status: 'ready',
  topics: [
    positionalGeometrySinusoidalAlibiTopic,
    ropeNtkYarnExtrapolationTopic,
    attentionSinksContextRotEvalsTopic,
  ],
};
