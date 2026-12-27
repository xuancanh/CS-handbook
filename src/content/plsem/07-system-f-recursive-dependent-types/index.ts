import type { Module } from '@/types/content';
import { systemFParametricityAndRecursiveTypesTopic } from './systemFParametricityAndRecursiveTypes';
import { dependentRefinementTypesAndSotaTopic } from './dependentRefinementTypesAndSota';

export const plsemModule07SystemFDependentTypes: Module = {
  id: 'plsem-07-system-f-dependent',
  number: 5,
  title: 'Advanced Type Theory: System F, Recursive, Existential & Dependent Types',
  subtitle:
    'Higher-rank System F (Λα. e), Strong Normalization, Curry–Howard & Girard–Reynolds Parametricity via binary logical relations, Iso- vs. Equi-recursive (μα. τ) types, Existentials (∃α. τ) & Typed Closure Conversion, Wells (1999) undecidability, RankNTypes, GADTs, Dependent (Π/Σ) vs. SMT-decidable Refinement Types, and 2024–2026 Liquid Haskell / F* / Verus / Lean 4 / Rust RPITIT.',
  prerequisites:
    'Chapter 4: Type Soundness, Subtyping Variance & Hindley–Milner Algorithm W (plsem-02-types-hm). Assumes Progress & Preservation, Robinson unification, and let-polymorphism.',
  status: 'ready',
  topics: [
    systemFParametricityAndRecursiveTypesTopic,
    dependentRefinementTypesAndSotaTopic,
  ],
};
