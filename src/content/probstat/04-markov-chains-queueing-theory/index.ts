import type { Module } from '@/types/content';
import { markovChainsAndSpectralMixingTopic } from './markovChainsAndSpectralMixing';
import { queueingTheoryAndPollaczekKhinchineTopic } from './queueingTheoryAndPollaczekKhinchine';

export const probstatModule04MarkovQueueing: Module = {
  id: 'probstat-04-markov-queueing',
  number: 5,
  title: 'Markov Chains, Spectral Mixing & Queueing Theory',
  subtitle:
    "Discrete and Continuous-Time Markov Chains (DTMCs & CTMCs), Stationary Distributions (πP = π, πQ = 0) & Detailed Balance, Ergodicity & Spectral Mixing Time (1 − λ₂), and Queueing Theory: Little's Law (L = λW), M/M/1 Utilization Knee, and M/G/1 Pollaczek–Khinchine proving high service variance (C_v²) explodes queue wait, plus MarkovQueueingLab.",
  prerequisites:
    'Chapters 2 & 3 (probstat-01-bayes, probstat-02-distributions): Probability Spaces, Conditioning & Law of Total Probability, Expectation & Linearity, Variance, Poisson Arrivals & Exponential Memorylessness.',
  status: 'ready',
  topics: [markovChainsAndSpectralMixingTopic, queueingTheoryAndPollaczekKhinchineTopic],
};
