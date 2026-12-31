import type { Module } from '@/types/content';
import { fptTheoryKernelsAndTechniquesTopic } from './fptTheoryKernelsAndTechniques';
import { treewidthCombinatorialGamesAndProdTopic } from './treewidthCombinatorialGamesAndProd';

export const algoModule15FptTreewidthGames: Module = {
  id: 'algo-15-fpt-treewidth-games',
  number: 14,
  title: 'Parameterized Complexity (FPT), Kernelization, Treewidth & Combinatorial Games',
  subtitle:
    'Fixed-parameter tractability (O(f(k)·n^{O(1)}) vs. XP), W-Hierarchy (FPT ⊆ W[1] ⊆ W[2] ⊆ ...), ETH 2^{o(k)} / n^{o(k)} bounds, bounded search trees (O(1.2738^k + kn) Vertex Cover), polynomial kernelization (Buss, Crown, Nemhauser–Trotter, Erdős–Rado Sunflower Lemma) vs. cross-composition lower bounds, color coding, iterative compression, treewidth / tree decompositions + Courcelle’s MSO_2 theorem, impartial game N/P positions, Sprague–Grundy mex / Nim XOR-sum & PSPACE-completeness, PACE 2024–2026 solvers, Yannakakis / WCOJ bounded-treewidth joins, and low-treewidth CFG register allocation.',
  prerequisites:
    'Chapters 4, 12, and 13 (algo-03-dynamic-programming, algo-10-np-ann, algo-14-lp-rounding) — Tree/bitmask DP, NP-completeness reductions, and Nemhauser–Trotter half-integral Vertex Cover LP.',
  status: 'ready',
  topics: [fptTheoryKernelsAndTechniquesTopic, treewidthCombinatorialGamesAndProdTopic],
};
