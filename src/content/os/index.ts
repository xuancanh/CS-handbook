import type { Subject } from '@/types/content';
import { module01Foundations } from './01-foundations';
import { module02ProcessesExecution } from './02-processes-execution';
import { module03CpuScheduling } from './03-cpu-scheduling';
import { module04VirtualMemory } from './04-virtual-memory';
import { module05ThreadsConcurrency } from './05-threads-concurrency';
import { module06StorageFilesystems } from './06-storage-filesystems';
import { module07TrapsSyscallsIo } from './07-traps-syscalls-io';
import { module12DeviceModelSysfsUdevTtyFuse } from './12-device-model-sysfs-udev-tty-fuse';
import { module08ArchitecturesVirtualization } from './08-architectures-virtualization';
import { module11VirtualizationInternals } from './11-virtualization-hypervisors-internals';
import { module09ObservabilityPerformance } from './09-observability-performance';
import { module10ModernIsolationHeterogeneous } from './10-modern-isolation-heterogeneous-os';

export const operatingSystemsSubject: Subject = {
  id: 'operating-systems',
  title: 'Operating Systems',
  shortTitle: 'Operating Systems',
  description:
    'Complete 12-chapter Graduate & Staff/Principal Systems course: from bare-metal foundations through Processes/ELF/IPC, EEVDF Scheduling, 4-Level Virtual Memory & Allocators, Kernel Concurrency/RCU, Crash-Consistent Storage, Hardware Traps/Networking/io_uring, OS Device Model/sysfs/udev/TTY/FUSE, Kernel Architectures/Containers/Cilium, Deep Hardware Virtualization (Popek–Goldberg, VT-x/VMCS/KVM, 2D EPT/VPID, virtio/VFIO/SR-IOV, Live Migration & SEV-SNP/TDX), Production eBPF Observability, and Heterogeneous GPU/CXL & Cross-OS Integrity.',
  status: 'active',
  modules: [
    { ...module01Foundations, number: 1 },
    { ...module02ProcessesExecution, number: 2 },
    { ...module03CpuScheduling, number: 3 },
    { ...module04VirtualMemory, number: 4 },
    { ...module05ThreadsConcurrency, number: 5 },
    { ...module06StorageFilesystems, number: 6 },
    { ...module07TrapsSyscallsIo, number: 7 },
    { ...module12DeviceModelSysfsUdevTtyFuse, number: 8 },
    { ...module08ArchitecturesVirtualization, number: 9 },
    { ...module11VirtualizationInternals, number: 10 },
    { ...module09ObservabilityPerformance, number: 11 },
    { ...module10ModernIsolationHeterogeneous, number: 12 },
  ],
};
