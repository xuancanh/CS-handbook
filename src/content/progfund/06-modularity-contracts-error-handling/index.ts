import type { Module } from '@/types/content';
import { modularityAndContractsTopic } from './modularityAndContracts';
import { cleanupAndErrorModelsTopic } from './cleanupAndErrorModels';

export const pfModule06ModularityErrors: Module = {
  id: '06-modularity-contracts-error-handling',
  number: 6,
  title: 'Modularity, Contracts & Error Handling',
  subtitle:
    'Module boundaries & opaque handles, preconditions/postconditions/invariants, deterministic LIFO cleanup (defer, Drop, finally, goto cleanup), error codes vs. unwinding exceptions vs. algebraic Result/Option, and interactive cleanup tracer lab.',
  prerequisites:
    'Chapter 5 (Stack vs. Heap, Lifetimes & Ownership).',
  status: 'ready',
  topics: [
    modularityAndContractsTopic,
    cleanupAndErrorModelsTopic,
  ],
};
