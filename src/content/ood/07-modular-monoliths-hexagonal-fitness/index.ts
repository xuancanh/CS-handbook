import type { Module } from '@/types/content';
import { hexagonalAndFunctionalCoreTopic } from './hexagonalAndFunctionalCore';
import { modularMonolithsAndFitnessTopic } from './modularMonolithsAndFitness';

export const oodModule07HexagonalMonoliths: Module = {
  id: '07-modular-monoliths-hexagonal-fitness',
  number: 7,
  title: 'Modular Monoliths, Hexagonal Architecture & Fitness Functions',
  subtitle:
    'Ports & Adapters (Hexagonal Architecture), Functional Core / Imperative Shell, avoiding anemic domain models and distributed monoliths, package visibility, and automated CI fitness functions (ArchUnit, Spring Modulith, workspace crates).',
  prerequisites:
    'Chapters 1–6 (OOP design, Dependency Inversion, Tactical Aggregates, and Strategic Bounded Contexts).',
  status: 'ready',
  topics: [
    hexagonalAndFunctionalCoreTopic,
    modularMonolithsAndFitnessTopic,
  ],
};
