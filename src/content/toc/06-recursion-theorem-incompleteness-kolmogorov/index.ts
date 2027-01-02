import type { Module } from '@/types/content';
import { kleeneRecursionAndIncompletenessTopic } from './kleeneRecursionAndIncompleteness';
import { oraclesDegreesKolmogorovTopic } from './oraclesDegreesKolmogorov';

export const tocModule06KleeneKolmogorov: Module = {
  id: '06-recursion-theorem-incompleteness-kolmogorov',
  number: 6,
  title: 'Recursion Theorem, Incompleteness & Kolmogorov Complexity',
  subtitle:
    'Kleene’s Fixed-Point / Recursion Theorem (quines and 4-line undecidability proofs), Gödel’s First Incompleteness Theorem via computability, Oracle TMs, Turing jumps & degrees, Kolmogorov complexity K(x), incompressibility bounds, Berry’s paradox, and Chaitin’s halting probability Omega.',
  prerequisites:
    'Chapter 5 (Decidability, Universal Turing Machines, Diagonalization, and A_TM / HALT_TM Undecidability).',
  status: 'ready',
  topics: [
    kleeneRecursionAndIncompletenessTopic,
    oraclesDegreesKolmogorovTopic,
  ],
};
