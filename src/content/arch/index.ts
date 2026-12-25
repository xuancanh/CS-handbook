import type { Subject } from '@/types/content';
import { archModule01Foundations } from './01-execution-foundations';
import { archModule02Pipelining } from './02-pipelining-hazards';
import { archModule03BranchPrediction } from './03-branch-prediction-speculation';
import { archModule04OutOfOrder } from './04-out-of-order-superscalar';
import { archModule05MemoryHierarchy } from './05-memory-hierarchy-caches';
import { archModule06CoherenceConsistency } from './06-coherence-consistency';
import { archModule07SimdGpus } from './07-simd-vectors-gpus';
import { archModule08SecurityProfilingSilicon } from './08-security-profiling-silicon';
import { archModule09AiQuantumFrontier } from './09-ai-accelerators-quantum-frontier';
import { archModule10MemoryHardwareSecurity } from './10-memory-safety-hardware-security';

export const computerArchitectureSubject: Subject = {
  id: 'computer-architecture',
  title: 'Computer Architecture',
  shortTitle: 'Computer Architecture',
  description:
    'Complete 10-chapter Graduate & Staff/Principal microarchitecture course: from Fetch–Decode–Execute and Amdahl’s Law through Pipelining, TAGE & Spectre, Out-of-Order Tomasulo/ROB, Caches/DRAM/Rowhammer, MESI & Memory Consistency, SIMD/GPU/Roofline, Top-Down TMA & Chiplets/CXL, AI Accelerators & Quantum Computing (Qubits/Willow QEC), and Memory Corruption (Heartbleed/ROP) & Silicon Defenses (CET/PAC/MTE/CHERI/SEV-SNP/TDX).',
  status: 'active',
  modules: [
    archModule01Foundations,
    archModule02Pipelining,
    archModule03BranchPrediction,
    archModule04OutOfOrder,
    archModule05MemoryHierarchy,
    archModule06CoherenceConsistency,
    archModule07SimdGpus,
    archModule08SecurityProfilingSilicon,
    archModule09AiQuantumFrontier,
    archModule10MemoryHardwareSecurity,
  ],
};
