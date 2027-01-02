import type { Module } from '@/types/content';
import { posFoundationsAndGasperTopic } from './posFoundationsAndGasper';
import { bftPosSlashingAndRestakingTopic } from './bftPosSlashingAndRestaking';

export const bcModule05PosFinality: Module = {
  id: '05-proof-of-stake-economic-finality-restaking',
  number: 5,
  title: 'Proof-of-Stake, Finality & Restaking',
  subtitle:
    'Nothing-at-Stake, Long-Range attacks and Weak Subjectivity, Casper FFG accountable safety, Ethereum Gasper (LMD-GHOST + Casper FFG), CometBFT and Mysticeti DAG-BFT, slashing and inactivity leaks, EigenLayer restaking, and Single-Slot Finality (3SF).',
  prerequisites:
    'Chapters 1–4 (Hash Chains, P2P Gossip, and Probabilistic PoW Security).',
  status: 'ready',
  topics: [posFoundationsAndGasperTopic, bftPosSlashingAndRestakingTopic],
};
