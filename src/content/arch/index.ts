import type { Subject } from '@/types/content';
import { archModule01Foundations } from './01-execution-foundations';
import { archModule12ArithmeticMicrocode } from './12-computer-arithmetic-microcode';
import { archModule02Pipelining } from './02-pipelining-hazards';
import { archModule03BranchPrediction } from './03-branch-prediction-speculation';
import { archModule04OutOfOrder } from './04-out-of-order-superscalar';
import { archModule05MemoryHierarchy } from './05-memory-hierarchy-caches';
import { archModule06CoherenceConsistency } from './06-coherence-consistency';
import { archModule11IoPcieCxlDmaIommu } from './11-io-pcie-cxl-dma-iommu';
import { archModule07SimdGpus } from './07-simd-vectors-gpus';
import { archModule08SecurityProfilingSilicon } from './08-security-profiling-silicon';
import { archModule13PowerThermalSoc } from './13-power-thermal-clocking-soc';
import { archModule09AiQuantumFrontier } from './09-ai-accelerators-quantum-frontier';
import { archModule10MemoryHardwareSecurity } from './10-memory-safety-hardware-security';

export const computerArchitectureSubject: Subject = {
  id: 'computer-architecture',
  title: 'Computer Architecture',
  shortTitle: 'Computer Architecture',
  description:
    'Complete 13-chapter Graduate & Staff/Principal microarchitecture course: from Fetch–Decode–Execute and Amdahl’s Law through Computer Arithmetic Hardware & Microcoded Control (Booth/Wallace/SRT/FMA/MSROM/MXFP4), Pipelining, TAGE & Spectre, Out-of-Order Tomasulo/ROB, Caches/DRAM/Rowhammer, MESI & Memory Consistency, I/O Fabrics (PCIe 6.0/CXL 3.x/AXI/DMA/IOMMU), SIMD/GPU/Roofline, Top-Down TMA & Chiplets, Power/Thermal/Clocking & Heterogeneous SoCs (DVFS/EDP/FIVR/RAPL/DLC), AI Accelerators & Quantum Computing (Qubits/Willow QEC), and Memory Corruption (Heartbleed/ROP) & Silicon Defenses (CET/PAC/MTE/CHERI/SEV-SNP/TDX).',
  status: 'active',
  modules: [
    { ...archModule01Foundations, number: 1 },
    { ...archModule12ArithmeticMicrocode, number: 2 },
    { ...archModule02Pipelining, number: 3 },
    { ...archModule03BranchPrediction, number: 4 },
    { ...archModule04OutOfOrder, number: 5 },
    { ...archModule05MemoryHierarchy, number: 6 },
    { ...archModule06CoherenceConsistency, number: 7 },
    { ...archModule11IoPcieCxlDmaIommu, number: 8 },
    { ...archModule07SimdGpus, number: 9 },
    { ...archModule08SecurityProfilingSilicon, number: 10 },
    { ...archModule13PowerThermalSoc, number: 11 },
    { ...archModule09AiQuantumFrontier, number: 12 },
    { ...archModule10MemoryHardwareSecurity, number: 13 },
  ],
};
