import type { Module } from '@/types/content';
import { martingalesStoppingAndRenewalTheoryTopic } from './martingalesStoppingAndRenewalTheory';
import { continuousProcessesKellyCausalAndSotaTopic } from './continuousProcessesKellyCausalAndSota';

export const probstatModule09MartingalesRenewalCausalQuant: Module = {
  id: 'probstat-09-martingales-renewal-causal-quant',
  number: 6,
  title: 'Martingales, Renewal Theory, Continuous Processes & Quant/Causal Extensions',
  subtitle:
    "Filtrations ℱ_t & Martingales, Inspection Paradox (E[S²]/(2E[S])), Stopping Times & Wald’s Identity, Elementary Renewal & PASTA proof, Doob’s Optional Stopping Theorem (OST) & Azuma–Hoeffding, CTMC Generator Q & Uniformization, Brownian Motion ([W,W]_t = t) & Kalman Filtering, Kelly Criterion (f* = μ/σ² vs. Half-Kelly), Doubly Robust AIPW & Synthetic Control, and 2024–2026 SOTA E-Values & Switchback Designs, plus MartingalesRenewalKellyLab.",
  prerequisites:
    'Chapters 3, 4 & 5 (probstat-02-distributions, probstat-03-concentration, probstat-04-markov-queueing): Poisson & Exponential Memorylessness, MGFs & Hoeffding Concentration, and DTMCs/CTMCs (πQ = 0) & M/G/1 Pollaczek–Khinchine.',
  status: 'ready',
  topics: [
    martingalesStoppingAndRenewalTheoryTopic,
    continuousProcessesKellyCausalAndSotaTopic,
  ],
};
