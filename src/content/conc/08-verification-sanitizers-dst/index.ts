import type { Module } from '@/types/content';
import { dynamicRaceDetectionAndDisastersTopic } from './dynamicRaceDetectionAndDisasters';
import { dporTlaPlusAndDstTopic } from './dporTlaPlusAndDst';

export const concModule08VerificationDst: Module = {
  id: '08-verification-sanitizers-dst',
  number: 10,
  title: 'Concurrency Verification, Sanitizers & Testing at Scale',
  subtitle:
    'Why stress tests miss rare interleavings: Therac-25, Knight Capital, and kernel CVEs; Fidge–Mattern Vector Clocks, FastTrack O(1) epochs, and Linux lockdep; Dynamic Partial Order Reduction (DPOR) in Rust loom & shuttle, MIRI Tree Borrows, TLA+ temporal invariants, and Deterministic Simulation Testing (FoundationDB, Turmoil, MadSim, Antithesis).',
  prerequisites:
    'Chapters 1–9 (Linearizability, Happens-Before memory orders, AB–BA deadlocks, Transactional Memory Opacity, lock-free ABA & SMR, Elimination/Wait-Free/Durable structures, concurrent indexes, async cancellation, and scheduler preemption).',
  status: 'ready',
  topics: [dynamicRaceDetectionAndDisastersTopic, dporTlaPlusAndDstTopic],
};
