import type { Module } from '@/types/content';
import { randomizedInteractiveCountingTopic } from './randomizedInteractiveCounting';
import { quantumCommAndZkCaseStudiesTopic } from './quantumCommAndZkCaseStudies';

export const tocModule08IpBqpComm: Module = {
  id: '08-interactive-quantum-communication-complexity',
  number: 8,
  title: 'Interactive, Quantum & Communication Complexity',
  subtitle:
    'Randomized classes (BPP, RP, ZPP), Arthur–Merlin, IP = PSPACE and the Sum-Check protocol, the PCP Theorem, #P & Toda’s Theorem, Quantum Complexity (BQP, QMA, Raz–Tal BQP^A ⊄ PH^A), Communication Complexity (fooling sets, rank bounds), and ZK-STARK / zkVM production case studies.',
  prerequisites:
    'Chapter 7 (P, NP, co-NP, Polynomial Hierarchy, PSPACE, Circuits, and Proof Barriers).',
  status: 'ready',
  topics: [
    randomizedInteractiveCountingTopic,
    quantumCommAndZkCaseStudiesTopic,
  ],
};
