import type { Module } from '@/types/content';
import { turingMachineModelsTopic } from './turingMachineModels';
import { churchTuringAndEquivalenceTopic } from './churchTuringAndEquivalence';
import { chomskyHierarchyAndLbaTopic } from './chomskyHierarchyAndLba';

export const tocModule04TuringChomsky: Module = {
  id: '04-turing-machines-chomsky-hierarchy',
  number: 4,
  title: 'Turing Machines & the Chomsky Hierarchy',
  subtitle:
    'Single-tape vs. multi-tape DTMs, NTMs, Universal Turing Machines, Enumerators with dovetailing, equivalence with untyped λ-calculus and μ-recursive functions, Busy Beaver uncomputability (including the 2024 BB(5) Coq/Rocq proof), Linear Bounded Automata, and the full Chomsky Hierarchy (Types 3, 2, 1, 0).',
  prerequisites: 'Chapters 1–3 (DFAs, NFAs, CFGs, PDAs, and pumping arguments).',
  status: 'ready',
  topics: [
    turingMachineModelsTopic,
    churchTuringAndEquivalenceTopic,
    chomskyHierarchyAndLbaTopic,
  ],
};
