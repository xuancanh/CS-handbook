import type { Module } from '@/types/content';
import { dynamicDispatchAndSpecializationTopic } from './dynamicDispatchAndSpecialization';
import { ownershipLifetimesAndBorrowsTopic } from './ownershipLifetimesAndBorrows';

export const plsemModule03DispatchBorrows: Module = {
  id: 'plsem-03-dispatch-borrows',
  number: 4,
  title: 'Dynamic Dispatch, Substructural Types & Ownership/Borrows',
  subtitle:
    'Static monomorphization vs. dynamic dispatch (vtable layouts, Rust dyn Trait fat pointers, Julia multiple dispatch & Polymorphic Inline Caches), Affine & Linear substructural type systems, Rust borrow checker lifetimes (Lexical vs. Non-Lexical Lifetimes vs. Polonius), and Stacked Borrows / Tree Borrows Undefined Behavior detection in Miri.',
  prerequisites:
    'Chapters 2–3 (plsem-01-semantics, plsem-02-types-hm) — Operational Semantics, Closures, Type Soundness, Subtyping Variance & Hindley–Milner Algorithm W.',
  status: 'ready',
  topics: [dynamicDispatchAndSpecializationTopic, ownershipLifetimesAndBorrowsTopic],
};
