import type { Module } from '@/types/content';
import { latencyThresholdsTopic } from './latencyThresholds';
import { directManipulationMotionTopic } from './directManipulationMotion';

export const hciModule05LatencyMotion: Module = {
  id: '05-latency-perception-direct-manipulation-motion',
  number: 5,
  title: 'Latency Perception, Direct Manipulation & Motion',
  subtitle:
    'Miller/Card perceptual thresholds (100 ms, 1 s, 10 s), browser frame budgets & INP phase math, skeletons/optimistic rollback masking, Shneiderman direct manipulation, damped harmonic springs, momentum projection, and vestibular accessibility.',
  prerequisites:
    'Self-contained. Builds loosely on human motor/perception basics from Chapters 1–4 without requiring prior lookups.',
  status: 'ready',
  topics: [latencyThresholdsTopic, directManipulationMotionTopic],
};
