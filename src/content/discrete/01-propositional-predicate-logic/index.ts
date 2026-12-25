import type { Module } from '@/types/content';
import { propositionalLogicCnfTopic } from './propositionalLogicCnf';
import { predicateLogicResolutionTopic } from './predicateLogicResolution';

export const discreteModule01LogicSat: Module = {
  id: 'discrete-01-logic',
  number: 1,
  title: 'Propositional & Predicate Logic, Normal Forms & SAT',
  subtitle:
    'Boolean connectives, material implication & vacuous truth, logical equivalence laws (De Morgan, contrapositive, distributive), Conjunctive & Disjunctive Normal Forms (CNF/DNF), Tseitin equisatisfiable transformation, Boolean Satisfiability (SAT) intuition, First-Order Predicate Logic (quantifier alternation ∀∃ vs. ∃∀), Resolution refutation, and LogicTruthSatLab.',
  prerequisites:
    'None — entry chapter of Discrete Mathematics. Assumes only basic programming intuition (boolean expressions, loops, and functions).',
  status: 'ready',
  topics: [propositionalLogicCnfTopic, predicateLogicResolutionTopic],
};
