import type { Subject } from '@/types/content';
import { tocModule01RegularDfaNfa } from './01-languages-dfa-nfa-regex';
import { tocModule02MyhillBuchi } from './02-myhill-nerode-minimization-buchi';
import { tocModule03CfgPdaRedos } from './03-cfg-pda-parsing-redos';
import { tocModule04TuringChomsky } from './04-turing-machines-chomsky-hierarchy';
import { tocModule05DecidabilityRice } from './05-decidability-reductions-rice-pcp';
import { tocModule06KleeneKolmogorov } from './06-recursion-theorem-incompleteness-kolmogorov';
import { tocModule07ComplexityCircuits } from './07-time-space-hierarchies-circuits';
import { tocModule08IpBqpComm } from './08-interactive-quantum-communication-complexity';

export const theoryOfComputationSubject: Subject = {
  id: 'theory-of-computation',
  title: 'Theory of Computation',
  shortTitle: 'Computation',
  description:
    'Complete 8-chapter Theory of Computation course: Formal Languages, DFAs, NFAs, Rabin–Scott Subset Construction & Kleene Equivalence; Regular Pumping Lemma, Myhill–Nerode Theorem, Hopcroft Minimization & Büchi Automata for LTL; Context-Free Grammars, CNF, CYK/Earley Parsing, DPDAs/NPDAs, CFL Limits & ReDoS/Parser Differentials; Turing Machine Models, Church–Turing Equivalence, Busy Beaver (including the 2024 BB(5) Coq/Rocq proof), LBAs & the Chomsky Hierarchy; Decidability, Cantor Diagonalization, Mapping Reductions, Rice’s Theorem & PCP; Kleene’s Recursion Theorem, Gödel Incompleteness, Oracle TMs, Turing Degrees, Kolmogorov Complexity & Chaitin’s Omega; Time/Space Hierarchies, Savitch & Immerman–Szelepcsényi, Polynomial Hierarchy, Circuit Complexity (AC^0, NC, P/poly) & Proof Barriers; and Randomized, Interactive (IP = PSPACE, PCP), Counting (#P, Toda), Quantum (BQP, QMA, Raz–Tal), Communication Complexity & ZK-STARK/zkVM Case Studies.',
  status: 'active',
  modules: [
    { ...tocModule01RegularDfaNfa, number: 1 },
    { ...tocModule02MyhillBuchi, number: 2 },
    { ...tocModule03CfgPdaRedos, number: 3 },
    { ...tocModule04TuringChomsky, number: 4 },
    { ...tocModule05DecidabilityRice, number: 5 },
    { ...tocModule06KleeneKolmogorov, number: 6 },
    { ...tocModule07ComplexityCircuits, number: 7 },
    { ...tocModule08IpBqpComm, number: 8 },
  ],
};
