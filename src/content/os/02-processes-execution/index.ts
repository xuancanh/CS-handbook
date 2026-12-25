import type { Module } from '@/types/content';
import { processesAndFdsTopic } from './processesAndFds';
import { statesAndContextSwitchTopic } from './statesAndContextSwitch';
import { interprocessCommunicationTopic } from './interprocessCommunication';
import { elfAndDynamicLinkingTopic } from './elfAndDynamicLinking';

export const module02ProcessesExecution: Module = {
  id: '02-processes-and-execution',
  number: 2,
  title: 'Processes, Execution & IPC',
  subtitle:
    'Program vs. process, address spaces, fork/exec/clone3/posix_spawn, 3-level file descriptors, thread groups & pidfd, x86-64 context switching, deep Unix sockets/SCM_RIGHTS & lock-free IPC rings, and ELF64 dynamic linking & RELRO hardening.',
  prerequisites:
    'Chapter 1 (CPU, RAM, Disk, User/Kernel Mode, System Calls, Faults, and Timer Interrupts).',
  status: 'ready',
  topics: [
    processesAndFdsTopic,
    statesAndContextSwitchTopic,
    interprocessCommunicationTopic,
    elfAndDynamicLinkingTopic,
  ],
};
