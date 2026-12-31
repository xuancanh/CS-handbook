import type { Subject } from '@/types/content';
import { algoModule11SortingGraphBasics } from './11-sorting-binary-search-graph-basics';
import { algoModule01Amortized } from './01-correctness-amortized-potential';
import { algoModule02DivideConquer } from './02-divide-conquer-fft-selection';
import { algoModule03DynamicProg } from './03-dynamic-programming-state-opt';
import { algoModule04GreedyMatroids } from './04-greedy-matroids-scheduling';
import { algoModule05ShortestPaths } from './05-shortest-paths-astar-routing';
import { algoModule06NetworkFlows } from './06-network-flows-matching-cuts';
import { algoModule07StringsComp } from './07-string-algorithms-compression-redos';
import { algoModule08Randomized } from './08-randomized-streaming-sketches';
import { algoModule13OnlineCompetitive } from './13-online-algorithms-competitive-analysis';
import { algoModule09ExternalMemory } from './09-external-memory-cache-oblivious';
import { algoModule10NpAndAnn } from './10-np-completeness-approx-ann';
import { algoModule14LpRounding } from './14-lp-relaxations-primal-dual-rounding';
import { algoModule15FptTreewidthGames } from './15-parameterized-fpt-treewidth-games';
import { algoModule12ComplexityTheory } from './12-complexity-theory-hierarchies-pcp';

export const algorithmsSubject: Subject = {
  id: 'algorithms',
  title: 'Algorithms',
  shortTitle: 'Algorithms',
  description:
    'Complete 15-chapter course from Foundational Sorting, Linear Sort, Binary Search & DFS/Topological/Tarjan SCC Graphs through Amortized Potential Bounds & DSU, FFT & Deterministic Selection, DP Optimizations, Matroids, A* & Contraction Hierarchies, Dinic Max-Flow, Suffix Arrays/zstd/RE2, Streaming Sketches, Online Algorithms & Competitive Analysis (Ski Rental, Paging, Secretary/Prophet, AdWords & Learning-Augmented Pareto), External-Memory/vEB, NP-Completeness + HNSW/DiskANN, LP Relaxations, Primal-Dual & Randomized/SDP Rounding (TUM, Chernoff, GW 0.878, SoS & Config LP), Parameterized Complexity (FPT, W-Hierarchy, Kernelization, Treewidth, Courcelle, Sprague–Grundy Games & Yannakakis/WCOJ Joins), and Formal Complexity Theory (Hierarchies, Savitch, PH, IP=PSPACE, PCP & Fine-Grained ETH/SETH).',
  status: 'active',
  modules: [
    { ...algoModule11SortingGraphBasics, number: 1 },
    { ...algoModule01Amortized, number: 2 },
    { ...algoModule02DivideConquer, number: 3 },
    { ...algoModule03DynamicProg, number: 4 },
    { ...algoModule04GreedyMatroids, number: 5 },
    { ...algoModule05ShortestPaths, number: 6 },
    { ...algoModule06NetworkFlows, number: 7 },
    { ...algoModule07StringsComp, number: 8 },
    { ...algoModule08Randomized, number: 9 },
    { ...algoModule13OnlineCompetitive, number: 10 },
    { ...algoModule09ExternalMemory, number: 11 },
    { ...algoModule10NpAndAnn, number: 12 },
    { ...algoModule14LpRounding, number: 13 },
    { ...algoModule15FptTreewidthGames, number: 14 },
    { ...algoModule12ComplexityTheory, number: 15 },
  ],
};
