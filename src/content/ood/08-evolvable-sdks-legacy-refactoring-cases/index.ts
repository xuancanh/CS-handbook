import type { Module } from '@/types/content';
import { apiEvolutionHyrumsLawTopic } from './apiEvolutionHyrumsLaw';
import { legacySeamsOrmAndCasesTopic } from './legacySeamsOrmAndCases';

export const oodModule08EvolvableSdksCases: Module = {
  id: '08-evolvable-sdks-legacy-refactoring-cases',
  number: 8,
  title: 'Evolvable SDKs, Legacy Refactoring & Case Studies',
  subtitle:
    'Backwards-compatible API evolution (source vs binary vs behavioral), Hyrum’s Law, non-exhaustive enums & builders, refactoring God Objects via Michael Feathers’ seams and characterization tests, diagnosing DI/ORM N+1 cliffs, and Stripe/AWS/OpenTelemetry case studies.',
  prerequisites:
    'Chapters 1–7 (OOP fundamentals, behavioral patterns, DDD boundaries, Hexagonal Architecture, and fitness functions).',
  status: 'ready',
  topics: [
    apiEvolutionHyrumsLawTopic,
    legacySeamsOrmAndCasesTopic,
  ],
};
