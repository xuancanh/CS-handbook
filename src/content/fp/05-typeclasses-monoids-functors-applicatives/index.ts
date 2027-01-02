import type { Module } from '@/types/content';
import { typeclassesAndMonoidsTopic } from './typeclassesAndMonoids';
import { functorsAndApplicativesTopic } from './functorsAndApplicatives';

export const fpModule05FunctorsApplicatives: Module = {
  id: '05-typeclasses-monoids-functors-applicatives',
  number: 5,
  title: 'Typeclasses, Monoids, Functors & Applicatives',
  subtitle:
    'Ad-hoc polymorphism via typeclasses and traits, Semigroup and Monoid laws for MapReduce and CRDTs, Functor and Traversable laws, and Applicative static batching (Meta Haxl).',
  prerequisites: 'Chapters 1–3 (higher-order functions, folds, ADTs, algebraic laws).',
  status: 'ready',
  topics: [typeclassesAndMonoidsTopic, functorsAndApplicativesTopic],
};
