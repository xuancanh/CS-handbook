import type { Module } from '@/types/content';
import { evmArchitectureAndGasTopic } from './evmArchitectureAndGas';
import { svmSealevelAndMoveTopic } from './svmSealevelAndMove';
import { accountAbstractionTopic } from './accountAbstraction';

export const bcModule06ContractVmsGas: Module = {
  id: '06-smart-contract-vms-evm-svm-move-gas',
  number: 6,
  title: 'Smart Contract VMs: EVM, SVM, Move & Gas Metering',
  subtitle:
    'Deterministic execution and halting-problem DoS bounds, EVM opcodes & EIP-2929 cold/warm state pricing, quadratic memory, gas-griefing defenses, Solana Sealevel parallel locks & eBPF, Move linear resources, Block-STM, and EIP-4337/7702 Account Abstraction.',
  prerequisites:
    'Chapters 1–5 (Cryptography, Merkle trees, consensus finality, accounts/UTXOs, and P2P mempools).',
  status: 'ready',
  topics: [
    evmArchitectureAndGasTopic,
    svmSealevelAndMoveTopic,
    accountAbstractionTopic,
  ],
};
