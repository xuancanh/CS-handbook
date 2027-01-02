import type { Module } from '@/types/content';
import { scientificDebuggingAndBacktracesTopic } from './scientificDebuggingAndBacktraces';
import { observabilityLeaksAndPostmortemsTopic } from './observabilityLeaksAndPostmortems';

export const pfModule08DebuggingTriage: Module = {
  id: '08-debugging-diagnostics-production-triage',
  number: 8,
  title: 'Debugging, Diagnostics & Production Triage',
  subtitle:
    'Scientific debugging & binary bisection, software/hardware breakpoints & watchpoints, reading core-dump backtraces, structured JSON logging with trace IDs, ASan/Valgrind/lsof leak & FD triage, real-world postmortems, and interactive lab.',
  prerequisites:
    'Chapters 5–7 (Memory Models, Error Handling, Buffered I/O & Async Event Loops).',
  status: 'ready',
  topics: [
    scientificDebuggingAndBacktracesTopic,
    observabilityLeaksAndPostmortemsTopic,
  ],
};
