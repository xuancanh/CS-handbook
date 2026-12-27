import type { Module } from '@/types/content';
import { churchEncodingsAndFixpointCombinatorsTopic } from './churchEncodingsAndFixpointCombinators';
import { denotationalSemanticsAndFullAbstractionTopic } from './denotationalSemanticsAndFullAbstraction';

export const plsemModule06DenotationalDomainTheory: Module = {
  id: 'plsem-06-denotational',
  number: 3,
  title: 'Denotational Semantics, Fixed-Point Combinators & Domain Theory',
  subtitle:
    'Church encodings (Booleans, Pairs, Numerals) & Y/Z fixed-point combinators, ω-CPOs with bottom ⊥, Scott continuity & Kleene/Knaster–Tarski theorems, compositional semantic brackets ⟦e⟧_ρ, lifted domains & Scott’s D_∞, Adequacy vs. Full Abstraction (Plotkin’s PCF), and 2024–2026 Interaction Trees (ITrees) & LLVM Alive2 UB/poison refinement.',
  prerequisites:
    'Chapter 2: Operational Semantics, λ-Calculus, Scoping & Closures (plsem-01-semantics). Assumes small-step reduction, α/β-equivalence, and evaluation strategies (CBN vs. CBV).',
  status: 'ready',
  topics: [
    churchEncodingsAndFixpointCombinatorsTopic,
    denotationalSemanticsAndFullAbstractionTopic,
  ],
};
