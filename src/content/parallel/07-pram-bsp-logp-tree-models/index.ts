import type { Module } from '@/types/content';
import { pramBspLogpModelsTopic } from './pramBspLogpModels';
import { pointerJumpingAndTreeAlgorithmsTopic } from './pointerJumpingAndTreeAlgorithms';

export const parallelModule07PramBspLogp: Module = {
  id: 'parallel-07-pram-bsp-logp',
  number: 3,
  title: 'Formal Parallel Machine Models (PRAM, BSP, LogP) & Pointer/Tree Algorithms',
  subtitle:
    'Bridge algorithm theory and physical fabrics: EREW/CREW/CRCW PRAM separation, Brent’s PRAM simulation, NC vs. P-completeness, Valiant BSP (w + h·g + l) & Culler LogP/LogGP bounds, Wyllie pointer jumping vs. Helman–JáJá work-optimal list ranking, Euler-Tour trees, Rake/Compress contraction, Pregel/GraphX, and LogGP AllReduce barrier prediction.',
  prerequisites:
    'parallel-04-threads-simd, parallel-01-work-span: Flynn’s Taxonomy, CPU SIMD/cache-line memory basics, Work (T₁), Span (T∞), Brent’s Scheduling Theorem, and Amdahl/Gustafson/USL scaling.',
  status: 'ready',
  topics: [pramBspLogpModelsTopic, pointerJumpingAndTreeAlgorithmsTopic],
};
