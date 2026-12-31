import type { Module } from '@/types/content';
import { probabilisticMethodExtremalTopic } from './probabilisticMethodExtremal';
import { randomGraphsSpectralExpandersTopic } from './randomGraphsSpectralExpanders';

export const discreteModule09ProbabilisticExpanders: Module = {
  id: 'discrete-09-probabilistic-expanders',
  number: 8,
  title: 'The Probabilistic Method, Extremal & Expander Graph Theory',
  subtitle:
    'Existence without construction (Max-Cut m/2, Ramsey R(k,k) > 2^{k/2}), Alteration & Caro–Wei, Turán’s Theorem, Second-Moment Chebyshev thresholds, Lovász Local Lemma (LLL) & Conditional-Expectation derandomization, Erdős–Rényi G(n,p) phase transitions (1/n, ln n/n), Moser–Tardos Constructive LLL, Spectral Expanders (Cheeger Inequality, Expander Mixing Lemma, Ramanujan, Margulis/LPS/Zig-Zag), 2024–2026 MSS/HDX/qLDPC SOTA, mixing time τ_mix & gossip/FEC production systems, plus ProbMethodExpandersLab.',
  prerequisites:
    'discrete-04-combinatorics, discrete-06-graphs, and discrete-08-algebraic-fields — Binomial Counting & Pigeonhole Principle, Graph Cuts, Cliques & Bipartite Graphs, and Finite Fields 𝔽_q.',
  status: 'ready',
  topics: [
    probabilisticMethodExtremalTopic,
    randomGraphsSpectralExpandersTopic,
  ],
};
