import type { Module } from '@/types/content';
import { stripsPddlProgressionRegressionTopic } from './stripsPddlProgressionRegression';
import { graphplanDeleteRelaxationSatplanTopic } from './graphplanDeleteRelaxationSatplan';
import { htnTemporalNeuroSymbolicPlanningTopic } from './htnTemporalNeuroSymbolicPlanning';

export const aiModule08PlanningPddl: Module = {
  id: '08-automated-planning-strips-pddl-htn',
  number: 8,
  title: 'Automated Planning: STRIPS, PDDL, GraphPlan & HTNs',
  subtitle:
    'Classical STRIPS/ADL/PDDL preconditions & delete effects, grounding blowup, forward progression vs. backward regression preimages, GraphPlan & the 5 mutex invariants, delete-relaxation heuristics (hmax, hadd, hFF & LM-cut landmarks), SATPlan compilation, Hierarchical Task Networks (HTNs), and PDDL 2.1 temporal/resource factory scheduling + 2024–2026 LLM+PDDL bridges.',
  prerequisites:
    'Chapters 3, 5, and 6 (Heuristic Search A*, CDCL SAT Solvers & First-Order Predicates).',
  status: 'ready',
  topics: [
    stripsPddlProgressionRegressionTopic,
    graphplanDeleteRelaxationSatplanTopic,
    htnTemporalNeuroSymbolicPlanningTopic,
  ],
};
