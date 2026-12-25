import type { Module } from '@/types/content';
import { hashFunctionsAndChainingTopic } from './hashFunctionsAndChaining';
import { openAddressingAndRehashingTopic } from './openAddressingAndRehashing';

export const dsModule08HashBasics: Module = {
  id: 'ds-08-hash-basics',
  number: 3,
  title: 'Core Hash Tables, Hash Functions & Collision Resolution',
  subtitle:
    'Direct-Address Tables vs. Hash Maps, Division mod prime, Knuth Multiplicative Fibonacci hashing, FNV-1a & Polynomial Rolling String hashes, Pigeonhole & Birthday Paradox bounds, Separate Chaining vs. Open Addressing (Linear, Quadratic, Double Hashing), Tombstones vs. Backward-Shift deletion, and amortized rehashing with production SOTA engines.',
  prerequisites:
    'ds-07-linear-basics: Contiguous dynamic arrays, singly/doubly linked lists, and amortized array resizing.',
  status: 'ready',
  topics: [hashFunctionsAndChainingTopic, openAddressingAndRehashingTopic],
};
