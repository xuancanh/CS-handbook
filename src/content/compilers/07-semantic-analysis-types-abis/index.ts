import type { Module } from '@/types/content';
import { nameResolutionAndTypeSystemsTopic } from './nameResolutionAndTypeSystems';
import { dataLayoutAndCallingConventionsTopic } from './dataLayoutAndCallingConventions';

export const compModule07SemanticTypesAbi: Module = {
  id: 'comp-07-semantic-types-abi',
  number: 3,
  title: 'Semantic Analysis, Type Systems & ABI Data Layout',
  subtitle:
    'AST decoration via lexical scope chains & hash-stack symbol tables, One Definition Rule (ODR) linkage, formal typing judgments (Γ ⊢ e : τ), bidirectional type inference, structural/nominal subtyping & variance, monomorphization vs. erasure, struct alignment/padding & niche enums, vtables vs. fat pointers, System V AMD64 vs. ARM64 (AAPCS64) calling conventions, fleet frame pointers, tail calls, and Foreign Function Interface (FFI) ABI safety.',
  prerequisites:
    'comp-01-frontend (Chapter 2: Lexing, Parsing & Typed AST Lowering) and basic C/Rust/assembly intuition.',
  status: 'ready',
  topics: [nameResolutionAndTypeSystemsTopic, dataLayoutAndCallingConventionsTopic],
};
