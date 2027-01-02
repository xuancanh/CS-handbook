import type { Module } from '@/types/content';
import { utxoAndScriptTopic } from './utxoAndScript';
import { accountsAndParallelStateTopic } from './accountsAndParallelState';

export const bcModule02UtxoAccountMove: Module = {
  id: '02-utxo-account-resource-state-machines',
  number: 2,
  title: 'UTXO, Account & Resource State Machines',
  subtitle:
    'UTXO digital cash bills (Bitcoin Script, SegWit, Taproot, MAST, EUTXO) vs. Account nonces, reentrancy, and state bloat vs. Move linear resources, Sui owned objects, and Solana Sealevel RW account locks.',
  prerequisites:
    'Chapter 1 (Hash Pointers, Merkle Roots, and Authenticated State Tries).',
  status: 'ready',
  topics: [utxoAndScriptTopic, accountsAndParallelStateTopic],
};
