import type { Module } from '@/types/content';
import { dynamicDispatchAndSpecializationTopic } from './dynamicDispatchAndSpecialization';
import { ownershipLifetimesAndBorrowsTopic } from './ownershipLifetimesAndBorrows';

export const plsemModule03DispatchBorrows: Module = {
  id: 'plsem-03-dispatch-borrows',
  number: 7,
  title: 'Dynamic Dispatch, Substructural Types & Ownership/Borrows',
  subtitle:
    'Static monomorphization vs. dynamic dispatch (vtable layouts, Rust dyn Trait fat pointers, Julia multiple dispatch & Polymorphic Inline Caches), Affine & Linear substructural type systems, Rust borrow checker lifetimes (Lexical vs. Non-Lexical Lifetimes vs. Polonius), and Stacked Borrows / Tree Borrows Undefined Behavior detection in Miri.',
  prerequisites:
    'Chapters 2, 4, 5 & 6 (plsem-01-semantics, plsem-02-types-hm, plsem-07-system-f-dependent, plsem-08-semantic-soundness) — Operational Semantics, Closures, Type Soundness, Subtyping Variance, Hindley–Milner Algorithm W, System F / Existentials, and Semantic Type Soundness / Logical Relations.',
  status: 'ready',
  topics: [dynamicDispatchAndSpecializationTopic, ownershipLifetimesAndBorrowsTopic],
};
