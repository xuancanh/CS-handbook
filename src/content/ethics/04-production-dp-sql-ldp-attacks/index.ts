import type { Module } from '@/types/content';
import { ldpShuffleContinualTopic } from './ldpShuffleContinual';
import { dpSqlMironovPrioOpsTopic } from './dpSqlMironovPrioOps';

export const ethicsModule04ProductionDpAttacks: Module = {
  id: '04-production-dp-sql-ldp-attacks',
  number: 4,
  title: 'Production Differential Privacy, DP-SQL & Implementation Attacks',
  subtitle:
    'Central vs. Local DP trust models, Shuffle-model privacy amplification, Binary-Tree continual observation and user-level bounds, Tumult Analytics, Google DP, and Chorus DP-SQL with tau-thresholding, Mironov floating-point LSB attacks and discrete fixes, Prio/DAP, and budget exhaustion ops.',
  prerequisites:
    'Chapter 3 (Differential Privacy Foundations, Laplace/Gaussian Mechanisms & Privacy Composition).',
  status: 'ready',
  topics: [
    ldpShuffleContinualTopic,
    dpSqlMironovPrioOpsTopic,
  ],
};
