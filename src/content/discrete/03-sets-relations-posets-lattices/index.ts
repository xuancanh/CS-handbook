import type { Module } from '@/types/content';
import { setsFunctionsEquivalenceTopic } from './setsFunctionsEquivalence';
import { posetsTopoSortLatticesTopic } from './posetsTopoSortLattices';

export const discreteModule03SetsPosetsLattices: Module = {
  id: 'discrete-03-sets-posets',
  number: 3,
  title: 'Sets, Relations, Partial Orders (Posets) & Lattices',
  subtitle:
    'Set algebra and Power Set bitmasks, Injections/Surjections/Bijections, Cantor diagonalization (ℕ vs. ℝ), Equivalence Relations and Disjoint-Set Union (Union–Find), Partial Orders (Posets), Hasse diagrams, Kahn/DFS Topological Sort, and Lattices (⊔, ⊓) powering compiler dataflow and Conflict-Free Replicated Data Types (CRDTs).',
  prerequisites:
    'discrete-01-logic & discrete-02-induction (Propositional & Predicate Logic, Contradiction proofs, and Mathematical/Structural Induction).',
  status: 'ready',
  topics: [setsFunctionsEquivalenceTopic, posetsTopoSortLatticesTopic],
};
