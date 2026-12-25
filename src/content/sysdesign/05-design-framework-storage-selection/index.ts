import type { Module } from '@/types/content';
import { designFrameworkAndBuildingBlocksTopic } from './designFrameworkAndBuildingBlocks';
import { storageEngineSelectionMatrixTopic } from './storageEngineSelectionMatrix';

export const sysdModule05FoundationsStorage: Module = {
  id: 'sysd-05-foundations-storage',
  number: 1,
  title: 'System Design Framework, Building Blocks & Storage Selection',
  subtitle:
    'Master the structured 7-step Staff/Principal design loop (Requirements → Scale BOE → Core APIs → Data Model → Architecture → Deep Dives → Failure Modes), trace packets through DNS, Anycast, CDN, Reverse Proxies, L4/L7 Load Balancers, Stateless Compute Tiers, Caches, and Read Replicas, and apply the RUM Conjecture & 7-Family Storage Engine Selection Matrix.',
  prerequisites:
    'None — root chapter of the System Design track; basic programming, SQL, and HTTP/TCP intuition helps.',
  status: 'ready',
  topics: [designFrameworkAndBuildingBlocksTopic, storageEngineSelectionMatrixTopic],
};
