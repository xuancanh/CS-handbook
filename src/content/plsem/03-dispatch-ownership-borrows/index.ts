import type { Module } from '@/types/content';
import { dynamicDispatchAndSpecializationTopic } from './dynamicDispatchAndSpecialization';
import { ownershipLifetimesAndBorrowsTopic } from './ownershipLifetimesAndBorrows';

export const plsemModule03DispatchBorrows: Module = {
  id: 'plsem-03-dispatch-borrows',
  number: 6,
  title: 'Dynamic Dispatch, Substructural Types & Ownership/Borrows',
  subtitle:
    'Static monomorphization vs. dynamic dispatch (vtable layouts, Rust dyn Trait fat pointers, Julia multiple dispatch & Polymorphic Inline Caches), Affine & Linear substructural type systems, Rust borrow checker lifetimes (Lexical vs. Non-Lexical Lifetimes vs. Polonius), and Stacked Borrows / Tree Borrows Undefined Behavior detection in Miri.',
  prerequisites:
    'Chapters 2, 4 & 5 (plsem-01-semantics, plsem-02-types-hm, plsem-07-system-f-dependent) — Operational Semantics, Closures, Type Soundness, Subtyping Variance, Hindley–Milner Algorithm W, and System F / Existential Types.',
  status: 'ready',
  topics: [dynamicDispatchAndSpecializationTopic, ownershipLifetimesAndBorrowsTopic],
};
