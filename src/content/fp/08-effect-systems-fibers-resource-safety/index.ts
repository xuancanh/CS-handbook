import type { Module } from '@/types/content';
import { ioAndModernRuntimesTopic } from './ioAndModernRuntimes';
import { bracketFibersStreamsTopic } from './bracketFibersStreams';

export const fpModule08EffectSystemsFibers: Module = {
  id: '08-effect-systems-fibers-resource-safety',
  number: 8,
  title: 'Effect Systems, Fibers & Resource Safety',
  subtitle:
    'Pure IO descriptions to 2024–2026 effect runtimes (ZIO 2, Cats Effect 3, Effect-TS, OCaml 5), masked Bracket/Scope resource safety, fiber cancellation, and backpressured FS2 streams.',
  prerequisites:
    'Chapters 1–7 (Monads, Transformers, Tagless Final, and Persistent Sharing).',
  status: 'ready',
  topics: [ioAndModernRuntimesTopic, bracketFibersStreamsTopic],
};
