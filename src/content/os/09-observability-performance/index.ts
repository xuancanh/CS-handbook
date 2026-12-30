import type { Module } from '@/types/content';
import { performanceMethodologyTopic } from './performanceMethodology';
import { ebpfAndDynamicTracingTopic } from './ebpfAndDynamicTracing';
import { kernelForensicsAndSanitizersTopic } from './kernelForensicsAndSanitizers';

export const module09ObservabilityPerformance: Module = {
  id: '09-observability-performance',
  number: 11,
  title: 'Production Observability, eBPF & Performance Methodology',
  subtitle:
    'Staff/Principal capstone: USE method & queueing latency knees, wall-clock/PSI/PMU triage, tracepoints/fentry/kprobes/uprobes, eBPF CO-RE/Verifier/JIT/ringbuf, Kernel Oops/kdump forensics, Lockdep/KASAN/KCSAN, and OOM/lockup/RCU/NUMA failure playbooks.',
  prerequisites:
    'Chapters 1–10 (Processes, Scheduling, Virtual Memory, Concurrency & RCU, File Systems, Traps & I/O, Device Model/TTY/FUSE, Architectures & Containers, Hardware Virtualization).',
  status: 'ready',
  topics: [
    performanceMethodologyTopic,
    ebpfAndDynamicTracingTopic,
    kernelForensicsAndSanitizersTopic,
  ],
};
