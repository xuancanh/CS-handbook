import type { Module } from '@/types/content';
import { hardwareSideChannelsTopic } from './hardwareSideChannels';
import { topDownMicroarchAnalysisTopic } from './topDownMicroarchAnalysis';
import { postMooreSiliconTopic } from './postMooreSilicon';
import { ioAndVirtualizationTopic } from './ioAndVirtualization';

export const archModule08SecurityProfilingSilicon: Module = {
  id: '08-security-profiling-silicon',
  number: 8,
  title: 'Hardware Security, Top-Down Profiling & Modern Silicon',
  subtitle:
    'Microarchitectural cache side channels (Flush+Reload, Prime+Probe), Intel CAT & constant-time crypto, Top-Down Microarchitecture Analysis (TMA) triage, post-Moore chiplets/UCIe/CXL.mem/DPUs/RISC-V, and Popek–Goldberg virtualization & IOMMU/DMA I/O isolation.',
  prerequisites:
    'Arch Chapters 1–7 (Pipelines, Branch Prediction, OOO/ROB, Caches/DRAM, Coherence, SIMD & GPUs).',
  status: 'ready',
  topics: [
    hardwareSideChannelsTopic,
    topDownMicroarchAnalysisTopic,
    postMooreSiliconTopic,
    ioAndVirtualizationTopic,
  ],
};
