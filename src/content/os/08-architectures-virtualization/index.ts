import type { Module } from '@/types/content';
import { kernelArchitecturesTopic } from './kernelArchitectures';
import { virtualizationAndMicrovmsTopic } from './virtualizationAndMicrovms';
import { namespacesCgroupsSecurityTopic } from './namespacesCgroupsSecurity';
import { containerStorageAndNetworkingTopic } from './containerStorageAndNetworking';

export const module08ArchitecturesVirtualization: Module = {
  id: '08-architectures-virtualization',
  number: 9,
  title: 'Kernel Architectures, Virtualization & Containers',
  subtitle:
    'System-wide synthesis once every subsystem is mastered: Monolithic vs. Microkernel vs. Kernel-Bypass, TCB & IOMMU, copy-vs-remap TLB math, Hypervisor/MicroVM architectural boundaries (bridging to Ch 10), cgroup v2, OverlayFS, and Cilium eBPF networking.',
  prerequisites: 'Chapters 1–8.',
  status: 'ready',
  topics: [
    kernelArchitecturesTopic,
    virtualizationAndMicrovmsTopic,
    namespacesCgroupsSecurityTopic,
    containerStorageAndNetworkingTopic,
  ],
};
