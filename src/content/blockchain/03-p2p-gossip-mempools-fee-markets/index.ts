import type { Module } from '@/types/content';
import { p2pDiscoveryAndGossipTopic } from './p2pDiscoveryAndGossip';
import { mempoolsFeesAndRelayTopic } from './mempoolsFeesAndRelay';

export const bcModule03P2pMempoolsFees: Module = {
  id: '03-p2p-gossip-mempools-fee-markets',
  number: 3,
  title: 'P2P Discovery, Gossip, Mempools & Fee Markets',
  subtitle:
    'Kademlia DHT and discv5, libp2p GossipSub v1.1/v1.2, Sybil and Eclipse defenses, mempool DoS/eviction (RBF, CPFP, cluster mempool), EIP-1559 and EIP-4844 multidimensional fee markets, BIP-152 Compact Blocks, and orphan-rate delay physics.',
  prerequisites:
    'Chapters 1–2 (Blocks, Transaction IDs, UTXO/Account Fees, and Nonces).',
  status: 'ready',
  topics: [p2pDiscoveryAndGossipTopic, mempoolsFeesAndRelayTopic],
};
