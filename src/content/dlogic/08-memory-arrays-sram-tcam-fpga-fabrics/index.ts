import type { Module } from '@/types/content';
import { memoryArraysAndCellsTopic } from './memoryArraysAndCells';
import { fpgaFabricsAndPpaTopic } from './fpgaFabricsAndPpa';

export const dlModule08MemoryFpga: Module = {
  id: '08-memory-arrays-sram-tcam-fpga-fabrics',
  number: 8,
  title: 'Memory Arrays, SRAM/DRAM/TCAM & FPGA Fabrics',
  subtitle:
    'ROM/PLA/PAL structured arrays, 6T SRAM/1T1C DRAM/CAM/TCAM bitcells, modern FPGA architecture (LUT-6, carry chains, CLBs, BRAM, DSP, switch matrices), ASIC vs. FPGA PPA trade-offs, and interactive TCAM/LUT-6 lab.',
  prerequisites:
    'Chapters 3–7 (Boolean Logic, Decoders, CMOS Transistors & Timing).',
  status: 'ready',
  topics: [
    memoryArraysAndCellsTopic,
    fpgaFabricsAndPpaTopic,
  ],
};
