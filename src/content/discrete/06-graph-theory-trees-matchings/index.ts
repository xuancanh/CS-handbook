import type { Module } from '@/types/content';
import { graphsEulerTreesTopic } from './graphsEulerTrees';
import { planarityColoringMatchingTopic } from './planarityColoringMatching';

export const discreteModule06GraphTheoryMatching: Module = {
  id: 'discrete-06-graphs',
  number: 7,
  title: 'Graph Theory, Trees, Planarity, Coloring & Matchings',
  subtitle:
    'Graph vocabulary, isomorphism & Handshaking Lemma, Eulerian (Hierholzer) vs. Hamiltonian (NP-complete) tours, Trees (|E| = |V| − 1, Prüfer bijections & Cayley nⁿ⁻²), Planarity (V − E + F = 2, K₅ & K₃,₃ Kuratowski obstructions), Chromatic coloring & 4-Color Kempe intuition, Hall’s Marriage Theorem, König duality, and interactive Graph Coloring & Matching Lab.',
  prerequisites:
    'discrete-02-induction, discrete-03-sets-posets, and discrete-04-combinatorics — Mathematical/Structural Induction, Bijections & Partial Orders, and Enumerative Combinatorics / Pigeonhole Principle.',
  status: 'ready',
  topics: [graphsEulerTreesTopic, planarityColoringMatchingTopic],
};
