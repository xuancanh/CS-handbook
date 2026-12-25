import type { Module } from '@/types/content';
import { classicalSchedulingTopic } from './classicalScheduling';
import { priorityAndRealtimeTopic } from './priorityAndRealtime';
import { modernSchedulersTopic } from './modernSchedulers';

export const module03CpuScheduling: Module = {
  id: '03-cpu-scheduling',
  number: 3,
  title: 'CPU Scheduling',
  subtitle:
    'Scheduling metrics & convoy effects, SJF/SRTF optimality proofs, MLFQ, Mars Pathfinder priority inversion & PIP/PCP, Liu & Layland RMS/EDF & SCHED_DEADLINE, Linux 6.6+ EEVDF internals, PELT/NUMA, Linux 6.12 sched_ext, and microsecond datacenter schedulers.',
  prerequisites: 'Chapters 1 & 2 (OS Foundations, Processes, Ready Queue, Timer Interrupts & Context Switching).',
  status: 'ready',
  topics: [
    classicalSchedulingTopic,
    priorityAndRealtimeTopic,
    modernSchedulersTopic,
  ],
};
