import type { Module } from '@/types/content';
import { ioFoundationsAndFabricsTopic } from './ioFoundationsAndFabrics';
import { interruptsDmaAndIommuTopic } from './interruptsDmaAndIommu';
import { sotaFabricsAndProductionIoTopic } from './sotaFabricsAndProductionIo';

export const archModule11IoPcieCxlDmaIommu: Module = {
  id: '11-io-pcie-cxl-dma-iommu',
  number: 8,
  title: 'I/O Architecture, High-Speed Fabrics (PCIe / CXL / AXI), Interrupt Routing & DMA/IOMMU',
  subtitle:
    'MMIO vs. Port I/O & DMA intuition, producer–consumer posted-write ordering (dma_wmb()), AMBA AXI/CHI & PCIe TLP/DLLP credits, APIC/GICv3/MSI-X & scatter-gather rings, Intel DDIO "Leaky DMA" & IOMMU/IOTLB/ATS-PRI, PCIe 6.0 PAM4 Flits, CXL 3.x & UALink/NVLink-C2C, and Staff production forensics.',
  prerequisites:
    'Chapters 1–7 (ISA, Arithmetic Hardware, Pipelines, Virtual Memory & Page Walks, Caches/DRAM, Cache Coherence & Memory Consistency).',
  status: 'ready',
  topics: [
    ioFoundationsAndFabricsTopic,
    interruptsDmaAndIommuTopic,
    sotaFabricsAndProductionIoTopic,
  ],
};
