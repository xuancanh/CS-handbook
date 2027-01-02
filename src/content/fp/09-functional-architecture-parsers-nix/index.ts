import type { Module } from '@/types/content';
import { parsersAndElmArchitectureTopic } from './parsersAndElmArchitecture';
import { nixAndGcFusionProfilingTopic } from './nixAndGcFusionProfiling';

export const fpModule09ProdFpArchitecture: Module = {
  id: '09-functional-architecture-parsers-nix',
  number: 9,
  title: 'Functional Architecture, Parsers & Nix',
  subtitle:
    'Applicative and monadic parser combinators (Megaparsec/nom), pure unidirectional UI state (Elm/TEA), content-addressed immutable builds (Nix), and GC allocation/fusion profiling.',
  prerequisites:
    'Chapters 1–8 (Applicatives, Monads, Persistent Trees, and Effect Descriptions).',
  status: 'ready',
  topics: [parsersAndElmArchitectureTopic, nixAndGcFusionProfilingTopic],
};
