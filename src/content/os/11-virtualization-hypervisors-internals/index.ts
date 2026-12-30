import type { Module } from '@/types/content';
import { virtualizationTheoryCpuTopic } from './virtualizationTheoryCpu';
import { memoryIoMigrationSotaTopic } from './memoryIoMigrationSota';

export const module11VirtualizationInternals: Module = {
  id: 'os-11-virtualization-internals',
  number: 10,
  title: 'Hardware Virtualization & Hypervisor Internals',
  subtitle:
    'Deep-dive into virtualization theory and hypervisor internals: Type 1/Type 2/KVM taxonomy, Popek–Goldberg (1974) & x86’s 17 holes, Intel VT-x VMX/VMCS, Linux /dev/kvm KVM_RUN, vCPU LHP & PLE/%st, 24-access 2D EPT walks & VPID, virtio rings vs. VFIO/IOMMU/SR-IOV, Live Migration, Firecracker snapshots, Nested Virtualization, and AMD SEV-SNP / Intel TDX.',
  prerequisites:
    'Chapters 4, 7 & 9 (4-level paging/TLBs, hardware traps/IOMMUs, and kernel architectures).',
  status: 'ready',
  topics: [virtualizationTheoryCpuTopic, memoryIoMigrationSotaTopic],
};
