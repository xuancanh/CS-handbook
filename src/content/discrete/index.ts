import type { Subject } from '@/types/content';
import { discreteModule01LogicSat } from './01-propositional-predicate-logic';
import { discreteModule02InductionProofs } from './02-proof-techniques-induction';
import { discreteModule03SetsPosetsLattices } from './03-sets-relations-posets-lattices';
import { discreteModule04CombinatoricsGenFunc } from './04-combinatorics-generating-functions';
import { discreteModule05ModularNumberCrt } from './05-modular-number-theory-crt';
import { discreteModule06GraphTheoryMatching } from './06-graph-theory-trees-matchings';
import { discreteModule07RecurrencesAsymptotics } from './07-recurrences-asymptotic-bounds';

export const discreteMathematicsSubject: Subject = {
  id: 'discrete-mathematics',
  title: 'Discrete Mathematics',
  shortTitle: 'Discrete Math',
  description:
    'Complete 7-chapter Graduate & Staff CS foundations course: Propositional/Predicate Logic & DPLL/CDCL SAT, Induction & Structural Proofs, Sets, Relations, Posets & Lattices, Combinatorics & Generating Functions, Modular Number Theory & CRT/Miller–Rabin, Graph Theory, Trees & Bipartite Matchings, and Asymptotic Bounds, Master Theorem & Akra–Bazzi Recurrences.',
  status: 'active',
  modules: [
    discreteModule01LogicSat,
    discreteModule02InductionProofs,
    discreteModule03SetsPosetsLattices,
    discreteModule04CombinatoricsGenFunc,
    discreteModule05ModularNumberCrt,
    discreteModule06GraphTheoryMatching,
    discreteModule07RecurrencesAsymptotics,
  ],
};
