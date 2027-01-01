import type { Module } from '@/types/content';
import { llmSearchAndPddlLoopsTopic } from './llmSearchAndPddlLoops';
import { verifierMathAlphaGeoProofTopic } from './verifierMathAlphaGeoProof';
import { mapfCbsAndProductionOrToolsTopic } from './mapfCbsAndProductionOrTools';

export const aiModule11NeuroSymbolicMapf: Module = {
  id: '11-neuro-symbolic-llm-planning-mapf',
  number: 11,
  title: 'Neuro-Symbolic Search, Theorem Proving & MAPF',
  subtitle:
    'Bridging System 1 neural priors and System 2 search: Tree-of-Thoughts, execution-guided code MCTS, LLM + formal PDDL translator–planner–validator loops, verifier-guided math search (AlphaGeometry and AlphaProof), Multi-Agent Path Finding (Conflict-Based Search CBS), Nash Equilibria intuition, and production OR-Tools solver SLA observability.',
  prerequisites:
    'Chapters 2–3 (A* Heuristic Search), Chapter 7 (MCTS / AlphaZero PUCT), and Chapter 8 (STRIPS / PDDL / Fast Downward).',
  status: 'ready',
  topics: [
    llmSearchAndPddlLoopsTopic,
    verifierMathAlphaGeoProofTopic,
    mapfCbsAndProductionOrToolsTopic,
  ],
};
