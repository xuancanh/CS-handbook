import type { Module } from '@/types/content';
import { transactionalMemoryAndOpacityTopic } from './transactionalMemoryAndOpacity';
import { htmAbortsTaaAndProductionTopic } from './htmAbortsTaaAndProduction';

export const concModule09TransactionalMemory: Module = {
  id: '09-transactional-memory-stm-htm',
  number: 4,
  title: 'Transactional Memory (STM, HTM) & Opacity',
  subtitle:
    'From non-composable AB–BA locks and Guerraoui–Kapalka Opacity / privatization safety to TL2 & TinySTM version-clocks, Intel TSX / ARM TME L1d tracking, capacity/lemming aborts, Hybrid TM, CVE-2019-11135 (TAA), and perf stat abort profiling.',
  prerequisites:
    'Chapters 1–3 (Linearizability, Consensus Hierarchy, Happens-Before, store buffers, cache-line RFO bouncing, and AB–BA lock composition failures).',
  status: 'ready',
  topics: [
    transactionalMemoryAndOpacityTopic,
    htmAbortsTaaAndProductionTopic,
  ],
};
