import type { Module } from '@/types/content';
import { adtsAndGadtsTopic } from './adtsAndGadts';
import { opticsLensesPrismsTopic } from './opticsLensesPrisms';

export const fpModule03AdtsOptics: Module = {
  id: '03-adts-pattern-matching-gadts-optics',
  number: 3,
  title: 'ADTs, Pattern Matching, GADTs & Optics',
  subtitle:
    'Sum and product algebraic data types, exhaustiveness checking, smart constructors ("parse, don\'t validate"), GADTs for type-safe ASTs, and composable Lenses and Prisms for immutable updates.',
  prerequisites: 'Chapters 1–2 (immutability, pure functions, structural recursion).',
  status: 'ready',
  topics: [adtsAndGadtsTopic, opticsLensesPrismsTopic],
};
