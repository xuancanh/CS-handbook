import type { Module } from '@/types/content';
import { fittsLawAndEdgeTargetingTopic } from './fittsLawAndEdgeTargeting';
import { steeringAndHickHymanTopic } from './steeringAndHickHyman';
import { klmGomsAndTimingProofsTopic } from './klmGomsAndTimingProofs';

export const hciModule02FittsHickKlm: Module = {
  id: '02-quantitative-laws-fitts-steering-hick-klm',
  number: 2,
  title: 'Quantitative Laws: Fitts, Steering, Hick & KLM',
  subtitle:
    'Shannon Fitts Law and screen-edge targeting, ISO 9241-9 throughput, Accot–Zhai steering tunnels, Hick–Hyman choice entropy, and worked KLM/GOMS expert timing proofs.',
  prerequisites: 'Chapter 1 (Model Human Processor cycle times and basic logarithms).',
  status: 'ready',
  topics: [
    fittsLawAndEdgeTargetingTopic,
    steeringAndHickHymanTopic,
    klmGomsAndTimingProofsTopic,
  ],
};
