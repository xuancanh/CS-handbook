import type { Module } from '@/types/content';
import { lightClientsAndIbcTopic } from './lightClientsAndIbc';
import { bridgesAndIntentsTopic } from './bridgesAndIntents';
import { bridgePostmortemsTopic } from './bridgePostmortems';

export const bcModule08BridgesLightClients: Module = {
  id: '08-light-clients-cross-chain-bridges-intents',
  number: 8,
  title: 'Light Clients, Cross-Chain Bridges & Intents',
  subtitle:
    'SPV header verification & Merkle proofs, Ethereum Altair BLS sync committees, ZK consensus light clients, Cosmos IBC packet relaying, bridge trust models, ERC-7683 intents, and Ronin/Wormhole/Nomad forensic postmortems.',
  prerequisites:
    'Chapters 1–7 (Merkle proofs, BLS signatures, consensus finality, rollups & DA).',
  status: 'ready',
  topics: [
    lightClientsAndIbcTopic,
    bridgesAndIntentsTopic,
    bridgePostmortemsTopic,
  ],
};
