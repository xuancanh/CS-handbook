import type { Module } from '@/types/content';
import { startupAndBinarySizeTopic } from './startupAndBinarySize';
import { symbolicationAndRolloutsTopic } from './symbolicationAndRollouts';

export const mobModule08StartupRollouts: Module = {
  id: '08-startup-binary-size-crash-rollouts',
  number: 8,
  title: 'Startup, Binary Size, Crash Symbolication & Rollouts',
  subtitle:
    'Cold/warm/hot start optimization (dyld4 launch closures, +load budgets, Android ART, R8, Baseline Profiles), .ipa/.aab binary sizing, ASLR/dSYM/ProGuard symbolication, signals/OOMs/ANRs, and phased rollouts with kill switches.',
  prerequisites:
    'Basic OS process/virtual-memory concepts and familiarity with Chapters 5–7.',
  status: 'ready',
  topics: [startupAndBinarySizeTopic, symbolicationAndRolloutsTopic],
};
