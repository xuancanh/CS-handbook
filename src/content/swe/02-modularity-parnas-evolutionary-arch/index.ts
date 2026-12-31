import type { Module } from '@/types/content';
import { parnasAndConnascenceTopic } from './parnasAndConnascence';
import { conwayMonolithsAndFitnessTopic } from './conwayMonolithsAndFitness';

export const sweModule02ModularityArch: Module = {
  id: '02-modularity-parnas-evolutionary-arch',
  number: 2,
  title: 'Software Modularity, Parnas Decomposition & Evolutionary Architecture',
  subtitle:
    'Parnas (1972) Information Hiding around likely-to-change secrets, Meilir Page-Jones Connascence taxonomy (5 Static + 4 Dynamic forms across Strength x Locality x Degree), Instability/Abstractness metrics, Conway’s Law & Inverse Conway Maneuver, Modular Monoliths vs. premature microservices, and automated CI Architectural Fitness Functions.',
  prerequisites:
    'Chapter 1 (Requirements Engineering, Invariant Specs, RFCs & ADRs).',
  status: 'ready',
  topics: [parnasAndConnascenceTopic, conwayMonolithsAndFitnessTopic],
};
