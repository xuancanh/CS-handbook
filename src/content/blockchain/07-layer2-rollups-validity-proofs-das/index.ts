import type { Module } from '@/types/content';
import { channelsAndOptimisticRollupsTopic } from './channelsAndOptimisticRollups';
import { zkRollupsAndZkVmsTopic } from './zkRollupsAndZkVms';
import { dataAvailabilitySamplingTopic } from './dataAvailabilitySampling';

export const bcModule07RollupsDas: Module = {
  id: '07-layer2-rollups-validity-proofs-das',
  number: 7,
  title: 'Layer 2 Rollups, Validity Proofs & Data Availability',
  subtitle:
    'Lightning Network HTLC payment channels, Optimistic Rollups with O(log N) bisection fraud proofs and BoLD, ZK-Rollups, Type 1–4 zkEVMs vs. SP1/RISC Zero zkVMs, KZG erasure coding, EIP-4844 blobs, PeerDAS, Celestia, and EigenDA.',
  prerequisites:
    'Chapters 1–6 (Hash/Merkle proofs, consensus finality, EVM execution & gas metering).',
  status: 'ready',
  topics: [
    channelsAndOptimisticRollupsTopic,
    zkRollupsAndZkVmsTopic,
    dataAvailabilitySamplingTopic,
  ],
};
