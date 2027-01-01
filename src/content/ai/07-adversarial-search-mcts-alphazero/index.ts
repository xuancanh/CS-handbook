import type { Module } from '@/types/content';
import { minimaxExpectiminimaxAlphaBetaTopic } from './minimaxExpectiminimaxAlphaBeta';
import { zobristTranspositionQuiescenceTopic } from './zobristTranspositionQuiescence';
import { mctsUctAlphaZeroMuZeroTopic } from './mctsUctAlphaZeroMuZero';

export const aiModule07AdversarialMcts: Module = {
  id: '07-adversarial-search-mcts-alphazero',
  number: 7,
  title: 'Adversarial Search, Alpha–Beta, MCTS & AlphaZero',
  subtitle:
    'Zero-sum game trees, Minimax & Expectiminimax chance nodes, Alpha–Beta pruning & O(bᵐ/²) move-ordering bounds, O(1) Zobrist hashing & bound-aware Transposition Tables, Quiescence search against the horizon effect, Monte Carlo Tree Search (UCT), and AlphaZero/MuZero (PUCT) neural guidance.',
  prerequisites:
    'Chapters 2–3 (State-Space Search, Iterative Deepening & Heuristic Search).',
  status: 'ready',
  topics: [
    minimaxExpectiminimaxAlphaBetaTopic,
    zobristTranspositionQuiescenceTopic,
    mctsUctAlphaZeroMuZeroTopic,
  ],
};
