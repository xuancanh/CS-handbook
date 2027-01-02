import type { Module } from '@/types/content';
import { interfacesAndFragileBaseTopic } from './interfacesAndFragileBase';
import { liskovAndBehavioralSubtypingTopic } from './liskovAndBehavioralSubtyping';

export const oodModule02CompositionLsp: Module = {
  id: '02-abstraction-composition-vs-inheritance-lsp',
  number: 2,
  title: 'Abstraction, Composition vs. Inheritance & LSP',
  subtitle:
    'Interfaces, traits, and structural protocols; the Fragile Base Class self-dispatch trap; black-box composition and delegation; formal Liskov Substitution rules, variance, and sealed ADTs.',
  prerequisites:
    'Chapter 1 (Encapsulation, Class Invariants, and Value Objects vs. Entities).',
  status: 'ready',
  topics: [
    interfacesAndFragileBaseTopic,
    liskovAndBehavioralSubtypingTopic,
  ],
};
