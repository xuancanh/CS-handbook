import type { Module } from '@/types/content';
import { stackHeapAndLifetimesTopic } from './stackHeapAndLifetimes';
import { reclamationModelsAndOwnershipTopic } from './reclamationModelsAndOwnership';

export const pfModule05MemoryModels: Module = {
  id: '05-memory-models-heap-pointers-gc-ownership',
  number: 5,
  title: 'Memory Models: Heap, Pointers, GC & Ownership',
  subtitle:
    'Stack frames vs. heap allocations, pointer aliasing, dangling pointers & Use-After-Free, double-free traces, manual free vs. Tracing GC vs. Reference Counting vs. RAII/Ownership, interactive sandbox lab, and 2024–2026 SOTA.',
  prerequisites:
    'Chapters 1–4 (Values, Types, Control Flow, Functions, Call Stack Basics). Zero prior systems or OS knowledge required.',
  status: 'ready',
  topics: [
    stackHeapAndLifetimesTopic,
    reclamationModelsAndOwnershipTopic,
  ],
};
