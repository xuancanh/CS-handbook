import type { Module } from '@/types/content';
import { separationLogicAndFrameRuleTopic } from './separationLogicAndFrameRule';
import { concurrentIrisAndProductionVerifyTopic } from './concurrentIrisAndProductionVerify';

export const formalModule06SepLogicIris: Module = {
  id: 'formal-06-sep-logic-iris',
  number: 5,
  title: 'Separation Logic, Heap Ownership & Concurrent Separation Logic (Iris)',
  subtitle:
    'Partial-heaplet ownership (⊎), Separating Conjunction (*), Magic Wand (-*), Reynolds/O’Hearn Frame Rule soundness, Concurrent Separation Logic (CSL), Meta Infer Bi-Abduction, Fractional Permissions, Iris ghost state, RustBelt/Tree Borrows/Verus SOTA, and SeparationLogicFrameLab.',
  prerequisites:
    'formal-04-logic-transitions (Ch 1: Logic & Transition Invariants) and formal-03-smt-z3 (Ch 4: Hoare Logic, Weakest Preconditions & SMT Arrays).',
  status: 'ready',
  topics: [separationLogicAndFrameRuleTopic, concurrentIrisAndProductionVerifyTopic],
};
