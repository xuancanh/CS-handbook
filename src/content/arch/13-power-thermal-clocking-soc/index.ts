import type { Module } from '@/types/content';
import { powerPhysicsThermalAndClockingTopic } from './powerPhysicsThermalAndClocking';
import { powerManagementDvfsAndWallsTopic } from './powerManagementDvfsAndWalls';
import { heterogeneousSocDlcAndTriageTopic } from './heterogeneousSocDlcAndTriage';

export const archModule13PowerThermalSoc: Module = {
  id: '13-power-thermal-clocking-soc',
  number: 11,
  title: 'Power, Thermal, Clocking & Heterogeneous SoC Platform Architecture',
  subtitle:
    'Dynamic vs. static leakage power, thermal RC resistance R_θ, H-tree/mesh clock distribution, alpha-power DVFS & Energy-Delay Product (EDP) optimality, thermal runaway physics, clock gating & MTCMOS power gating, PLL/FIVR per-core DVFS, RAPL (PL1/PL2/Tau), IccMax AVX-512 downclocking, 3D-IC/HBM thermal walls, Clock-Domain Crossing (CDC) metastability, noisy-neighbor throttling, Apple UMA+SLC / AMD EPYC IOD / Grace–Blackwell NVLink-C2C, Direct Liquid Cooling (DLC), and turbostat/RAPL/BMC/Redfish & HFT P-state pinning.',
  prerequisites:
    'Arch Chapters 1–10 (Power Wall, Pipelines, OOO/ROB, Caches/DRAM/HBM, I/O Fabrics, SIMD/AVX-512, Top-Down TMA & Chiplet Packaging).',
  status: 'ready',
  topics: [
    powerPhysicsThermalAndClockingTopic,
    powerManagementDvfsAndWallsTopic,
    heterogeneousSocDlcAndTriageTopic,
  ],
};
