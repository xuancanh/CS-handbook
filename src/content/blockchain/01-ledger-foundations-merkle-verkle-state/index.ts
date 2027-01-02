import type { Module } from '@/types/content';
import { hashPointersAndMerkleTopic } from './hashPointersAndMerkle';
import { stateTriesAndVerkleTopic } from './stateTriesAndVerkle';

export const bcModule01LedgerMerkle: Module = {
  id: '01-ledger-foundations-merkle-verkle-state',
  number: 1,
  title: 'Ledger Foundations, Merkle Proofs & Verkle State',
  subtitle:
    'Hash pointers and double-spending, collision and binding invariants, Bitcoin SPV Merkle proofs and domain separation, Ethereum MPT, Solana AccountsDB, Verkle Trees, and EIP-7864 unified binary tries.',
  prerequisites:
    'None — completely self-contained from first principles (basic binary/hex literacy helps).',
  status: 'ready',
  topics: [hashPointersAndMerkleTopic, stateTriesAndVerkleTopic],
};
