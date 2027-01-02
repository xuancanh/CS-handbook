import type { Module } from '@/types/content';
import { combinationalBlocksTopic } from './combinationalBuildingBlocks';
import { timingHazardsTopic } from './timingHazardsAndGlitches';

export const dlModule03CombHazards: Module = {
  id: '03-combinational-blocks-hazards-glitches',
  number: 3,
  title: 'Combinational Blocks, Hazards & Glitches',
  subtitle:
    'Multiplexers and Shannon expansion (FPGA LUT duality), decoders and priority encoders, logarithmic barrel shifters, tree magnitude comparators, Static-1/0 and Dynamic glitches, consensus-term elimination, and glitch-free clock gating.',
  prerequisites:
    'Chapters 1–2 (CMOS delay basics, Boolean algebra, De Morgan duality, and K-Maps).',
  status: 'ready',
  topics: [combinationalBlocksTopic, timingHazardsTopic],
};
