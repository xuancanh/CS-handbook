import type { Module } from '@/types/content';
import { flashBoysAndMevTopic } from './flashBoysAndMev';
import { pbsAndOfaTopic } from './pbsAndOfa';
import { encryptedMempoolsAndBatchDexsTopic } from './encryptedMempoolsAndBatchDexs';

export const bcModule09MevPbsEconomics: Module = {
  id: '09-mev-pbs-lvr-protocol-economics',
  number: 9,
  title: 'MEV, PBS, LVR & Protocol Economics',
  subtitle:
    'Flash Boys 2.0 & Priority Gas Auctions, constant-product AMM math, sandwich attacks & slippage guards, Loss-Versus-Rebalancing (LVR), Proposer-Builder Separation (MEV-Boost & ePBS), OFAs, FOCIL, encrypted mempools, CoW Swap batch auctions, and Uniswap v4 hooks.',
  prerequisites:
    'Chapters 1–8 (Mempools, block production, EIP-1153 transient storage, AMM intuition, finality).',
  status: 'ready',
  topics: [
    flashBoysAndMevTopic,
    pbsAndOfaTopic,
    encryptedMempoolsAndBatchDexsTopic,
  ],
};
