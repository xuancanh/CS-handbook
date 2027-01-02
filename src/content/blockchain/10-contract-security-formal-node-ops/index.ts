import type { Module } from '@/types/content';
import { smartContractVulnerabilitiesTopic } from './smartContractVulnerabilities';
import { formalVerificationAndFuzzingTopic } from './formalVerificationAndFuzzing';
import { nodeOpsAndIndexersTopic } from './nodeOpsAndIndexers';

export const bcModule10SecurityNodeOps: Module = {
  id: '10-contract-security-formal-node-ops',
  number: 10,
  title: 'Smart Contract Security, Formal Methods & Node Ops',
  subtitle:
    'Reentrancy (single, cross-function, read-only) & CEI, flash-loan oracle manipulation & ERC-4626 inflation, EIP-1967 proxy storage collisions, Foundry stateful invariant fuzzing, Certora/Halmos SMT proofs, Erigon/Reth flat-KV & Snap Sync, state expiry, and reorg-safe indexers.',
  prerequisites:
    'Chapters 1–9 (EVM storage & DELEGATECALL, EIP-1153, AMMs, finality, consensus reorgs).',
  status: 'ready',
  topics: [
    smartContractVulnerabilitiesTopic,
    formalVerificationAndFuzzingTopic,
    nodeOpsAndIndexersTopic,
  ],
};
