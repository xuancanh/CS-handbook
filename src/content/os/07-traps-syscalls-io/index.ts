import type { Module } from '@/types/content';
import { syscallBoundarySecurityTopic } from './syscallBoundarySecurity';
import { trapAndBootInternalsTopic } from './trapAndBootInternals';
import { interruptsDmaClocksTopic } from './interruptsDmaClocks';
import { osNetworkingStackTopic } from './osNetworkingStack';
import { asyncIoAndZeroCopyTopic } from './asyncIoAndZeroCopy';

export const module07TrapsSyscallsIo: Module = {
  id: '07-traps-syscalls-io',
  number: 7,
  title: 'Hardware Traps, Syscall Security & Async I/O',
  subtitle:
    'Deep systems internals placed after Processes, Virtual Memory, Concurrency, and File Systems: multi-ISA rings, TOCTOU double-fetch defense, IDT/TSS/KPTI, DMA/IOMMU, OS networking/sockets/eBPF/epoll, and io_uring.',
  prerequisites: 'Chapters 2–6 (Processes, Virtual Memory, Concurrency, and File Systems).',
  status: 'ready',
  topics: [
    syscallBoundarySecurityTopic,
    trapAndBootInternalsTopic,
    interruptsDmaClocksTopic,
    osNetworkingStackTopic,
    asyncIoAndZeroCopyTopic,
  ],
};
