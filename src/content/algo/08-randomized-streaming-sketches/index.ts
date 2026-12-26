import type { Module } from '@/types/content';
import { randomizedAlgorithmsTopic } from './randomizedAlgorithms';
import { streamingSketchesAndLshTopic } from './streamingSketchesAndLsh';

export const algoModule08Randomized: Module = {
  id: 'algo-08-randomized',
  number: 9,
  title: 'Randomized Algorithms & Streaming Sketches',
  subtitle:
    'Las Vegas (ZPP) vs. Monte Carlo (RP / BPP) failure amplification, Randomized Quickselect O(n) expected selection, Karger edge-contraction Min-Cut O(n^4 log n) w.h.p. and Karger–Stein O(n^2 log^2 n) constant-prob / O(n^2 log^3 n) w.h.p., Vitter Algorithm R and Li jump Algorithm L reservoir sampling, MinHash Jaccard estimation, Locality-Sensitive Hashing (LSH) S-curves, and Misra–Gries deterministic heavy hitters.',
  prerequisites:
    'Chapter 2 (algo-01-amortized) — Loop invariants, Master Theorem recurrences, and amortized potential bounds.',
  status: 'ready',
  topics: [randomizedAlgorithmsTopic, streamingSketchesAndLshTopic],
};
