import type { Module } from '@/types/content';
import { hierarchiesSpaceAndPhTopic } from './hierarchiesSpaceAndPh';
import { circuitsAndProofBarriersTopic } from './circuitsAndProofBarriers';

export const tocModule07ComplexityCircuits: Module = {
  id: '07-time-space-hierarchies-circuits',
  number: 7,
  title: 'Time & Space Hierarchies, Circuits & Proof Barriers',
  subtitle:
    'Deterministic TIME/SPACE classes, P/NP/co-NP & Cook–Levin, Time & Space Hierarchy Theorems, Savitch (PSPACE = NPSPACE), L/NL/co-NL (Immerman–Szelepcsényi), Polynomial Hierarchy, Boolean Circuit Complexity (AC^0, NC, P/poly) & Karp–Lipton, and the three proof barriers (Relativization, Natural Proofs, Algebrization).',
  prerequisites:
    'Chapters 4–6 (Turing Machines, Diagonalization, Reductions, and Oracle Turing Machines).',
  status: 'ready',
  topics: [
    hierarchiesSpaceAndPhTopic,
    circuitsAndProofBarriersTopic,
  ],
};
