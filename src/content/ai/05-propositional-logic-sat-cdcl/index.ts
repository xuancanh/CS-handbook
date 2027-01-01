import type { Module } from '@/types/content';
import { propositionalSyntaxTseitinDpllTopic } from './propositionalSyntaxTseitinDpll';
import { cdclImplicationWatchedLiteralsTopic } from './cdclImplicationWatchedLiterals';
import { vsidsPhaseTransitionModernSolversTopic } from './vsidsPhaseTransitionModernSolvers';

export const aiModule05SatCdcl: Module = {
  id: '05-propositional-logic-sat-cdcl',
  number: 5,
  title: 'Propositional Logic, SAT & CDCL Solvers',
  subtitle:
    'Propositional syntax/semantics & resolution soundness, linear Tseitin CNF transformation, DPLL backtracking thrashing, CDCL 1-UIP implication graphs & learned clauses, Two-Watched-Literals cache-friendly BCP, VSIDS + Luby/Glucose LBD restarts, 4.26 3-SAT phase-transition physics, and Kissat/CaDiCaL/MaxSAT tuning.',
  prerequisites:
    'Chapters 1–4 (Rational Agents, Heuristic Search, and Constraint Satisfaction / AC-3).',
  status: 'ready',
  topics: [
    propositionalSyntaxTseitinDpllTopic,
    cdclImplicationWatchedLiteralsTopic,
    vsidsPhaseTransitionModernSolversTopic,
  ],
};
