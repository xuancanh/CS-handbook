import type { Subject } from '@/types/content';
import { aiModule01AgentsSearch } from './01-rational-agents-uninformed-search';
import { aiModule02InformedAstar } from './02-informed-heuristic-search-astar';
import { aiModule03LocalSearch } from './03-local-search-metaheuristics-cmaes';
import { aiModule04CspAc3 } from './04-constraint-satisfaction-ac3';
import { aiModule05SatCdcl } from './05-propositional-logic-sat-cdcl';
import { aiModule06FolDeduction } from './06-first-order-logic-unification-deduction';
import { aiModule07AdversarialMcts } from './07-adversarial-search-mcts-alphazero';
import { aiModule08PlanningPddl } from './08-automated-planning-strips-pddl-htn';
import { aiModule09BayesNetworks } from './09-bayesian-networks-decision-theory';
import { aiModule10MdpPomdpRl } from './10-mdps-pomdps-tabular-rl';
import { aiModule11NeuroSymbolicMapf } from './11-neuro-symbolic-llm-planning-mapf';

export const artificialIntelligenceSubject: Subject = {
  id: 'artificial-intelligence',
  title: 'Artificial Intelligence',
  shortTitle: 'AI Search & Planning',
  description:
    'Complete 11-chapter Artificial Intelligence course: Rational Agents & Uninformed Search (PEAS, BFS/UCS/DFS/IDS/Bidirectional), Informed Heuristic Search & A* (Admissibility, Consistency, IDA*/SMA*, Pattern Databases, ALT Landmarks & Weighted A*), Local Search & Metaheuristics (Hill Climbing, Simulated Annealing, Tabu/Beam Search & CMA-ES), Constraint Satisfaction & AC-3 Propagation (MRV/LCV, Forward Checking, Treewidth Cutsets & Min-Conflicts), Propositional Logic & CDCL SAT Solvers (Tseitin CNF, 1-UIP Implication Graphs, Two-Watched-Literals, VSIDS & Kissat/MaxSAT), First-Order Logic & Unification (Skolemization, Robinson MGU, Datalog/Prolog, Description Logics & Lean 4/AlphaProof bridges), Adversarial Search (Minimax, Expectiminimax, Alpha-Beta, Zobrist Transposition Tables, MCTS/UCT & AlphaZero/MuZero PUCT), Automated Planning (STRIPS/PDDL, GraphPlan Mutexes, hFF/LM-cut, SATPlan & HTNs), Bayesian Networks & Decision Theory (d-Separation, Variable Elimination, Gibbs MCMC, VPI & Causal do-Calculus), MDPs/POMDPs & Tabular RL (Bellman Contraction, Value/Policy Iteration, Bandits, SARSA, Q-Learning & Dyna-Q), and Neuro-Symbolic Search, Theorem Proving & MAPF (Tree-of-Thoughts, LLM+PDDL Loops, AlphaGeometry, Conflict-Based Search & OR-Tools SLAs).',
  status: 'active',
  modules: [
    { ...aiModule01AgentsSearch, number: 1 },
    { ...aiModule02InformedAstar, number: 2 },
    { ...aiModule03LocalSearch, number: 3 },
    { ...aiModule04CspAc3, number: 4 },
    { ...aiModule05SatCdcl, number: 5 },
    { ...aiModule06FolDeduction, number: 6 },
    { ...aiModule07AdversarialMcts, number: 7 },
    { ...aiModule08PlanningPddl, number: 8 },
    { ...aiModule09BayesNetworks, number: 9 },
    { ...aiModule10MdpPomdpRl, number: 10 },
    { ...aiModule11NeuroSymbolicMapf, number: 11 },
  ],
};
