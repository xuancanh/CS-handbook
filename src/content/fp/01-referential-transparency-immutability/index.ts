import type { Module } from '@/types/content';
import { purityAndSubstitutionTopic } from './purityAndSubstitution';
import { higherOrderCurryingTopic } from './higherOrderCurrying';

export const fpModule01PurityEquational: Module = {
  id: '01-referential-transparency-immutability',
  number: 1,
  title: 'Referential Transparency & Immutability',
  subtitle:
    'Pure functions, substitution-model equational reasoning, persistent structural sharing, higher-order functions, currying, partial application, and left-to-right data pipelines.',
  prerequisites: 'No prior FP background required; familiarity with basic functions and variables in any language.',
  status: 'ready',
  topics: [purityAndSubstitutionTopic, higherOrderCurryingTopic],
};
