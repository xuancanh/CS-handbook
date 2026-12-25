import type { Module } from '@/types/content';
import { markovChebyshevAndMgfTopic } from './markovChebyshevAndMgf';
import { chernoffHoeffdingAndSketchesTopic } from './chernoffHoeffdingAndSketches';

export const probstatModule03ConcentrationBounds: Module = {
  id: 'probstat-03-concentration',
  number: 3,
  title: 'Concentration Inequalities, MGFs & Exponential Tail Bounds',
  subtitle:
    "Markov's Inequality, Chebyshev's Inequality & Weak Law of Large Numbers (WLLN), Moment Generating Functions (MGFs) & Sub-Gaussian tilting, Multiplicative Chernoff Bounds, Hoeffding's Inequality (e^(-2nε²)) applied to Count-Min Sketch, Bloom filters, and PAC sample complexity, plus ConcentrationTailLab.",
  prerequisites:
    'Chapters 1 & 2 (probstat-01-bayes, probstat-02-distributions): Probability Spaces, Conditioning & Bayes, Expectation & Linearity, Variance, Gaussian/Binomial/Poisson & Heavy-Tail Distributions.',
  status: 'ready',
  topics: [markovChebyshevAndMgfTopic, chernoffHoeffdingAndSketchesTopic],
};
