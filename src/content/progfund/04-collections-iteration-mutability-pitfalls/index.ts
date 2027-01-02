import type { Module } from '@/types/content';
import { arraysSlicesMapsSetsTopic } from './arraysSlicesMapsSets';
import { copyingInvalidationHashKeysTopic } from './copyingInvalidationHashKeys';

export const pfModule04CollectionsMutability: Module = {
  id: '04-collections-iteration-mutability-pitfalls',
  number: 4,
  title: 'Collections, Iteration & Mutability Pitfalls',
  subtitle:
    'Contiguous arrays, slice-header aliasing and reallocation, hash-map & set Eq/Hash contracts, cache locality, shallow vs. deep copy, iterator invalidation, mutable hash-key ghost entries, and modern SwissTable maps.',
  prerequisites: 'Chapters 1–3 (Memory layout, loop invariants, pass-by-sharing, and reference semantics).',
  status: 'ready',
  topics: [arraysSlicesMapsSetsTopic, copyingInvalidationHashKeysTopic],
};
