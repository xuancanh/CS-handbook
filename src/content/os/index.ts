import type { Subject } from '@/types/content';
import { module01Foundations } from './01-foundations';
import { module02ProcessesExecution } from './02-processes-execution';
import { module03CpuScheduling } from './03-cpu-scheduling';
import { module04VirtualMemory } from './04-virtual-memory';
import { module05ThreadsConcurrency } from './05-threads-concurrency';
import { module06StorageFilesystems } from './06-storage-filesystems';
import { module07TrapsSyscallsIo } from './07-traps-syscalls-io';
import { module08ArchitecturesVirtualization } from './08-architectures-virtualization';
import { module09ObservabilityPerformance } from './09-observability-performance';
import { module10ModernIsolationHeterogeneous } from './10-modern-isolation-heterogeneous-os';

export const operatingSystemsSubject: Subject = {
  id: 'operating-systems',
  title: 'Operating Systems',
  shortTitle: 'Operating Systems',
  description:
    'Complete 10-chapter Graduate & Staff/Principal Systems course: from bare-metal foundations through Processes/ELF/IPC, EEVDF Scheduling, 4-Level Virtual Memory & Allocators, Kernel Concurrency/RCU, Crash-Consistent Storage, Hardware Traps/Networking/io_uring, Virtualization/Cilium, Production eBPF Observability, and Heterogeneous GPU/CXL, CrowdStrike/Wasm Sandboxing & Cross-OS (NT/XNU) Integrity.',
  status: 'active',
  modules: [
    module01Foundations,
    module02ProcessesExecution,
    module03CpuScheduling,
    module04VirtualMemory,
    module05ThreadsConcurrency,
    module06StorageFilesystems,
    module07TrapsSyscallsIo,
    module08ArchitecturesVirtualization,
    module09ObservabilityPerformance,
    module10ModernIsolationHeterogeneous,
  ],
};
