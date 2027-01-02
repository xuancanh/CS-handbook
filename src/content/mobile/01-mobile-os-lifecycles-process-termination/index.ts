import type { Module } from '@/types/content';
import { lifecyclesAndStateMachinesTopic } from './lifecyclesAndStateMachines';
import { jetsamRestorationAndSandboxTopic } from './jetsamRestorationAndSandbox';

export const mobModule01LifecyclesLmkd: Module = {
  id: '01-mobile-os-lifecycles-process-termination',
  number: 1,
  title: 'Mobile OS Lifecycles & Process Termination',
  subtitle:
    'iOS UIScene & Android Activity state machines, LMKD oom_score_adj & PSI kills, XNU Jetsam dirty/clean footprint limits, state restoration under the 1 MB Binder cap, and sandboxed storage directories.',
  prerequisites:
    'Basic familiarity with processes, virtual memory, and SIGKILL (no prior mobile development required).',
  status: 'ready',
  topics: [
    lifecyclesAndStateMachinesTopic,
    jetsamRestorationAndSandboxTopic,
  ],
};
