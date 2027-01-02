import type { Module } from '@/types/content';
import { monadsAndKleisliTopic } from './monadsAndKleisli';
import { transformersAndTaglessTopic } from './transformersAndTagless';

export const fpModule06MonadsTransformers: Module = {
  id: '06-monads-kleisli-transformers',
  number: 6,
  title: 'Monads, Kleisli Composition & Transformers',
  subtitle:
    'Sequential bind/flatMap, Kleisli arrows, the three Monad laws, Maybe/Either/Reader/State, do-notation desugaring, Monad Transformer layer ordering & MTL vs. Tagless Final.',
  prerequisites:
    'Chapters 1–5 (Purity, Higher-Order Functions, ADTs, Functors, and Applicatives).',
  status: 'ready',
  topics: [monadsAndKleisliTopic, transformersAndTaglessTopic],
};
