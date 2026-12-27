import type { Subject } from '@/types/content';
import { archModule01Foundations } from './01-execution-foundations';
import { archModule02Pipelining } from './02-pipelining-hazards';
import { archModule03BranchPrediction } from './03-branch-prediction-speculation';
import { archModule04OutOfOrder } from './04-out-of-order-superscalar';
import { archModule05MemoryHierarchy } from './05-memory-hierarchy-caches';
import { archModule06CoherenceConsistency } from './06-coherence-consistency';
import { archModule11IoPcieCxlDmaIommu } from './11-io-pcie-cxl-dma-iommu';
import { archModule07SimdGpus } from './07-simd-vectors-gpus';
import { archModule08SecurityProfilingSilicon } from './08-security-profiling-silicon';
import { archModule09AiQuantumFrontier } from './09-ai-accelerators-quantum-frontier';
import { archModule10MemoryHardwareSecurity } from './10-memory-safety-hardware-security';

export const computerArchitectureSubject: Subject = {
  id: 'computer-architecture',
  title: 'Computer Architecture',
  shortTitle: 'Computer Architecture',
  description:
    'Complete 11-chapter Graduate & Staff/Principal microarchitecture course: from Fetch–Decode–Execute and Amdahl’s Law through Pipelining, TAGE & Spectre, Out-of-Order Tomasulo/ROB, Caches/DRAM/Rowhammer, MESI & Memory Consistency, I/O Fabrics (PCIe 6.0/CXL 3.x/AXI/DMA/IOMMU), SIMD/GPU/Roofline, Top-Down TMA & Chiplets, AI Accelerators & Quantum Computing (Qubits/Willow QEC), and Memory Corruption (Heartbleed/ROP) & Silicon Defenses (CET/PAC/MTE/CHERI/SEV-SNP/TDX).',
  status: 'active',
  modules: [
    archModule01Foundations,
    archModule02Pipelining,
    archModule03BranchPrediction,
    archModule04OutOfOrder,
    archModule05MemoryHierarchy,
    archModule06CoherenceConsistency,
    { ...archModule11IoPcieCxlDmaIommu, number: 7 },
    { ...archModule07SimdGpus, number: 8 },
    { ...archModule08SecurityProfilingSilicon, number: 9 },
    { ...archModule09AiQuantumFrontier, number: 10 },
    { ...archModule10MemoryHardwareSecurity, number: 11 },
  ],
};
