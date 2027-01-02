import type { Module } from '@/types/content';
import { powAndBackboneTopic } from './powAndBackbone';
import { attacksBlockDagAndStratumTopic } from './attacksBlockDagAndStratum';

export const bcModule04NakamotoSelfish: Module = {
  id: '04-nakamoto-pow-security-selfish-mining',
  number: 4,
  title: 'Nakamoto PoW Security & Selfish Mining',
  subtitle:
    'Hashcash PoW and Poisson retargeting, Garay–Kiayias–Leonard backbone bounds, double-spend Markov chains, Eyal–Sirer selfish mining, GHOST/BlockDAG (Kaspa), and Stratum v2.',
  prerequisites:
    'Chapters 1–3 (Hash Pointers, Block Headers, and Orphan-Rate Propagation Delay).',
  status: 'ready',
  topics: [powAndBackboneTopic, attacksBlockDagAndStratumTopic],
};
