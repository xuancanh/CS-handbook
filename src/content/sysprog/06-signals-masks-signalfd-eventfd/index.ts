import type { Module } from '@/types/content';
import { signalsAndSafetyTopic } from './signalsAndSafety';
import { unifiedEventDescriptorsTopic } from './unifiedEventDescriptors';

export const sysprogModule06SignalsEventfd: Module = {
  id: '06-signals-masks-signalfd-eventfd',
  number: 6,
  title: 'Signals, Signal Masks, Async-Signal-Safety & Unified Event Descriptors',
  subtitle:
    'Standard bitmask coalescing vs. sigqueue real-time signals, sigaction vs. deprecated signal(), race-free pthread_sigmask & ppoll, async-signal-safe syscalls & re-entrancy deadlocks, the self-pipe trick, and signalfd/eventfd/timerfd epoll unification.',
  prerequisites:
    'Chapter 5 (Process Lifecycle, Pipelines, Sessions & Job Control).',
  status: 'ready',
  topics: [signalsAndSafetyTopic, unifiedEventDescriptorsTopic],
};
