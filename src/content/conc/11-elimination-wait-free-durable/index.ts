import type { Module } from '@/types/content';
import { eliminationAndWaitFreeConstructionsTopic } from './eliminationAndWaitFreeConstructions';
import { durableLinearizabilityAndSotaTopic } from './durableLinearizabilityAndSota';

export const concModule11EliminationWaitFreeDurable: Module = {
  id: '11-elimination-wait-free-durable',
  number: 6,
  title: 'Elimination, Wait-Free Design & Durable Linearizability',
  subtitle:
    'Bypassing single-CAS hotspot collapse and guaranteeing bounded crash-consistent execution: Combining Trees & Elimination Backoff Stacks (Hendler–Shavit–Yerushalmi), Multi-Word K-CAS (MCAS), Kogan–Petrank Fast-Path/Slow-Path wait-freedom without array thrashing, Durable vs. Buffered Durable Linearizability (Izraelevitz–Mendes–Scott), Link-and-Persist clwb/sfence ordering, SOFT & Recipe, CXL.mem persistency, and perf stat / PMTest / Witcher diagnostics.',
  prerequisites:
    'Chapters 1–5 (Linearizability, Wait-Free vs. Lock-Free progress, CAS Consensus Number ∞, x86-TSO/ARM64 memory orders, 64 B cache-line RFO bouncing, Transactional Memory, Treiber Stack, Harris Lists, and Hazard Pointers / EBR).',
  status: 'ready',
  topics: [
    eliminationAndWaitFreeConstructionsTopic,
    durableLinearizabilityAndSotaTopic,
  ],
};
