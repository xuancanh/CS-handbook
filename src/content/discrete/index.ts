import type { Subject } from '@/types/content';
import { discreteModule01LogicSat } from './01-propositional-predicate-logic';
import { discreteModule02InductionProofs } from './02-proof-techniques-induction';
import { discreteModule03SetsPosetsLattices } from './03-sets-relations-posets-lattices';
import { discreteModule04CombinatoricsGenFunc } from './04-combinatorics-generating-functions';
import { discreteModule05ModularNumberCrt } from './05-modular-number-theory-crt';
import { discreteModule06GraphTheoryMatching } from './06-graph-theory-trees-matchings';
import { discreteModule07RecurrencesAsymptotics } from './07-recurrences-asymptotic-bounds';
import { discreteModule08AlgebraicFields } from './08-algebraic-structures-finite-fields';
import { discreteModule09ProbabilisticExpanders } from './09-probabilistic-method-extremal-expanders';

export const discreteMathematicsSubject: Subject = {
  id: 'discrete-mathematics',
  title: 'Discrete Mathematics',
  shortTitle: 'Discrete Math',
  description:
    'Complete 9-chapter Graduate & Staff CS foundations course: Propositional/Predicate Logic & DPLL/CDCL SAT, Induction & Structural Proofs, Sets, Relations, Posets & Lattices, Combinatorics & Generating Functions, Modular Number Theory & CRT/Miller–Rabin, Algebraic Structures, Polynomial Rings & Finite Fields (𝔽ₚ, 𝔽₂ₖ), Graph Theory, Trees & Bipartite Matchings, Probabilistic Method, Extremal & Expander Graph Theory, and Asymptotic Bounds, Master Theorem & Akra–Bazzi Recurrences.',
  status: 'active',
  modules: [
    { ...discreteModule01LogicSat, number: 1 },
    { ...discreteModule02InductionProofs, number: 2 },
    { ...discreteModule03SetsPosetsLattices, number: 3 },
    { ...discreteModule04CombinatoricsGenFunc, number: 4 },
    { ...discreteModule05ModularNumberCrt, number: 5 },
    { ...discreteModule08AlgebraicFields, number: 6 },
    { ...discreteModule06GraphTheoryMatching, number: 7 },
    { ...discreteModule09ProbabilisticExpanders, number: 8 },
    { ...discreteModule07RecurrencesAsymptotics, number: 9 },
  ],
};
