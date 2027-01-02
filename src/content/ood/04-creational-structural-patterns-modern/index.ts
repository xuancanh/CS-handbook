import type { Module } from '@/types/content';
import { creationalPatternsModernTopic } from './creationalPatternsModern';
import { structuralPatternsModernTopic } from './structuralPatternsModern';

export const oodModule04CreationalStructural: Module = {
  id: '04-creational-structural-patterns-modern',
  number: 4,
  title: 'Creational & Structural Patterns in Modern Languages',
  subtitle:
    'Builder, Abstract Factory, Dependency Injection, Adapter, Decorator, Facade, Proxy, and Flyweight — contrasting classical OOP hierarchies with Rust traits, Go interfaces, and TypeScript structural types.',
  prerequisites:
    'Chapters 1–3 (Invariants, Composition, Interfaces/Traits, SOLID, DIP, and Connascence).',
  status: 'ready',
  topics: [
    creationalPatternsModernTopic,
    structuralPatternsModernTopic,
  ],
};
